/**
 * Partidas entre dos pestañas o ventanas del mismo navegador.
 *
 * La sala vive en localStorage y cada cambio avisa a las demás pestañas mediante el
 * evento `storage`. No hay servidor: dos dispositivos distintos no pueden verse.
 */
import { gameFromHistory, gameResult, positionAt } from "./game";

export type Color = "w" | "b";

export interface Room {
  roomId: string;
  creatorSide: Color;
  history: string[];
  lastMove: { from: string; to: string } | null;
  /** Segundos que le quedaban a cada bando al empezar el turno actual. */
  clocks: Record<Color, number>;
  /** Momento (ms) en que empezó el turno actual. `null` hasta que entra el rival. */
  turnStartedAt: number | null;
  status: "waiting" | "active" | "finished";
  winner: Color | null;
  reason: string | null;
  drawOffer: Color | null;
  createdAt: number;
}

const STORAGE_PREFIX = "nk_chess_room_";
const ROOM_TTL_MS = 24 * 60 * 60 * 1000;

export const other = (side: Color): Color => (side === "w" ? "b" : "w");
export const turnOf = (room: Room): Color => (room.history.length % 2 === 0 ? "w" : "b");

export function newRoom(roomId: string, creatorSide: Color, minutes: number, now: number): Room {
  return {
    roomId,
    creatorSide,
    history: [],
    lastMove: null,
    clocks: { w: minutes * 60, b: minutes * 60 },
    turnStartedAt: null,
    status: "waiting",
    winner: null,
    reason: null,
    drawOffer: null,
    createdAt: now,
  };
}

/** Segundos que le quedan a cada bando en el instante `now`. */
export function clocksAt(room: Room, now: number): Record<Color, number> {
  if (room.status !== "active" || room.turnStartedAt === null) return room.clocks;
  const turn = turnOf(room);
  const elapsed = Math.max(0, (now - room.turnStartedAt) / 1000);
  return { ...room.clocks, [turn]: Math.max(0, room.clocks[turn] - elapsed) };
}

function finish(room: Room, winner: Color | null, reason: string, now: number): Room {
  return {
    ...room,
    clocks: clocksAt(room, now),
    turnStartedAt: null,
    status: "finished",
    winner,
    reason,
    drawOffer: null,
  };
}

export function join(room: Room, now: number): Room | null {
  return room.status === "waiting" ? { ...room, status: "active", turnStartedAt: now } : null;
}

export function expire(room: Room, now: number): Room {
  const turn = turnOf(room);
  if (room.status !== "active" || clocksAt(room, now)[turn] > 0) return room;
  const winner = other(turn);
  return finish(room, winner, `Tiempo agotado: ganan las ${winner === "w" ? "blancas" : "negras"}`, now);
}

/** Aplica una jugada en SAN. Devuelve la misma sala si no es legal o no es el turno de `side`. */
export function play(room: Room, side: Color, san: string, now: number): Room {
  const current = expire(room, now);
  if (current.status !== "active" || turnOf(current) !== side) return current;
  const chess = gameFromHistory(current.history);
  let move;
  try {
    move = chess.move(san);
  } catch {
    return current;
  }
  const next: Room = {
    ...current,
    clocks: clocksAt(current, now),
    history: [...current.history, move.san],
    lastMove: { from: move.from, to: move.to },
    turnStartedAt: now,
    // Mover rechaza la oferta del rival; la propia sigue en pie.
    drawOffer: current.drawOffer === side ? side : null,
  };
  const result = gameResult(chess);
  return result ? finish(next, result.winner, result.reason, now) : next;
}

export function resign(room: Room, side: Color, now: number): Room {
  if (room.status !== "active") return room;
  return finish(room, other(side), `Abandono: ganan las ${side === "w" ? "negras" : "blancas"}`, now);
}

/** Ofrece tablas, o las acepta si el rival ya las había ofrecido. */
export function offerDraw(room: Room, side: Color, now: number): Room {
  if (room.status !== "active") return room;
  if (room.drawOffer === other(side)) return finish(room, null, "Tablas de mutuo acuerdo", now);
  return { ...room, drawOffer: side };
}

const keyOf = (roomId: string) => `${STORAGE_PREFIX}${roomId}`;

const isSide = (value: unknown): value is Color => value === "w" || value === "b";
const isSideOrNull = (value: unknown): value is Color | null => value === null || isSide(value);
const isSeconds = (value: unknown): value is number =>
  typeof value === "number" && Number.isFinite(value) && value >= 0;

/** Lee una sala guardada. Null si algún dato no cuadra o las jugadas no son legales. */
export function parseRoom(raw: string | null): Room | null {
  if (!raw) return null;
  try {
    const room = JSON.parse(raw) as Room;
    const valid =
      typeof room.roomId === "string" &&
      isSide(room.creatorSide) &&
      isSeconds(room.clocks.w) &&
      isSeconds(room.clocks.b) &&
      (room.turnStartedAt === null || isSeconds(room.turnStartedAt)) &&
      ["waiting", "active", "finished"].includes(room.status) &&
      isSideOrNull(room.winner) &&
      isSideOrNull(room.drawOffer) &&
      (room.reason === null || typeof room.reason === "string") &&
      isSeconds(room.createdAt) &&
      Array.isArray(room.history);
    if (!valid) return null;
    // La última jugada se recalcula: así no hay que fiarse de las casillas guardadas.
    return { ...room, lastMove: positionAt(room.history, room.history.length).lastMove };
  } catch {
    return null;
  }
}

export function readRoom(roomId: string): Room | null {
  return parseRoom(localStorage.getItem(keyOf(roomId)));
}

export function saveRoom(room: Room): void {
  localStorage.setItem(keyOf(room.roomId), JSON.stringify(room));
}

/** Crea una sala con un código libre y borra las que llevan más de un día guardadas. */
export function createRoom(creatorSide: Color, minutes: number): Room {
  const now = Date.now();
  for (const key of Object.keys(localStorage)) {
    if (!key.startsWith(STORAGE_PREFIX)) continue;
    const old = parseRoom(localStorage.getItem(key));
    if (!old || now - old.createdAt > ROOM_TTL_MS) localStorage.removeItem(key);
  }
  let roomId: string;
  do {
    roomId = `NK-${Math.floor(1000 + Math.random() * 9000)}`;
  } while (localStorage.getItem(keyOf(roomId)));
  const room = newRoom(roomId, creatorSide, minutes, now);
  saveRoom(room);
  return room;
}

const SEAT_KEY = "nkchess.seat";

/** Recuerda en esta pestaña qué bando juega y en qué sala, para volver tras recargar. */
export function saveSeat(seat: { roomId: string; side: Color } | null): void {
  try {
    if (seat) sessionStorage.setItem(SEAT_KEY, JSON.stringify(seat));
    else sessionStorage.removeItem(SEAT_KEY);
  } catch {
    /* sin almacenamiento no se puede volver a la sala */
  }
}

/** Sala sin terminar en la que estaba esta pestaña. */
export function loadSeat(): { room: Room; side: Color } | null {
  try {
    const seat = JSON.parse(sessionStorage.getItem(SEAT_KEY) ?? "null") as { roomId: string; side: Color } | null;
    if (!seat || !isSide(seat.side)) return null;
    const room = readRoom(seat.roomId);
    return room && room.status !== "finished" ? { room, side: seat.side } : null;
  } catch {
    return null;
  }
}

/** Avisa cuando otra pestaña cambia la sala. */
export function watchRoom(roomId: string, onChange: (room: Room) => void): () => void {
  const listener = (event: StorageEvent) => {
    if (event.key !== keyOf(roomId)) return;
    const room = parseRoom(event.newValue);
    if (room) onChange(room);
  };
  window.addEventListener("storage", listener);
  return () => window.removeEventListener("storage", listener);
}
