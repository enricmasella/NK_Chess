import { Chess } from "chess.js";
import { COURSES, getCourse, LEARNING_PATHS } from "../data";
import type { Category, Chapter, Course, Drill, Level } from "../data/types";
import { chapterDrills, positionKey } from "./chess";
import { mistakeDrill } from "./mistakes";
import type { ProgressState } from "./progress";
import { isDue } from "./schedule";

export const drillKey = (drill: Drill) => `${drill.chapterId}:${drill.fen}`;

const cache = new Map<string, Drill[]>();

/** Ejercicios de un capítulo. Se calculan una vez: recorren todas sus líneas. */
export function drillsOf(course: Course, chapter: Chapter): Drill[] {
  let drills = cache.get(chapter.id);
  if (!drills) {
    drills = chapterDrills(course, chapter);
    cache.set(chapter.id, drills);
  }
  return drills;
}

export interface DrillFilter {
  category: Category | "all";
  level: Level | "all";
  courseId: string | null;
}

/** Ejercicios que cumplen el filtro, sin repetir dentro de un curso la misma posición. */
export function filterDrills({ category, level, courseId }: DrillFilter): Drill[] {
  return COURSES.filter(
    (course) =>
      course.status === "published" &&
      (courseId ? course.id === courseId : category === "all" || course.category === category) &&
      (courseId !== null || level === "all" || course.levels.includes(level)),
  ).flatMap(uniqueDrills);
}

const START = positionKey(new Chess().fen());

/**
 * Ejercicios de un curso sin posiciones repetidas. La primera jugada de la partida no entra: sin saber
 * la apertura no hay una respuesta correcta.
 */
function uniqueDrills(course: Course): Drill[] {
  const seen = new Set<string>();
  return course.chapters
    .flatMap((chapter) => drillsOf(course, chapter))
    .filter((drill) => {
      const id = positionKey(drill.fen);
      if (id === START) return false;
      if (seen.has(id)) return false;
      seen.add(id);
      return true;
    });
}

let byKey: Map<string, Drill> | null = null;

/** Ejercicio que corresponde a una clave guardada, si el catálogo aún lo tiene. */
export function drillByKey(key: string): Drill | undefined {
  byKey ??= new Map(
    COURSES.flatMap((course) => course.chapters.flatMap((chapter) => drillsOf(course, chapter))).map(
      (drill) => [drillKey(drill), drill],
    ),
  );
  return byKey.get(key);
}

const existing = (keys: string[]) =>
  keys.map(drillByKey).filter((drill): drill is Drill => drill !== undefined);

export function failedDrills(progress: ProgressState): Drill[] {
  return existing(Object.values(progress.chapters).flatMap((chapter) => chapter.failed));
}

/** Errores de partidas propias, del más reciente al más antiguo. */
export function mistakeDrills(progress: ProgressState): Drill[] {
  return Object.values(progress.mistakes).reverse().map(mistakeDrill);
}

/**
 * Ejercicios cuyo repaso toca hoy o está atrasado: primero los errores de partidas propias y luego los
 * que más se fallan.
 */
export function dueDrills(progress: ProgressState, today: string): Drill[] {
  const own = (key: string) => progress.mistakes[key] !== undefined;
  const keys = Object.entries(progress.cards)
    .filter(([, card]) => isDue(card, today))
    .sort(
      ([keyA, a], [keyB, b]) =>
        Number(own(keyB)) - Number(own(keyA)) || b.lapses - a.lapses || a.due.localeCompare(b.due),
    )
    .map(([key]) => key);
  return keys.flatMap((key) => {
    const mistake = progress.mistakes[key];
    const drill = mistake ? mistakeDrill(mistake) : drillByKey(key);
    return drill ? [drill] : [];
  });
}

/**
 * Ejercicios nuevos, en el orden del curso: primero los capítulos estudiados y luego el resto de los
 * cursos empezados, o de la primera ruta si no se ha salido de ella.
 */
export function newDrills(progress: ProgressState, limit: number): Drill[] {
  const firstPath = LEARNING_PATHS[0]?.courseIds ?? [];
  const started = COURSES.filter((course) =>
    course.chapters.some((chapter) => progress.chapters[chapter.id]),
  );
  // Quien solo ha tocado la primera ruta sigue por ella, en su orden.
  const courses = started.every((course) => firstPath.includes(course.id))
    ? firstPath.map(getCourse).filter((course): course is Course => course !== undefined)
    : started;
  const studied = (drill: Drill) => progress.chapters[drill.chapterId]?.studied === true;
  const fresh = courses.flatMap(uniqueDrills).filter((drill) => !progress.cards[drillKey(drill)]);
  return [...fresh.filter(studied), ...fresh.filter((drill) => !studied(drill))].slice(0, limit);
}

/** Tamaño de la sesión diaria y máximo de ejercicios nuevos que entran en ella. */
export const SESSION_SIZE = 20;
const SESSION_NEW = 10;

/** Sesión de hoy: lo que toca repasar y, si queda sitio, ejercicios nuevos. */
export function todaySession(progress: ProgressState, today: string): Drill[] {
  const due = dueDrills(progress, today).slice(0, SESSION_SIZE);
  return [...due, ...newDrills(progress, Math.min(SESSION_NEW, SESSION_SIZE - due.length))];
}

const strip = (san: string) => san.replace(/[+#!?]/g, "");

export const sameMove = (a: string, b: string) => strip(a) === strip(b);

/** Verdadero si la jugada resuelve el ejercicio. */
export const solves = (drill: Drill, san: string) =>
  [drill.answer, ...(drill.accepts ?? [])].some((good) => sameMove(san, good));

/** Jugada de la solución, con origen y destino para dibujarla. */
export function answerMove(drill: Drill, san = drill.answer) {
  return new Chess(drill.fen).moves({ verbose: true }).find((move) => sameMove(move.san, san)) ?? null;
}
