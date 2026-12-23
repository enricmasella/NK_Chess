import { useRef, useState } from "react";
import { COURSES, CATEGORY_LABEL } from "../data";
import type { Category } from "../data/types";
import { dueDrills } from "../lib/drills";
import { courseProgress, GOALS, parseProgress, useProgress, xpOf, type ProgressState } from "../lib/progress";
import { MAX_FILE_BYTES } from "../lib/games";
import { accuracy, addDays, dayKey, streak } from "../lib/schedule";

/** Días que muestra el gráfico de actividad. */
const ACTIVITY_DAYS = 28;

export function ProgressView() {
  const { progress, unsaved, reset, restore, setGoal } = useProgress();
  const today = dayKey();
  const right = accuracy(progress.days, today, 30);
  const days = streak(progress.days, today);
  const due = dueDrills(progress, today).length;
  const chapters = Object.entries(progress.chapters);
  const studied = chapters.filter(([, value]) => value.studied).length;
  const solved = chapters.reduce((total, [, value]) => total + value.solved.length, 0);
  const totalChapters = COURSES.reduce((total, course) => total + course.chapters.length, 0);
  const xp = xpOf(progress);

  const categories: Array<{ key: Category; courses: typeof COURSES }> = [
    { key: "white", courses: COURSES.filter((course) => course.category === "white") },
    { key: "black", courses: COURSES.filter((course) => course.category === "black") },
    { key: "skills", courses: COURSES.filter((course) => course.category === "skills") },
  ];

  const activeCourses = COURSES.filter((course) =>
    course.chapters.some((chapter) => progress.chapters[chapter.id]?.studied),
  );

  return (
    <div className="wrap page">
      <p className="eyebrow">Tu progreso</p>
      <h1 className="page-title">Constancia sobre intensidad</h1>
      <p style={{ color: "var(--text-muted)", maxWidth: "60ch" }}>
        El progreso se guarda en este navegador. Cada capítulo estudiado vale 20 XP y cada ejercicio
        resuelto 10 XP.
      </p>

      {unsaved && (
        <p className="games-notice" role="alert">
          Este navegador no deja guardar datos: tu progreso se perderá al cerrar la página. Descarga una copia
          más abajo.
        </p>
      )}

      <div className="stat-grid six">
        <div className="stat-card">
          <div className="stat-value">{xp.toLocaleString("es-ES")}</div>
          <div className="stat-label">XP</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">
            {studied}
            <span style={{ fontSize: 16, color: "var(--text-dim)" }}> / {totalChapters}</span>
          </div>
          <div className="stat-label">Capítulos estudiados</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{solved.toLocaleString("es-ES")}</div>
          <div className="stat-label">Ejercicios resueltos</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{activeCourses.length}</div>
          <div className="stat-label">Cursos empezados</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{days}</div>
          <div className="stat-label">{days === 1 ? "Día seguido" : "Días seguidos"}</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{right === null ? "—" : `${right} %`}</div>
          <div className="stat-label">A la primera, 30 días</div>
        </div>
      </div>

      <div className="section-title">
        <h2>Entrenamiento</h2>
        <span>Últimas cuatro semanas</span>
      </div>
      <Activity progress={progress} today={today} />
      <div className="toolbar">
        <div className="chips" role="group" aria-label="Meta diaria de ejercicios">
          {GOALS.map((goal) => (
            <button
              key={goal}
              className="chip"
              aria-pressed={progress.goal === goal}
              onClick={() => setGoal(goal)}
            >
              {goal} al día
            </button>
          ))}
        </div>
        <a className="btn primary spacer" href="#/train">
          Entrenar ahora{due > 0 && ` (${due} por repasar)`}
        </a>
      </div>

      <div className="section-title">
        <h2>Progreso por categoría</h2>
        <span>{totalChapters} capítulos en total</span>
      </div>

      <div className="breakdown" style={{ paddingBottom: 40 }}>
        {categories.map(({ key, courses }) => {
          const ids = courses.flatMap((course) => course.chapters.map((chapter) => chapter.id));
          const done = ids.filter((id) => progress.chapters[id]?.studied).length;
          const percent = ids.length ? Math.round((done / ids.length) * 100) : 0;
          return (
            <div className="breakdown-row" key={key}>
              <div className="row-head">
                <span>{CATEGORY_LABEL[key]}</span>
                <span>
                  {done} / {ids.length}
                </span>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${percent}%` }} />
              </div>
            </div>
          );
        })}
      </div>

      <div className="section-title">
        <h2>Cursos en marcha</h2>
        <span>{activeCourses.length ? "Continúa donde lo dejaste" : "Todavía sin empezar"}</span>
      </div>

      <div className="breakdown" style={{ paddingBottom: 40 }}>
        {activeCourses.length === 0 && (
          <div className="empty">
            Aún no has estudiado ningún capítulo. <a href="#/cursos" style={{ color: "var(--gold)" }}>Elige un curso</a>.
          </div>
        )}
        {activeCourses.map((course) => {
          const percent = courseProgress(
            progress,
            course.chapters.map((chapter) => chapter.id),
          );
          return (
            <a className="breakdown-row" key={course.id} href={`#/curso/${course.id}`}>
              <div className="row-head">
                <span style={{ color: "var(--text)" }}>{course.name}</span>
                <span>{percent}%</span>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${percent}%` }} />
              </div>
            </a>
          );
        })}
      </div>

      <Backup progress={progress} onRestore={restore} />

      <button
        className="btn"
        onClick={() => {
          if (window.confirm("¿Borrar todo el progreso guardado en este navegador?")) reset();
        }}
      >
        Reiniciar progreso
      </button>
    </div>
  );
}

/** Ejercicios de cada día; la línea marca la meta diaria. */
function Activity({ progress, today }: { progress: ProgressState; today: string }) {
  const days = Array.from({ length: ACTIVITY_DAYS }, (_, i) => {
    const day = addDays(today, i - ACTIVITY_DAYS + 1);
    return { day, done: progress.days[day]?.done ?? 0, clean: progress.days[day]?.clean ?? 0 };
  });
  const top = Math.max(progress.goal, ...days.map((item) => item.done));
  const total = days.reduce((sum, item) => sum + item.done, 0);

  return (
    <figure className="activity">
      <div className="activity-bars" role="img" aria-label={`${total} ejercicios en ${ACTIVITY_DAYS} días`}>
        <span className="activity-goal" style={{ bottom: `${(progress.goal / top) * 100}%` }} />
        {total === 0 && <span className="activity-empty">Aquí verás los ejercicios que hagas cada día.</span>}
        {days.map(({ day, done, clean }) => (
          <span
            key={day}
            className={`activity-day${done >= progress.goal ? " met" : ""}`}
            title={`${day.split("-").reverse().join("/")}: ${done} ejercicios, ${clean} a la primera`}
          >
            <span style={{ height: `${(done / top) * 100}%` }} />
          </span>
        ))}
      </div>
      <figcaption>
        <span>Hace cuatro semanas</span>
        <span>Línea: meta de {progress.goal} al día</span>
        <span>Hoy</span>
      </figcaption>
    </figure>
  );
}

/** Copia del progreso en un archivo, para guardarla o llevarla a otro dispositivo. */
function Backup({
  progress,
  onRestore,
}: {
  progress: ProgressState;
  onRestore: (raw: string) => boolean;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState<string | null>(null);

  const download = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(progress)], { type: "application/json" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `nk-chess-progreso-${dayKey()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section style={{ paddingBottom: 40 }}>
      <div className="section-title">
        <h2>Copia de seguridad</h2>
        <span>Para otro móvil u ordenador</span>
      </div>
      <p className="train-help">
        Descarga tu progreso en un archivo y cárgalo en otro navegador. Al cargarlo sustituye al que haya.
      </p>
      <div className="session-actions">
        <button className="btn" onClick={download}>
          Descargar copia
        </button>
        <button className="btn" onClick={() => fileRef.current?.click()}>
          Cargar copia
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          hidden
          aria-label="Archivo de progreso"
          onChange={async (event) => {
            const file = event.target.files?.[0];
            event.target.value = "";
            if (!file) return;
            const raw = file.size > MAX_FILE_BYTES ? "" : await file.text();
            if (!parseProgress(raw, dayKey())) {
              setMessage("Ese archivo no es una copia de NK_Chess.");
              return;
            }
            if (!window.confirm("¿Sustituir el progreso de este navegador por el de la copia?")) return;
            onRestore(raw);
            setMessage("Progreso cargado.");
          }}
        />
      </div>
      {message && (
        <p className="games-notice" role="status">
          {message}
        </p>
      )}
    </section>
  );
}
