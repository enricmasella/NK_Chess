import { CourseCard } from "../components/CourseCard";
import { getCourse, LEVEL_LABEL, type LearningPath } from "../data";
import type { Course } from "../data/types";
import { courseProgress, useProgress } from "../lib/progress";

export function PathView({ path }: { path: LearningPath }) {
  const { progress } = useProgress();
  const courses = path.courseIds
    .map(getCourse)
    .filter((course): course is Course => course !== undefined);
  const chapterIds = courses.flatMap((course) => course.chapters.map((chapter) => chapter.id));
  const percent = courseProgress(progress, chapterIds);

  return (
    <div className="wrap page">
      <nav className="crumbs" aria-label="Migas de pan">
        <a href="#/cursos">Catálogo</a>
        <span>/</span>
        <span>Ruta</span>
      </nav>
      <p className="eyebrow">
        {LEVEL_LABEL[path.level]} · {path.subtitle}
      </p>
      <h1 className="page-title">{path.title}</h1>
      <p style={{ color: "var(--text-muted)", maxWidth: "60ch" }}>{path.description}</p>

      <div className="section-title">
        <h2>Cursos en orden</h2>
        <span>
          {courses.length} cursos · {chapterIds.length} capítulos · {percent}% completado
        </span>
      </div>
      <div className="grid" style={{ paddingBottom: 40 }}>
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
}
