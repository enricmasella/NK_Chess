import { Chess } from "chess.js";

/** Reproduce la partida desde el inicio: así chess.js puede detectar la triple repetición. */
export function gameFromHistory(history: string[]): Chess {
  const chess = new Chess();
  for (const san of history) chess.move(san);
  return chess;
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
