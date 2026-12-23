import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { getChapter, getCourse, getPath, STATS } from "./data";
import { RENAMED_COURSES, useProgress, xpOf } from "./lib/progress";
import { ChapterView } from "./views/ChapterView";
import { CourseView } from "./views/CourseView";
import { Home } from "./views/Home";
import { CoursesView } from "./views/CoursesView";
import { PathView } from "./views/PathView";
import { ProgressView } from "./views/ProgressView";
import { GamesView } from "./views/GamesView";
import { TrainView, type TrainMode } from "./views/TrainView";
import { TerminalView } from "./views/TerminalView";
import { PlayView } from "./views/Play";
import { BottomBar } from "./components/BottomBar";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { trackScroll } from "./lib/history";

type Route =
  | { name: "home" }
  | { name: "play" }
  | { name: "courses" }
  | { name: "course"; courseId: string }
  | { name: "chapter"; courseId: string; chapterId: string; line: number; ply: number }
  | { name: "path"; pathId: string }
  | { name: "train"; mode: TrainMode; courseId: string | null }
  | { name: "games" }
  | { name: "progress" }
  | { name: "terminal" }
  | { name: "missing" };

/** Número entero de la ruta, o el valor por defecto si falta o no lo es. */
const index = (part: string | undefined, fallback: number) =>
  part && /^\d+$/.test(part) ? Number(part) : fallback;

function parseRoute(hash: string): Route {
  const clean = hash.replace(/^#/, "").replace(/^\/+|\/+$/g, "");
  if (clean === "") return { name: "home" };
  let parts: string[];
  try {
    parts = clean.split("/").map(decodeURIComponent);
  } catch {
    return { name: "missing" };
  }
  // Enlaces guardados a cursos que cambiaron de identificador.
  const renamed = RENAMED_COURSES[parts[1] ?? ""];
  if (parts[0] === "curso" && parts[1] && renamed) {
    if (parts[2]) parts[2] = parts[2].replace(parts[1], renamed);
    parts[1] = renamed;
  }
  if (parts[0] === "play" || parts[0] === "jugar") return { name: "play" };
  if (parts[0] === "cursos") return { name: "courses" };
  if (parts[0] === "curso" && parts[1] && parts[2]) {
    return {
      name: "chapter",
      courseId: parts[1],
      chapterId: parts[2],
      line: index(parts[3], 0),
      ply: index(parts[4], -1),
    };
  }
  if (parts[0] === "curso" && parts[1]) return { name: "course", courseId: parts[1] };
  if (parts[0] === "ruta" && parts[1]) return { name: "path", pathId: parts[1] };
  if (parts[0] === "train") {
    const mode = parts[1] === "libre" || parts[1] === "linea" ? parts[1] : "hoy";
    return { name: "train", mode, courseId: parts[2] ?? null };
  }
  if (parts[0] === "partidas") return { name: "games" };
  if (parts[0] === "progreso") return { name: "progress" };
  if (parts[0] === "terminal") return { name: "terminal" };
  return { name: "missing" };
}

function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseRoute(window.location.hash));
  useEffect(() => {
    const onChange = () => setRoute(parseRoute(window.location.hash));
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return route;
}

/** Página en la que se está, sin contar la pestaña de entrenamiento ni la jugada del capítulo. */
function pageOf(route: Route): string {
  if (route.name === "course") return `course/${route.courseId}`;
  if (route.name === "chapter") return `chapter/${route.courseId}/${route.chapterId}`;
  return route.name === "path" ? `path/${route.pathId}` : route.name;
}

export function App() {
  const route = useRoute();
  const page = pageOf(route);
  const mainRef = useRef<HTMLElement>(null);

  // El desplazamiento se coloca con la página nueva ya pintada.
  const scroll = useRef<ReturnType<typeof trackScroll> | null>(null);
  useLayoutEffect(() => {
    scroll.current = trackScroll();
    return () => scroll.current?.stop();
  }, []);
  useLayoutEffect(() => scroll.current?.place(), [route]);

  // Al cambiar de página el foco pasa al contenido, para el teclado y los lectores de pantalla.
  const firstPage = useRef(page);
  useEffect(() => {
    if (firstPage.current === page) return;
    firstPage.current = "";
    if (!mainRef.current?.contains(document.activeElement)) mainRef.current?.focus({ preventScroll: true });
  }, [page]);

  const { progress } = useProgress();
  const xp = xpOf(progress);

  useEffect(() => {
    if (route.name === "home") {
      document.title = "NK_CHESS // Aprende ajedrez jugando";
    } else if (route.name === "play") {
      document.title = "NK_CHESS // Jugar";
    } else if (route.name === "courses") {
      document.title = `NK_CHESS // Catálogo de ${STATS.courses} cursos`;
    } else if (route.name === "train") {
      document.title = "NK_CHESS // Entrenamiento";
    } else if (route.name === "games") {
      document.title = "NK_CHESS // Tus partidas";
    } else if (route.name === "progress") {
      document.title = "NK_CHESS // Telemetría de Progreso";
    } else if (route.name === "terminal") {
      document.title = "NK_CHESS // Terminal Táctica";
    } else if (route.name === "path") {
      document.title = `NK_CHESS // ${getPath(route.pathId)?.title ?? "Ruta"}`;
    } else if (route.name === "course") {
      const course = getCourse(route.courseId);
      document.title = course ? `NK_CHESS // ${course.name}` : "NK_CHESS // Curso";
    } else if (route.name === "chapter") {
      const found = getChapter(route.courseId, route.chapterId);
      document.title = found ? `NK_CHESS // ${found.chapter.title}` : "NK_CHESS // Capítulo";
    } else {
      document.title = "NK_CHESS // 404";
    }
  }, [route]);

  let content: React.ReactNode;
  if (route.name === "home") {
    content = <Home />;
  } else if (route.name === "play") {
    content = <PlayView />;
  } else if (route.name === "courses") {
    content = <CoursesView />;
  } else if (route.name === "train") {
    content = <TrainView mode={route.mode} courseId={route.courseId} />;
  } else if (route.name === "games") {
    content = <GamesView />;
  } else if (route.name === "progress") {
    content = <ProgressView />;
  } else if (route.name === "terminal") {
    content = <TerminalView />;
  } else if (route.name === "path") {
    const path = getPath(route.pathId);
    content = path ? <PathView path={path} /> : <Missing />;
  } else if (route.name === "course") {
    const course = getCourse(route.courseId);
    content = course ? <CourseView course={course} /> : <Missing />;
  } else if (route.name === "chapter") {
    const found = getChapter(route.courseId, route.chapterId);
    // La clave reinicia tablero, variante y ejercicios al pasar de capítulo.
    content = found ? (
      <ChapterView
        key={`${found.chapter.id}/${route.line}/${route.ply}`}
        course={found.course}
        chapter={found.chapter}
        initialLine={route.line}
        initialPly={route.ply}
      />
    ) : (
      <Missing />
    );
  } else {
    content = <Missing />;
  }

  return (
    <>
      <button type="button" className="skip-link" onClick={() => mainRef.current?.focus()}>
        Saltar al contenido
      </button>
      <main ref={mainRef} tabIndex={-1}>
        <ErrorBoundary key={page}>{content}</ErrorBoundary>
      </main>

      <footer className="wrap footer">
        <span>NK_CHESS // APRENDE AJEDREZ JUGANDO</span>
        <span>
          MOTOR: <a href="https://github.com/nmrugg/stockfish.js">STOCKFISH 19</a> (
          <a href={`${import.meta.env.BASE_URL}engine/Copying.txt`}>GPL-3.0</a>)
        </span>
        <span>
          PIEZAS: <a href="https://github.com/caderek">ANARCANDY, DE CADEREK</a> (
          <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es">CC BY-NC-SA 4.0</a>)
        </span>
        <span>
          <a href="https://github.com/enricmasella/NK_Chess">CÓDIGO</a> · PROYECTO INDEPENDIENTE, SIN
          RELACIÓN CON CHESSLY NI GOTHAMCHESS
        </span>
      </footer>

      {/* Barra de navegación inferior estilo UnbelievablyCrap */}
      <BottomBar currentRoute={route.name} xp={xp} />
    </>
  );
}

function Missing() {
  return (
    <div className="wrap page">
      <h1 className="page-title">ERROR 404 // PÁGINA NO ENCONTRADA</h1>
      <p style={{ color: "var(--text-muted)", marginBottom: 20 }}>
        Esa página, curso o capítulo no existe.
      </p>
      <a className="btn-awwwards primary" href="#/cursos" style={{ display: "inline-flex" }}>
        <span>VOLVER AL CATÁLOGO DE CURSOS</span>
      </a>
    </div>
  );
}
