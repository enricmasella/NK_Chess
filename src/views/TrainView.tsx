import { useMemo, useRef, useState } from "react";
import { DrillRunner } from "../components/DrillRunner";
import { LineRunner } from "../components/LineRunner";
import { CATEGORY_LABEL, COURSES, getCourse, LEVEL_LABEL } from "../data";
import type { Category, Drill, Level } from "../data/types";
import { drillKey, dueDrills, failedDrills, filterDrills, mistakeDrills, todaySession } from "../lib/drills";
import { useProgress } from "../lib/progress";
import { dayKey, streak } from "../lib/schedule";

export type TrainMode = "hoy" | "libre" | "linea";

const MODES: Array<{ id: TrainMode; label: string; short: string; help: string }> = [
  {
    id: "hoy",
    label: "Sesión de hoy",
    short: "Hoy",
    help: "Hasta 20 ejercicios: lo que toca repasar y jugadas nuevas de tus cursos.",
  },
  {
    id: "libre",
    label: "Práctica libre",
    short: "Libre",
    help: "Posiciones sueltas, primero las que aún no has resuelto.",
  },
  {
    id: "linea",
    label: "Línea completa",
    short: "Línea",
    help: "Juega una línea de principio a fin; el rival contesta solo.",
  },
];

const CATEGORIES: Array<Category | "all"> = ["all", "white", "black", "skills"];
const LEVELS: Array<Level | "all"> = ["all", "beginner", "intermediate", "advanced"];

function shuffled(drills: Drill[]): Drill[] {
  const out = [...drills];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j] as Drill, out[i] as Drill];
  }
  return out;
}

export function TrainView({ mode, courseId }: { mode: TrainMode; courseId: string | null }) {
  const { progress, markSolved, markFailed } = useProgress();
  const today = dayKey();
  const log = progress.days[today];
  const days = streak(progress.days, today);
  const due = useMemo(() => dueDrills(progress, today).length, [progress, today]);
  const course = courseId ? getCourse(courseId) : undefined;
  const help = MODES.find((item) => item.id === mode)?.help;

  const record = {
    onSolved: (drill: Drill, clean: boolean) => markSolved(drill.chapterId, drillKey(drill), clean),
    onFailed: (drill: Drill) => markFailed(drill.chapterId, drillKey(drill)),
  };

  return (
    <div className="wrap page train-page">
      <header className="train-head">
        <h1>Entrenamiento</h1>
        <p className="train-today">
          <span>
            Hoy <strong>{log?.done ?? 0}</strong> de {progress.goal}
          </span>
          <span>
            Racha <strong>{days}</strong> {days === 1 ? "día" : "días"}
          </span>
          <span>
            Por repasar <strong>{due}</strong>
          </span>
        </p>
      </header>

      <div className="train-bar">
      <nav className="tabs train-modes" aria-label="Modo de entrenamiento">
        {MODES.map((item) => (
          <a
            key={item.id}
            href={`#/train/${item.id}${item.id !== "hoy" && courseId ? `/${courseId}` : ""}`}
            aria-current={mode === item.id ? "page" : undefined}
          >
            <span className="mode-label">{item.label}</span>
            <span className="mode-short">{item.short}</span>
          </a>
        ))}
      </nav>
      <p>{help}</p>
      </div>

      {mode === "hoy" && <TodaySession {...record} />}
      {mode === "libre" && <FreePractice key={courseId} courseId={course?.id ?? null} {...record} />}
      {mode === "linea" && (
        <>
          <div className="toolbar">
            <CoursePicker mode="linea" value={course?.id ?? ""} />
          </div>
          {course ? (
            <LineRunner key={course.id} course={course} {...record} />
          ) : (
            <div className="empty">Elige un curso para jugar sus líneas enteras.</div>
          )}
        </>
      )}
    </div>
  );
}

interface RecordProps {
  onSolved: (drill: Drill, clean: boolean) => void;
  onFailed: (drill: Drill) => void;
}

function TodaySession(record: RecordProps) {
  const { progress } = useProgress();
  const progressRef = useRef(progress);
  progressRef.current = progress;
  const [round, setRound] = useState(0);
  // La sesión se fija al empezar: resolver un ejercicio no cambia los siguientes.
  const drills = useMemo(() => todaySession(progressRef.current, dayKey()), [round]);

  if (drills.length === 0) {
    return (
      <div className="empty">
        No queda nada pendiente ni jugadas nuevas en tus cursos. <a href="#/cursos">Empieza otro curso</a> o
        usa la práctica libre.
      </div>
    );
  }
  return (
    <DrillRunner key={round} drills={drills} session onRestart={() => setRound(round + 1)} {...record} />
  );
}

function CoursePicker({ mode, value }: { mode: TrainMode; value: string }) {
  return (
    <label className="course-picker">
      <span>Curso</span>
      <select
        value={value}
        onChange={(event) => {
          window.location.hash = `#/train/${mode}${event.target.value ? `/${event.target.value}` : ""}`;
        }}
      >
        <option value="">{mode === "libre" ? "Todos los cursos" : "Elige un curso"}</option>
        {CATEGORIES.slice(1).map((category) => (
          <optgroup key={category} label={CATEGORY_LABEL[category]}>
            {COURSES.filter((course) => course.category === category).map((course) => (
              <option key={course.id} value={course.id}>
                {course.name}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
    </label>
  );
}

function FreePractice({ courseId, ...record }: RecordProps & { courseId: string | null }) {
  const { progress } = useProgress();
  const progressRef = useRef(progress);
  progressRef.current = progress;
  const [category, setCategory] = useState<Category | "all">("all");
  const [level, setLevel] = useState<Level | "all">("all");
  const [only, setOnly] = useState<"failed" | "mistakes" | null>(null);
  const [round, setRound] = useState(0);

  const pool = useMemo(() => {
    if (only === "mistakes") return shuffled(mistakeDrills(progressRef.current));
    let drills = filterDrills({ category, level, courseId });
    // La lista de fallados se fija al entrar: acertar uno no mueve los demás.
    if (only === "failed") {
      const chosen = new Set(drills.map((drill) => drill.courseId));
      drills = failedDrills(progressRef.current).filter((drill) => chosen.has(drill.courseId));
    }
    const isSolved = (drill: Drill) =>
      progressRef.current.chapters[drill.chapterId]?.solved.includes(drillKey(drill)) === true;
    const mixed = shuffled(drills);
    // Primero lo que falta por resolver. Se ordena al mezclar, no tras cada acierto.
    return [...mixed.filter((drill) => !isSolved(drill)), ...mixed.filter(isSolved)];
  }, [category, level, courseId, only, round]);

  const failed = useMemo(() => failedDrills(progress).length, [progress]);
  const solvedKeys = useMemo(
    () => Object.values(progress.chapters).flatMap((chapter) => chapter.solved),
    [progress],
  );

  return (
    <>
      <div className="toolbar">
        <CoursePicker mode="libre" value={courseId ?? ""} />
        {!courseId && only !== "mistakes" && (
          <>
            <div className="chips" role="group" aria-label="Filtrar por tipo de curso">
              {CATEGORIES.map((item) => (
                <button
                  key={item}
                  className="chip"
                  aria-pressed={category === item}
                  onClick={() => setCategory(item)}
                >
                  {CATEGORY_LABEL[item]}
                </button>
              ))}
            </div>
            <label className="course-picker">
              <span>Nivel</span>
              <select value={level} onChange={(event) => setLevel(event.target.value as Level | "all")}>
                {LEVELS.map((item) => (
                  <option key={item} value={item}>
                    {item === "all" ? "Todos" : LEVEL_LABEL[item]}
                  </option>
                ))}
              </select>
            </label>
          </>
        )}
        <button
          className="chip"
          aria-pressed={only === "failed"}
          onClick={() => setOnly(only === "failed" ? null : "failed")}
        >
          Fallados ({failed})
        </button>
        <button
          className="chip"
          aria-pressed={only === "mistakes"}
          onClick={() => setOnly(only === "mistakes" ? null : "mistakes")}
        >
          De tus partidas ({Object.keys(progress.mistakes).length})
        </button>
        <button className="btn ghost spacer" onClick={() => setRound(round + 1)}>
          Mezclar de nuevo
        </button>
      </div>

      {pool.length > 0 ? (
        <DrillRunner
          key={`${round}-${category}-${level}-${only}`}
          drills={pool}
          solvedKeys={solvedKeys}
          {...record}
        />
      ) : (
        <div className="empty">
          {only === "mistakes"
            ? "Aún no hay errores de tus partidas. Juega contra el motor: al acabar, los más graves aparecerán aquí."
            : only === "failed"
            ? "No tienes nada que repasar aquí. Los ejercicios que falles o cuya solución mires aparecerán en esta lista."
            : "No hay ejercicios con estos filtros."}
        </div>
      )}
    </>
  );
}
