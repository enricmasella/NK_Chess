import { Chess } from "chess.js";

/** Reproduce la partida desde el inicio: así chess.js puede detectar la triple repetición. */
export function gameFromHistory(history: string[]): Chess {
  const chess = new Chess();
  for (const san of history) chess.move(san);
  return chess;
}

/** Posición tras `ply` jugadas y la última que se hizo, para repasar la partida. */
export function positionAt(history: string[], ply: number) {
  const chess = gameFromHistory(history.slice(0, ply));
  const last = chess.history({ verbose: true }).at(-1);
  return { chess, lastMove: last ? { from: last.from as string, to: last.to as string } : null };
}

/** Jugadas que quedan al deshacer la última de `side`, o `null` si aún no ha movido. */
export function undoLength(history: string[], side: "w" | "b"): number | null {
  const parity = side === "w" ? 0 : 1;
  const last = history.length - 1;
  const index = last % 2 === parity ? last : last - 1;
  return index >= 0 ? index : null;
}

export function toPgn(
  history: string[],
  players: { white: string; black: string },
  result: GameResult | null,
  date: Date,
): string {
  const chess = gameFromHistory(history);
  const day = [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map((part) => String(part).padStart(2, "0"))
    .join(".");
  const score = !result ? "*" : result.winner === "w" ? "1-0" : result.winner === "b" ? "0-1" : "1/2-1/2";
  chess.setHeader("Event", "NK_Chess");
  chess.setHeader("Date", day);
  chess.setHeader("White", players.white);
  chess.setHeader("Black", players.black);
  chess.setHeader("Result", score);
  return chess.pgn();
}

export interface GameResult {
  winner: "w" | "b" | null;
  reason: string;
}

export function gameResult(chess: Chess): GameResult | null {
  if (chess.isCheckmate()) {
    return chess.turn() === "w"
      ? { winner: "b", reason: "Jaque mate: ganan las negras" }
      : { winner: "w", reason: "Jaque mate: ganan las blancas" };
  }
  if (chess.isStalemate()) return { winner: null, reason: "Tablas por rey ahogado" };
  if (chess.isInsufficientMaterial()) return { winner: null, reason: "Tablas por material insuficiente" };
  if (chess.isThreefoldRepetition()) return { winner: null, reason: "Tablas por triple repetición" };
  if (chess.isDraw()) return { winner: null, reason: "Tablas por la regla de las 50 jugadas" };
  return null;
}

export function formatClock(seconds: number): string {
  const safe = Math.max(0, Math.ceil(seconds));
  return `${String(Math.floor(safe / 60)).padStart(2, "0")}:${String(safe % 60).padStart(2, "0")}`;
}
