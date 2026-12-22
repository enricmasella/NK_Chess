import { Chess } from "chess.js";
import { COURSES } from "../data";
import type { Course, Side, StudyStep } from "../data/types";
import { MAIN_LINE, parseLine, positionKey } from "./chess";
import type { ImportedGame } from "./games";

/** Jugada que enseña un curso en una posición, con el sitio exacto donde lo hace. */
export interface TaughtMove {
  san: string;
  courseId: string;
  chapterId: string;
  chapterTitle: string;
  lineName: string;
  /** Línea del capítulo: 0 la principal, 1 la primera variante... */
  line: number;
  /** Índice de la jugada dentro de la línea. */
  ply: number;
  /** Variante que el curso comenta sin recomendarla: la elige el propio alumno. */
  aside: boolean;
}

export type Repertoire = Map<string, TaughtMove[]>;

const START = new Chess().fen();

/** Todo lo que enseñan para un bando los cursos de apertura dados, por posición. */
export function buildRepertoire(courses: Course[], side: Side): Repertoire {
  const index: Repertoire = new Map();
  for (const course of courses) {
    if (course.side !== side) continue;
    for (const chapter of course.chapters) {
      if (chapter.demo || chapter.fen) continue;
      const main = parseLine(undefined, chapter.line);
      const lines: Array<{ name: string; steps: StudyStep[] }> = [
        { name: MAIN_LINE, steps: main },
        ...(chapter.alternatives ?? []).map((alt) => ({
          name: alt.name,
          steps: parseLine(undefined, alt.line),
        })),
      ];
      lines.forEach(({ name, steps }, line) => {
        const fork = steps.findIndex((step, ply) => step.san !== main[ply]?.san);
        const aside = line > 0 && fork >= 0 && steps[fork]?.color === side;
        steps.forEach((step, ply) => {
          if (line > 0 && (fork < 0 || ply < fork)) return;
          const key = positionKey(steps[ply - 1]?.fen ?? START);
          const moves = index.get(key) ?? [];
          moves.push({
            san: step.san,
            courseId: course.id,
            chapterId: chapter.id,
            chapterTitle: chapter.title,
            lineName: name,
            line,
            ply,
            aside,
          });
          index.set(key, moves);
        });
      });
    }
  }
  return index;
}

const full: Partial<Record<Side, Repertoire>> = {};

/** Repertorio de todos los cursos para un bando. Se calcula una sola vez. */
export function fullRepertoire(side: Side): Repertoire {
  return (full[side] ??= buildRepertoire(COURSES, side));
}

export interface GameReview {
  /** `followed`: la partida llegó hasta donde acaba el curso. */
  outcome: "you" | "rival" | "followed" | "unknown";
  /** Semijugadas de la partida que están en los cursos. */
  bookPlies: number;
  /** Posición en la que la partida se separa del curso. */
  fen: string;
  /** Índice de la jugada que se separa. */
  ply: number;
  played: string | null;
  /** Jugadas que enseñan los cursos en esa posición, sin repetir. */
  expected: TaughtMove[];
}

/**
 * Busca dónde se separa una partida de los cursos. Mira la última posición conocida, no la primera
 * desviación: así una transposición que vuelve a la línea no cuenta como salida.
 */
export function reviewGame(game: ImportedGame, side: Side, repertoire: Repertoire): GameReview {
  const chess = new Chess();
  let last: GameReview = {
    outcome: "unknown",
    bookPlies: 0,
    fen: START,
    ply: 0,
    played: game.moves[0] ?? null,
    expected: [],
  };
  for (let ply = 0; ply <= game.moves.length; ply++) {
    const fen = chess.fen();
    const played = game.moves[ply] ?? null;
    const taught = repertoire.get(positionKey(fen))?.filter((move) => !move.aside) ?? [];
    if (taught.length > 0) {
      const follows = played !== null && taught.some((move) => move.san === played);
      const mover: Side = chess.turn() === "w" ? "white" : "black";
      last = {
        outcome: follows || played === null ? "followed" : mover === side ? "you" : "rival",
        bookPlies: ply + (follows ? 1 : 0),
        fen,
        ply,
        played,
        expected: taught.filter((move, i) => taught.findIndex((other) => other.san === move.san) === i),
      };
    }
    if (played === null) break;
    chess.move(played);
  }
  return last;
}
