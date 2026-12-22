import { COURSES, STATS } from "../data";
import { dueDrills } from "../lib/drills";
import { courseProgress, useProgress } from "../lib/progress";
import { dayKey } from "../lib/schedule";

/** Resumen del progreso y acceso directo al curso que quedó a medias. */
export function StatsDashboard() {
  const { progress } = useProgress();
  const chapters = Object.values(progress.chapters);
  const studied = chapters.filter((chapter) => chapter.studied).length;
  const solved = chapters.reduce((total, chapter) => total + chapter.solved.length, 0);
  const percent = Math.round((studied / STATS.chapters) * 100);

  const due = dueDrills(progress, dayKey()).length;

  const current = COURSES.find((course) => {
    const done = courseProgress(progress, course.chapters.map((chapter) => chapter.id));
    return done > 0 && done < 100;
  });
  const next = current?.chapters.find((chapter) => !progress.chapters[chapter.id]?.studied);

  return (
    <section className="stats-strip" aria-label="Tu progreso">
      <div className="stats-strip-row">
        <span>
          <strong>
            {studied} / {STATS.chapters}
          </strong>{" "}
          capítulos
        </span>
        <span>
          <strong>{solved}</strong> ejercicios resueltos
        </span>
        <span>
          <strong>{percent}%</strong> completado
        </span>
        {due > 0 && (
          <a className="btn" href="#/train">
            Repasar hoy ({due})
          </a>
        )}
        {current && next && (
          <a className="btn primary" href={`#/curso/${current.id}/${next.id}`}>
            Continuar: {next.title}
          </a>
        )}
      </div>
      <div className="progress-track" aria-hidden="true">
        <div className="progress-fill" style={{ width: `${percent}%` }} />
      </div>
    </section>
  );
}
