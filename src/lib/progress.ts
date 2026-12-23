import { useCallback, useSyncExternalStore } from "react";
import { MAX_MISTAKES, mistakeKey, parseMistake, type Mistake } from "./mistakes";
import { dayKey, lapsed, reviewed, type DayLog, type ReviewCard } from "./schedule";

const KEY = "nkchess.progress.v1";

export const GOALS = [10, 20, 40] as const;
const DEFAULT_GOAL = 10;

export interface ChapterProgress {
  studied: boolean;
  solved: string[];
  /** Ejercicios fallados que aún no se han resuelto a la primera. */
  failed: string[];
}

export interface ProgressState {
  chapters: Record<string, ChapterProgress>;
  /** Repaso programado de cada ejercicio, por clave de ejercicio. */
  cards: Record<string, ReviewCard>;
  /** Actividad por día, `AAAA-MM-DD`. */
  days: Record<string, DayLog>;
  /** Errores de partidas propias, por clave de ejercicio. */
  mistakes: Record<string, Mistake>;
  /** Ejercicios que se propone resolver cada día. */
  goal: number;
}
export const EMPTY: ProgressState = { chapters: {}, cards: {}, days: {}, mistakes: {}, goal: DEFAULT_GOAL };
const NEW_CHAPTER: ChapterProgress = { studied: false, solved: [], failed: [] };

/** Cursos que cambiaron de identificador: su progreso guardado se conserva. */
export const RENAMED_COURSES: Record<string, string> = {
  "dutch-gotham": "dutch-ilyin-zhenevsky",
  "gotham-gambit": "petroff",
};

function currentId(id: string): string {
  for (const [old, next] of Object.entries(RENAMED_COURSES)) {
    if (id.startsWith(`${old}-`)) return next + id.slice(old.length);
  }
  return id;
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const strings = (value: unknown): string[] =>
  Array.isArray(value) ? value.filter((item): item is string => typeof item === "string").map(currentId) : [];

const count = (value: unknown): number =>
  typeof value === "number" && Number.isFinite(value) && value > 0 ? Math.floor(value) : 0;

/** `__proto__` como clave de un objeto cambiaría su prototipo en vez de guardar el dato. */
const entries = (value: Record<string, unknown>) =>
  Object.entries(value).filter(([key]) => key !== "__proto__");

const DAY = /^\d{4}-\d{2}-\d{2}$/;

/** Lee un progreso guardado o importado. Devuelve null si no lo es; lo que no se entiende se ignora. */
export function parseProgress(raw: string, today: string): ProgressState | null {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!isRecord(parsed) || !isRecord(parsed.chapters)) return null;

  const chapters: ProgressState["chapters"] = {};
  for (const [id, entry] of entries(parsed.chapters)) {
    if (!isRecord(entry)) continue;
    chapters[currentId(id)] = {
      studied: entry.studied === true,
      solved: strings(entry.solved),
      failed: strings(entry.failed),
    };
  }

  const cards: ProgressState["cards"] = {};
  if (isRecord(parsed.cards)) {
    for (const [key, card] of entries(parsed.cards)) {
      if (!isRecord(card) || typeof card.due !== "string" || !DAY.test(card.due)) continue;
      cards[currentId(key)] = { box: count(card.box), due: card.due, lapses: count(card.lapses) };
    }
  }
  // Progreso anterior al repaso programado: lo resuelto o fallado entra hoy en la rueda.
  for (const chapter of Object.values(chapters)) {
    for (const key of chapter.solved) cards[key] ??= { box: 1, due: today, lapses: 0 };
    for (const key of chapter.failed) cards[key] ??= { box: 0, due: today, lapses: 1 };
  }

  const days: ProgressState["days"] = {};
  if (isRecord(parsed.days)) {
    for (const [day, log] of Object.entries(parsed.days)) {
      if (!DAY.test(day) || !isRecord(log)) continue;
      const done = count(log.done);
      if (done > 0) days[day] = { done, clean: Math.min(done, count(log.clean)) };
    }
  }

  const mistakes: ProgressState["mistakes"] = {};
  for (const value of Object.values(isRecord(parsed.mistakes) ? parsed.mistakes : {}).slice(-MAX_MISTAKES)) {
    const mistake = parseMistake(value);
    if (mistake) mistakes[mistakeKey(mistake)] = mistake;
  }
  return { chapters, cards, days, mistakes, goal: GOALS.find((goal) => goal === parsed.goal) ?? DEFAULT_GOAL };
}

function read(): ProgressState {
  try {
    const raw = localStorage.getItem(KEY);
    return (raw && parseProgress(raw, dayKey())) || EMPTY;
  } catch {
    return EMPTY;
  }
}

/** Verdadero si el navegador no ha dejado guardar: el progreso se pierde al cerrar. */
let unsaved = false;

let state: ProgressState = typeof localStorage === "undefined" ? EMPTY : read();
const listeners = new Set<() => void>();

function commit(next: ProgressState) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
    unsaved = false;
  } catch {
    unsaved = true;
  }
  listeners.forEach((listener) => listener());
}

// Otra pestaña ha guardado progreso: se relee para no pisarlo.
if (typeof window !== "undefined") {
  window.addEventListener("storage", (event) => {
    if (event.key !== KEY && event.key !== null) return;
    state = read();
    listeners.forEach((listener) => listener());
  });
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Estado tras resolver un ejercicio. `clean`: sin fallos ni ayudas; deja de estar pendiente. */
export function withSolved(
  current: ProgressState,
  chapterId: string,
  key: string,
  clean: boolean,
  today: string,
): ProgressState {
  const chapter = current.chapters[chapterId] ?? NEW_CHAPTER;
  const log = current.days[today] ?? { done: 0, clean: 0 };
  return {
    ...current,
    chapters: {
      ...current.chapters,
      [chapterId]: {
        ...chapter,
        solved: chapter.solved.includes(key) ? chapter.solved : [...chapter.solved, key],
        failed: clean ? chapter.failed.filter((item) => item !== key) : chapter.failed,
      },
    },
    cards: { ...current.cards, [key]: reviewed(current.cards[key], clean, today) },
    days: { ...current.days, [today]: { done: log.done + 1, clean: log.clean + (clean ? 1 : 0) } },
  };
}

/** Estado tras fallar un ejercicio o mirar su solución. */
export function withFailed(
  current: ProgressState,
  chapterId: string,
  key: string,
  today: string,
): ProgressState {
  const chapter = current.chapters[chapterId] ?? NEW_CHAPTER;
  return {
    ...current,
    chapters: {
      ...current.chapters,
      [chapterId]: {
        ...chapter,
        failed: chapter.failed.includes(key) ? chapter.failed : [...chapter.failed, key],
      },
    },
    cards: { ...current.cards, [key]: lapsed(current.cards[key], today) },
  };
}

/** Estado tras añadir los errores de una partida: tocan hoy. Los más antiguos dejan sitio a los nuevos. */
export function withMistakes(current: ProgressState, added: Mistake[], today: string): ProgressState {
  const mistakes = { ...current.mistakes };
  const cards = { ...current.cards };
  for (const mistake of added) {
    const key = mistakeKey(mistake);
    delete mistakes[key];
    mistakes[key] = mistake;
    cards[key] = lapsed(cards[key], today);
  }
  for (const key of Object.keys(mistakes).slice(0, -MAX_MISTAKES)) {
    delete mistakes[key];
    delete cards[key];
  }
  return { ...current, mistakes, cards };
}

export function withoutMistake(current: ProgressState, key: string): ProgressState {
  const { [key]: _mistake, ...mistakes } = current.mistakes;
  const { [key]: _card, ...cards } = current.cards;
  return { ...current, mistakes, cards };
}

export function useProgress() {
  const snapshot = useSyncExternalStore(subscribe, () => state, () => state);

  const markStudied = useCallback((chapterId: string) => {
    const current = state.chapters[chapterId] ?? NEW_CHAPTER;
    if (current.studied) return;
    commit({
      ...state,
      chapters: { ...state.chapters, [chapterId]: { ...current, studied: true } },
    });
  }, []);

  const markSolved = useCallback((chapterId: string, key: string, clean: boolean) => {
    commit(withSolved(state, chapterId, key, clean, dayKey()));
  }, []);

  const markFailed = useCallback((chapterId: string, key: string) => {
    commit(withFailed(state, chapterId, key, dayKey()));
  }, []);

  const addMistakes = useCallback((added: Mistake[]) => {
    if (added.length > 0) commit(withMistakes(state, added, dayKey()));
  }, []);

  const removeMistake = useCallback((key: string) => commit(withoutMistake(state, key)), []);

  const setGoal = useCallback((goal: number) => commit({ ...state, goal }), []);

  /** Sustituye el progreso por el de una copia. Devuelve falso si el texto no es una copia válida. */
  const restore = useCallback((raw: string) => {
    const next = parseProgress(raw, dayKey());
    if (!next) return false;
    commit(next);
    return true;
  }, []);

  const reset = useCallback(() => commit(EMPTY), []);

  return { progress: snapshot, unsaved, markStudied, markSolved, markFailed, addMistakes, removeMistake, setGoal, restore, reset };
}

export function xpOf(progress: ProgressState): number {
  return Object.values(progress.chapters).reduce(
    (total, chapter) => total + (chapter.studied ? 20 : 0) + chapter.solved.length * 10,
    0,
  );
}

export function courseProgress(progress: ProgressState, chapterIds: string[]): number {
  if (chapterIds.length === 0) return 0;
  const done = chapterIds.filter((id) => progress.chapters[id]?.studied).length;
  return Math.round((done / chapterIds.length) * 100);
}
