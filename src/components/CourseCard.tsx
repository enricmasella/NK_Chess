import { CATEGORY_LABEL, LEVEL_LABEL } from "../data";
import type { Course, Stage } from "../data/types";
import { courseProgress, useProgress } from "../lib/progress";

const STAGE_LABEL: Record<Stage, string> = {
  opening: "Apertura",
  middlegame: "Medio juego",
  endgame: "Final",
  all: "Todo el juego",
};

export function CourseCard({ course }: { course: Course }) {
  const { progress } = useProgress();
  const percent = courseProgress(
    progress,
    course.chapters.map((chapter) => chapter.id),
  );
  return (
    <a className="card card-aw" href={`#/curso/${course.id}`}>
      <div className="card-top">
        <span>{CATEGORY_LABEL[course.category]}</span>
        <span className="dot" />
        <span>{STAGE_LABEL[course.stage]}</span>
        {course.status === "soon" && <span className="badge soon">En preparación</span>}
      </div>
      <h3>{course.name}</h3>
      <p>{course.summary}</p>
      <div className="card-foot">
        <span>
          {course.chapters.length} cap. · {course.elo}
        </span>
        <span>{LEVEL_LABEL[course.levels[0] ?? "beginner"]}</span>
      </div>
      <div className="progress-track" aria-hidden="true">
        <div className="progress-fill" style={{ width: `${percent}%` }} />
      </div>
    </a>
  );
}
