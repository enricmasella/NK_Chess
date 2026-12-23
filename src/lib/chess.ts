import { Chess } from "chess.js";
import type { Chapter, Course, Drill, Side, StudyStep } from "../data/types";

export function parseLine(fen: string | undefined, line: string): StudyStep[] {
  const chess = fen ? new Chess(fen) : new Chess();
  const steps: StudyStep[] = [];
  for (const san of line.trim().split(/\s+/).filter(Boolean)) {
    const move = chess.move(san);
    if (!move) throw new Error(`Illegal move ${san}`);
    steps.push({
      fen: chess.fen(),
      san: move.san,
      from: move.from,
      to: move.to,
      ply: steps.length + 1,
      color: move.color === "w" ? "white" : "black",
    });
  }
  return steps;
}

/** Bando que entrena el alumno. Sin bando fijo, el que mueve primero en el estudio. */
export function trainedSide(course: Course, chapter: Chapter): Side {
  return course.side ?? (chapter.fen?.split(" ")[1] === "b" ? "black" : "white");
}

/** Posición sin contadores de jugadas: iguala las transposiciones. */
export function positionKey(fen: string): string {
  return fen.split(" ").slice(0, 4).join(" ");
}

export const MAIN_LINE = "Línea principal";

/** Ejercicios de un capítulo: cada posición en la que el alumno tiene que mover. */
export function chapterDrills(course: Course, chapter: Chapter): Drill[] {
  // Las líneas de demostración muestran errores a propósito: no se entrenan.
  if (chapter.demo) return [];
  const side = trainedSide(course, chapter);
  const start = chapter.fen ?? new Chess().fen();
  const out: Drill[] = [];
  const seen = new Set<string>();

  const add = (steps: StudyStep[], index: number, from: string, lineName: string, note: string) => {
    const step = steps[index];
    if (!step || step.color !== side) return;
    const previous = steps[index - 1];
    const fen = previous?.fen ?? from;
    if (seen.has(positionKey(fen))) return;
    seen.add(positionKey(fen));
    out.push({
      fen,
      answer: step.san,
      label: moveLabel(fen),
      courseId: course.id,
      chapterId: chapter.id,
      chapterTitle: chapter.title,
      lineName,
      note,
      previous: previous ? { from: previous.from, to: previous.to, san: previous.san } : null,
    });
  };

  const main = parseLine(chapter.fen, chapter.line);
  main.forEach((_, index) => add(main, index, start, MAIN_LINE, chapter.idea));

  for (const alt of chapter.alternatives ?? []) {
    const steps = parseLine(chapter.fen, alt.line);
    const fork = steps.findIndex((step, index) => step.san !== main[index]?.san);
    // Si se desvía el propio alumno, es una opción que el curso comenta (a veces, un error).
    // Solo se entrenan las variantes que elige el rival.
    if (fork < 0 || steps[fork]?.color === side) continue;
    steps.forEach((_, index) => {
      if (index > fork) add(steps, index, start, alt.name, alt.note);
    });
  }

  // Las trampas también se entrenan: la última jugada de cada una es el castigo.
  for (const trap of chapter.traps ?? []) {
    const steps = parseLine(undefined, trap.line);
    add(steps, steps.length - 1, new Chess().fen(), "Trampa", trap.note);
  }
  return out;
}

/** Número de la jugada que toca. No incluye la jugada: es la solución del ejercicio. */
export function moveLabel(fen: string): string {
  const parts = fen.split(" ");
  return `jugada ${parts[5] ?? 1}${parts[1] === "b" ? "..." : ""}`;
}
