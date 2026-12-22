import { useEffect, useState } from "react";
import { getChapter, getCourse, getPath, STATS } from "./data";
import { useProgress, xpOf } from "./lib/progress";
import { ChapterView } from "./views/ChapterView";
import { CourseView } from "./views/CourseView";
import { Home } from "./views/Home";
import { CoursesView } from "./views/CoursesView";
import { PathView } from "./views/PathView";
import { ProgressView } from "./views/ProgressView";
import { TrainView } from "./views/TrainView";
import { TerminalView } from "./views/TerminalView";
import { PlayView } from "./views/Play";
import { BottomBar } from "./components/BottomBar";

type Route =
  | { name: "home" }
  | { name: "play" }
  | { name: "courses" }
  | { name: "course"; courseId: string }
  | { name: "chapter"; courseId: string; chapterId: string }
  | { name: "path"; pathId: string }
  | { name: "train" }
  | { name: "progress" }
  | { name: "terminal" }
  | { name: "missing" };

function parseRoute(hash: string): Route {
  const clean = hash.replace(/^#/, "").replace(/^\/+|\/+$/g, "");
  if (clean === "") return { name: "home" };
  let parts: string[];
  try {
    parts = clean.split("/").map(decodeURIComponent);
  } catch {
    return { name: "missing" };
  }
  if (parts[0] === "play" || parts[0] === "jugar") return { name: "play" };
  if (parts[0] === "cursos") return { name: "courses" };
  if (parts[0] === "curso" && parts[1] && parts[2]) {
    return { name: "chapter", courseId: parts[1], chapterId: parts[2] };
  }
  if (parts[0] === "curso" && parts[1]) return { name: "course", courseId: parts[1] };
  if (parts[0] === "ruta" && parts[1]) return { name: "path", pathId: parts[1] };
  if (parts[0] === "train") return { name: "train" };
  if (parts[0] === "progreso") return { name: "progress" };
  if (parts[0] === "terminal") return { name: "terminal" };
  return { name: "missing" };
}

function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseRoute(window.location.hash));
  useEffect(() => {
    const onChange = () => {
      setRoute(parseRoute(window.location.hash));
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return route;
}

export function App() {
  const route = useRoute();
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
      document.title = "NK_CHESS // Entrenamiento Táctico";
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
    content = <TrainView />;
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
      <ChapterView key={found.chapter.id} course={found.course} chapter={found.chapter} />
    ) : (
      <Missing />
    );
  } else {
    content = <Missing />;
  }

  return (
    <>
      <main style={{ paddingBottom: "70px" }}>{content}</main>

      <footer className="wrap footer" style={{ marginBottom: "60px" }}>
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
