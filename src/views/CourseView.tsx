import { CATEGORY_LABEL, LEVEL_LABEL } from "../data";
import { drillsOf } from "../lib/drills";
import type { Course } from "../data/types";
import { courseProgress, useProgress } from "../lib/progress";

export function CourseView({ course }: { course: Course }) {
  const { progress } = useProgress();
  const percent = courseProgress(
    progress,
    course.chapters.map((chapter) => chapter.id),
  );
  const lines = course.chapters.reduce(
    (total, chapter) => total + 1 + (chapter.alternatives?.length ?? 0),
    0,
  );

  const drills = course.chapters.map((chapter) => drillsOf(course, chapter).length);
  const totalDrills = drills.reduce((total, count) => total + count, 0);

  const nextChapter =
    course.chapters.find((chapter) => !progress.chapters[chapter.id]?.studied) ?? course.chapters[0];

  return (
    <div className="wrap">
      <nav className="crumbs" aria-label="Migas de pan">
        <a href="#/cursos">Catálogo</a>
        <span>/</span>
        <span>{CATEGORY_LABEL[course.category]}</span>
      </nav>

      <header className="course-head">
        <div>
          <p className="eyebrow">
            {course.status === "soon" ? "En preparación" : "Curso"} · {course.elo} Elo
          </p>
          <h1>{course.name}</h1>
          <p className="lede">{course.summary}</p>
          <div className="meta-row">
            <span className="badge">{CATEGORY_LABEL[course.category]}</span>
            {course.levels.map((level) => (
              <span className="badge" key={level}>
                {LEVEL_LABEL[level]}
              </span>
            ))}
            {course.tags.map((tag) => (
              <span className="badge" key={tag}>
                {tag}
              </span>
            ))}
          </div>
        </div>

        <aside className="panel">
          <h2 className="panel-title">Progreso</h2>
          <dl>
            <div>
              <dt>Capítulos</dt>
              <dd>{course.chapters.length}</dd>
            </div>
            <div>
              <dt>Líneas</dt>
              <dd>{lines}</dd>
            </div>
            <div>
              <dt>Ejercicios</dt>
              <dd>{totalDrills}</dd>
            </div>
            <div>
              <dt>Completado</dt>
              <dd>{percent}%</dd>
            </div>
          </dl>
          <div className="progress-track" style={{ marginTop: 16 }}>
            <div className="progress-fill" style={{ width: `${percent}%` }} />
          </div>
          {nextChapter && (
            <a
              className="btn primary"
              style={{ marginTop: 18, width: "100%", justifyContent: "center" }}
              href={`#/curso/${course.id}/${nextChapter.id}`}
            >
              {percent === 100 ? "Repasar curso" : percent > 0 ? "Continuar" : "Empezar curso"}
            </a>
          )}
          {totalDrills > 0 && (
            <div className="course-train">
              <a className="btn" href={`#/train/libre/${course.id}`}>
                Ejercicios
              </a>
              <a className="btn" href={`#/train/linea/${course.id}`}>
                Línea completa
              </a>
            </div>
          )}
        </aside>
      </header>

      <div className="section-title">
        <h2>Capítulos</h2>
        <span>Estudio + ejercicios</span>
      </div>

      <div className="chapter-list">
        {course.chapters.map((chapter, index) => {
          const state = progress.chapters[chapter.id];
          return (
            <a className="chapter-row" key={chapter.id} href={`#/curso/${course.id}/${chapter.id}`}>
              <span className="chapter-num">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3>{chapter.title}</h3>
                <p>{chapter.idea}</p>
              </div>
              <span className={`chapter-state${state?.studied ? " done" : ""}`}>
                {state?.studied ? "Estudiado" : variantsLabel(chapter.alternatives?.length ?? 0)}
              </span>
            </a>
          );
        })}
      </div>
    </div>
  );
}

function variantsLabel(count: number): string {
  if (count === 0) return "Una línea";
  return count === 1 ? "1 variante" : `${count} variantes`;
}
