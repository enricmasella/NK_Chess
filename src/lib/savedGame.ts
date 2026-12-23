/** Partida contra el motor sin terminar, para retomarla tras recargar o cambiar de pantalla. */
import type { Side } from "../data/types";
import { gameFromHistory, gameResult } from "./game";

const KEY = "nkchess.game.v1";

export interface SavedGame {
  mode: "coach" | "bots";
  botId: string;
  side: Side;
  minutes: number;
  history: string[];
  clocks: { w: number; b: number };
}

const isSeconds = (value: unknown) => typeof value === "number" && Number.isFinite(value) && value > 0;

/** Null si no hay partida, algún dato no cuadra o ya había terminado. */
export function parseGame(raw: string | null): SavedGame | null {
  try {
    const game = JSON.parse(raw ?? "null") as SavedGame | null;
    if (
      !game ||
      !["coach", "bots"].includes(game.mode) ||
      !["white", "black"].includes(game.side) ||
      typeof game.botId !== "string" ||
      !isSeconds(game.minutes) ||
      !isSeconds(game.clocks.w) ||
      !isSeconds(game.clocks.b) ||
      !Array.isArray(game.history)
    ) {
      return null;
    }
    return gameResult(gameFromHistory(game.history)) ? null : game;
  } catch {
    return null;
  }
}

export function loadGame(): SavedGame | null {
  try {
    return parseGame(localStorage.getItem(KEY));
  } catch {
    return null;
  }
}

export function saveGame(game: SavedGame | null): void {
  try {
    if (game) localStorage.setItem(KEY, JSON.stringify(game));
    else localStorage.removeItem(KEY);
  } catch {
    /* sin almacenamiento: la partida dura lo que la página */
  }
}
