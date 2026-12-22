import { useCallback, useSyncExternalStore } from "react";

const KEY = "nkchess.progress.v1";

export interface ChapterProgress {
  studied: boolean;
  solved: string[];
  /** Ejercicios fallados que aún no se han resuelto a la primera. */
  failed: string[];
}

export interface ProgressState {
  chapters: Record<string, ChapterProgress>;
}
const EMPTY: ProgressState = { chapters: {} };
const NEW_CHAPTER: ChapterProgress = { studied: false, solved: [], failed: [] };

/** Cursos que han cambiado de identificador: el progreso guardado con el antiguo se conserva. */
export function renameCourses(raw: string): string {
  return raw
    .replaceAll('"dutch-gotham-', '"dutch-ilyin-zhenevsky-')
    .replaceAll('"gotham-gambit-', '"petroff-');
}

function read(): ProgressState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return EMPTY;
    const parsed: unknown = JSON.parse(renameCourses(raw));
    if (!parsed || typeof parsed !== "object" || !("chapters" in parsed)) return EMPTY;
    const chapters: ProgressState["chapters"] = {};
    for (const [id, value] of Object.entries(parsed.chapters ?? {})) {
      const entry = value as Partial<ChapterProgress> | null;
      chapters[id] = {
        studied: entry?.studied === true,
        solved: Array.isArray(entry?.solved) ? entry.solved : [],
        failed: Array.isArray(entry?.failed) ? entry.failed : [],
      };
    }
    return { chapters };
  } catch {
    return EMPTY;
  }
}

let state: ProgressState = typeof localStorage === "undefined" ? EMPTY : read();
const listeners = new Set<() => void>();

function commit(next: ProgressState) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage full or disabled: progress stays in memory */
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

export function useProgress() {
  const snapshot = useSyncExternalStore(subscribe, () => state, () => state);

  const markStudied = useCallback((chapterId: string) => {
    const current = state.chapters[chapterId] ?? NEW_CHAPTER;
    if (current.studied) return;
    commit({
      chapters: { ...state.chapters, [chapterId]: { ...current, studied: true } },
    });
  }, []);

  /** `clean` indica que se resolvió sin fallos ni ayudas: deja de estar pendiente de repaso. */
  const markSolved = useCallback((chapterId: string, drillKey: string, clean: boolean) => {
    const current = state.chapters[chapterId] ?? NEW_CHAPTER;
    const solved = current.solved.includes(drillKey) ? current.solved : [...current.solved, drillKey];
    const failed =
      clean && current.failed.includes(drillKey)
        ? current.failed.filter((key) => key !== drillKey)
        : current.failed;
    if (solved === current.solved && failed === current.failed) return;
    commit({ chapters: { ...state.chapters, [chapterId]: { ...current, solved, failed } } });
  }, []);

  const markFailed = useCallback((chapterId: string, drillKey: string) => {
    const current = state.chapters[chapterId] ?? NEW_CHAPTER;
    if (current.failed.includes(drillKey)) return;
    commit({
      chapters: {
        ...state.chapters,
        [chapterId]: { ...current, failed: [...current.failed, drillKey] },
      },
    });
  }, []);

  const reset = useCallback(() => commit(EMPTY), []);

  return { progress: snapshot, markStudied, markSolved, markFailed, reset };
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
