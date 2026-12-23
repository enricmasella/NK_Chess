import { useEffect, useMemo, useState } from "react";
import { CourseCard } from "../components/CourseCard";
import { CATEGORY_LABEL, STATS, searchCourses, LEARNING_PATHS } from "../data";
import { StatsDashboard } from "../components/StatsDashboard";
import type { Category } from "../data/types";
import { readView, saveView } from "../lib/history";

const CATEGORIES: Array<Category | "all"> = ["all", "white", "black", "skills"];

const LEVEL_TEXT: Record<string, string> = {
  beginner: "Principiante",
  intermediate: "Intermedio",
  advanced: "Avanzado",
};

export function CoursesView() {
  // Al volver de un curso se recuperan los filtros que había.
  const [initial] = useState(() => readView() as { category: Category | "all"; query: string } | undefined);
  const [category, setCategory] = useState<Category | "all">(initial?.category ?? "all");
  const [query, setQuery] = useState(initial?.query ?? "");
  useEffect(() => saveView({ category, query }), [category, query]);

  const courses = useMemo(() => searchCourses(query, category), [query, category]);

  return (
    <div className="wrap page courses-page" style={{ paddingTop: "2rem" }}>
      {/* Header bar de catálogo estilo dossier */}
      <div className="catalogue-header" style={{ marginBottom: "2rem", borderBottom: "1px solid var(--line)", paddingBottom: "1.5rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem" }}>
          <div>
            <div className="eyebrow" style={{ marginBottom: "0.5rem" }}>
              // ARCHIVO_CENTRAL · {STATS.courses} CURSOS DISPONIBLES
            </div>
            <h1 style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)", fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.02em" }}>
              CATÁLOGO DE ENTRENAMIENTO
            </h1>
          </div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem", color: "var(--text-muted)" }}>
            [ TOTAL: <span style={{ color: "var(--text)" }}>{STATS.courses} CURSOS</span> /{" "}
            <span style={{ color: "var(--text)" }}>{STATS.chapters} CAPÍTULOS</span> /{" "}
            <span style={{ color: "var(--text)" }}>{STATS.lines} LÍNEAS</span> ]
          </div>
        </div>
      </div>

      {category === "all" && !query && <StatsDashboard />}

      {/* Toolbar de filtros y búsqueda */}
      <div className="toolbar" style={{ margin: "2rem 0" }}>
        <div className="chips" role="group" aria-label="Filtrar por categoría">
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
        <input
          className="search"
          type="search"
          placeholder="Apertura o tema…"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-label="Buscar cursos"
        />
      </div>

      {/* Rutas de aprendizaje destacadas si no hay filtro */}
      {category === "all" && !query && (
        <section className="learning-paths" style={{ marginBottom: "3rem" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "baseline", gap: "0.25rem 1rem", marginBottom: "1rem" }}>
            <h2 style={{ fontSize: "1.3rem", lineHeight: 1.3, fontWeight: 700, color: "var(--text)" }}>
              // RUTAS DE APRENDIZAJE RECOMENDADAS
            </h2>
            <span style={{ fontSize: "0.8rem", color: "var(--text-dim)", fontFamily: "var(--font-mono)" }}>
              [{LEARNING_PATHS.length} RUTAS]
            </span>
          </div>
          <div className="grid four">
            {LEARNING_PATHS.map((path) => (
              <div
                key={path.id}
                className="card card-aw"
                style={{ borderLeft: `3px solid ${path.accent}`, background: "var(--bg-elev)" }}
              >
                <div className="card-top">
                  <span>{LEVEL_TEXT[path.level]}</span>
                  <span className="dot" />
                  <span>{path.subtitle}</span>
                </div>
                <h3>{path.title}</h3>
                <p>{path.description}</p>
                <div className="card-foot" style={{ marginTop: "1rem" }}>
                  <span style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
                    {path.courseIds.length} CURSOS
                  </span>
                  <a href={`#/ruta/${path.id}`} className="inline-arrow-link">
                    <span>VER RUTA</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Grid de cursos con el efecto hover que le gusta al usuario */}
      {courses.length === 0 ? (
        <div className="empty" style={{ padding: "4rem 2rem", textAlign: "center", border: "1px dashed var(--line)" }}>
          <p style={{ marginTop: 0 }}>
            Ningún curso{category !== "all" && ` de «${CATEGORY_LABEL[category]}»`} coincide con “{query}”.
          </p>
          <button
            type="button"
            className="btn"
            onClick={() => {
              setQuery("");
              setCategory("all");
            }}
          >
            Ver todos los cursos
          </button>
        </div>
      ) : (
        <div className="grid">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}
