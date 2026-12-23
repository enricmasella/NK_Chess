/**
 * Memoria de cada entrada del historial del navegador.
 *
 * Al volver atrás se recupera el punto de la página y los filtros que había. Al entrar por un enlace,
 * la página empieza arriba y sin filtros.
 */
interface Entry {
  id: string;
  /** Datos que guarda la vista, por ejemplo los filtros del catálogo. */
  view?: unknown;
}

const SCROLL_KEY = "nkchess.scroll";

function loadScroll(): Record<string, number> {
  try {
    return JSON.parse(sessionStorage.getItem(SCROLL_KEY) ?? "{}") as Record<string, number>;
  } catch {
    return {};
  }
}

const entry = (): Entry | null => window.history.state as Entry | null;

export function readView(): unknown {
  return entry()?.view;
}

export function saveView(view: unknown): void {
  window.history.replaceState({ ...entry(), view }, "");
}

/** Empieza a recordar el desplazamiento. Devuelve la función que coloca la página al cambiar de ruta. */
export function trackScroll(): { place: () => void; stop: () => void } {
  const positions = loadScroll();
  let current = "";
  const enter = () => {
    current = entry()?.id ?? "";
    if (!current) {
      current = `${Date.now()}-${Math.random()}`;
      window.history.replaceState({ ...entry(), id: current }, "");
    }
  };
  const onScroll = () => {
    positions[current] = window.scrollY;
  };
  const save = () => {
    try {
      sessionStorage.setItem(SCROLL_KEY, JSON.stringify(positions));
    } catch {
      /* sin almacenamiento, al recargar se empieza arriba */
    }
  };
  window.history.scrollRestoration = "manual";
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("pagehide", save);
  return {
    place: () => {
      enter();
      window.scrollTo({ top: positions[current] ?? 0 });
    },
    stop: () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pagehide", save);
    },
  };
}
