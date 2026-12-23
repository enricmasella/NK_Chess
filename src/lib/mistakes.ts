/** Errores de las partidas propias contra el motor, convertidos en ejercicios. */
import { Chess } from "chess.js";
import type { Drill } from "../data/types";
import { moveLabel } from "./chess";
import { explainMove } from "./explain";

export interface Mistake {
  /** Posición en la que se falló. */
  fen: string;
  /** Jugada que se hizo. */
  played: string;
  /** Mejor jugada según el motor. */
  answer: string;
  /** Jugadas que también se dan por buenas: casi igualan a la mejor. */
  accepts: string[];
  /** Jugada del rival que llevó a la posición. */
  previous: Drill["previous"];
  rival: string;
  /** Día de la partida, `AAAA-MM-DD`. */
  date: string;
}

/** Hace de capítulo de estos ejercicios: no coincide con ninguno del catálogo. */
export const MISTAKES_ID = "tus-errores";
/** Errores que se guardan de cada partida: los más graves. */
export const MAX_PER_GAME = 5;
/** Errores guardados en total. Al pasar de aquí se quitan los más antiguos. */
export const MAX_MISTAKES = 200;

export const mistakeKey = (mistake: Pick<Mistake, "fen">) => `${MISTAKES_ID}:${mistake.fen}`;

const text = (value: unknown): value is string => typeof value === "string";

/** Comprueba un error guardado o importado: la posición y las jugadas tienen que ser legales. */
export function parseMistake(value: unknown): Mistake | null {
  const raw = value as Mistake | null;
  if (typeof raw !== "object" || raw === null) return null;
  if (![raw.fen, raw.played, raw.answer, raw.rival, raw.date].every(text) || !Array.isArray(raw.accepts)) {
    return null;
  }
  try {
    const legal = new Set(new Chess(raw.fen).moves());
    if (![raw.played, raw.answer, ...raw.accepts].every((san) => legal.has(san))) return null;
    const { previous } = raw;
    const valid = previous && [previous.from, previous.to, previous.san].every(text);
    return {
      fen: raw.fen,
      played: raw.played,
      answer: raw.answer,
      accepts: raw.accepts,
      previous: valid ? { from: previous.from, to: previous.to, san: previous.san } : null,
      rival: raw.rival,
      date: raw.date,
    };
  } catch {
    return null;
  }
}

export function mistakeDrill(mistake: Mistake): Drill {
  const why = explainMove(mistake.fen, mistake.answer)?.purpose ?? "";
  return {
    fen: mistake.fen,
    answer: mistake.answer,
    accepts: mistake.accepts,
    label: moveLabel(mistake.fen),
    courseId: MISTAKES_ID,
    chapterId: MISTAKES_ID,
    chapterTitle: `Tu partida contra ${mistake.rival}`,
    lineName: mistake.date.split("-").reverse().join("/"),
    note: `En la partida jugaste ${mistake.played}. Con ${mistake.answer}: ${why.charAt(0).toLowerCase()}${why.slice(1)}`,
    previous: mistake.previous,
  };
}
