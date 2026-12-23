import { useState, useRef, useEffect } from "react";
import { COURSES, searchCourses, STATS } from "../data";
import { ENGINE_NAME } from "../lib/chessEngine";
import { dueDrills } from "../lib/drills";
import { useProgress, xpOf } from "../lib/progress";
import { dayKey, streak } from "../lib/schedule";

interface HistoryItem {
  cmd: string;
  output: string | React.ReactNode;
}

export function TerminalView() {
  const { progress } = useProgress();
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<HistoryItem[]>([
    {
      cmd: "sys.init",
      output: (
        <div>
          <div className="term-banner">
            NK_CHESS // {STATS.courses} CURSOS · {STATS.chapters} CAPÍTULOS · {STATS.lines} LÍNEAS
          </div>
          <div style={{ marginTop: 8 }}>Escribe <span style={{ color: "#ffffff", fontWeight: "bold" }}>help</span> para listar los comandos disponibles.</div>
        </div>
      ),
    },
  ]);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Sin desplazar la página. En táctil no se abre el teclado sin pedirlo.
    if (window.matchMedia("(hover: hover)").matches) inputRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    // Al abrir la vista no hay nada que seguir: solo se baja tras un comando.
    if (history.length > 1) bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [history]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = input.trim();
    if (!clean) return;

    const parts = clean.toLowerCase().split(/\s+/);
    const cmd = parts[0];

    let output: React.ReactNode = "";

    switch (cmd) {
      case "help":
        output = (
          <div className="term-help">
            <span style={{ color: "var(--text)" }}>help</span>
            <span style={{ color: "var(--text-muted)" }}>Muestra esta lista de comandos.</span>
            <span style={{ color: "var(--text)" }}>courses</span>
            <span style={{ color: "var(--text-muted)" }}>Muestra estadísticas y muestras del catálogo.</span>
            <span style={{ color: "var(--text)" }}>search texto</span>
            <span style={{ color: "var(--text-muted)" }}>Busca cursos por nombre, tema o capítulo.</span>
            <span style={{ color: "var(--text)" }}>train</span>
            <span style={{ color: "var(--text-muted)" }}>Abre la sesión de entrenamiento de hoy.</span>
            <span style={{ color: "var(--text)" }}>games</span>
            <span style={{ color: "var(--text-muted)" }}>Compara tus partidas con los cursos.</span>
            <span style={{ color: "var(--text)" }}>status</span>
            <span style={{ color: "var(--text-muted)" }}>Motor, catálogo y progreso guardado.</span>
            <span style={{ color: "var(--text)" }}>random</span>
            <span style={{ color: "var(--text-muted)" }}>Genera una recomendación de estudio aleatoria.</span>
            <span style={{ color: "var(--text)" }}>clear</span>
            <span style={{ color: "var(--text-muted)" }}>Limpia el buffer de la terminal.</span>
            <span style={{ color: "var(--text)" }}>exit</span>
            <span style={{ color: "var(--text-muted)" }}>Regresa a la base de operaciones (home).</span>
          </div>
        );
        break;

      case "courses":
        output = (
          <div>
            <div>[SYS_CATALOGUE] Total cursos: {STATS.courses} | Capítulos: {STATS.chapters}</div>
            <div style={{ marginTop: 6 }}>
              {COURSES.slice(0, 6).map((c) => (
                <div key={c.id}>
                  • <a href={`#/curso/${c.id}`} style={{ textDecoration: "underline" }}>{c.name}</a> [{c.elo} - {c.stage}]
                </div>
              ))}
              <div style={{ opacity: 0.6, marginTop: 4 }}>...y {COURSES.length - 6} cursos más en <a href="#/cursos" style={{ textDecoration: "underline" }}>el catálogo</a></div>
            </div>
          </div>
        );
        break;

      case "status":
        output = (
          <div>
            <div>MOTOR: {ENGINE_NAME} (WebAssembly, en este navegador)</div>
            <div>CATÁLOGO: {STATS.lines} líneas, {STATS.plies} jugadas</div>
            <div>PROGRESO: {xpOf(progress)} XP guardados en este navegador</div>
            <div>
              ENTRENAMIENTO: {dueDrills(progress, dayKey()).length} por repasar, racha de{" "}
              {streak(progress.days, dayKey())} días
            </div>
          </div>
        );
        break;

      case "search": {
        const query = parts.slice(1).join(" ");
        const found = query ? searchCourses(query, "all") : [];
        output = !query ? (
          <div>Escribe qué buscas, por ejemplo: search siciliana</div>
        ) : found.length === 0 ? (
          <div>Ningún curso coincide con "{query}".</div>
        ) : (
          <div>
            {found.slice(0, 10).map((c) => (
              <div key={c.id}>
                • <a href={`#/curso/${c.id}`} style={{ textDecoration: "underline" }}>{c.name}</a> [{c.elo}]
              </div>
            ))}
            {found.length > 10 && <div>...y {found.length - 10} más. Afina la búsqueda.</div>}
          </div>
        );
        break;
      }

      case "train":
        window.location.hash = "#/train";
        return;

      case "games":
        window.location.hash = "#/partidas";
        return;

      case "random": {
        const rand = COURSES[Math.floor(Math.random() * COURSES.length)];
        if (!rand) return;
        output = (
          <div>
            <div>OBJETIVO TÁCTICO RECOMENDADO:</div>
            <div style={{ color: "var(--text)", fontWeight: "bold" }}>{rand.name}</div>
            <div style={{ color: "var(--text-muted)" }}>{rand.summary}</div>
            <div style={{ marginTop: 6 }}>
              <a href={`#/curso/${rand.id}`} className="btn" style={{ display: "inline-block", padding: "4px 10px", border: "1px solid var(--text)" }}>
                INICIAR ESTUDIO [{rand.id}] →
              </a>
            </div>
          </div>
        );
        break;
      }

      case "clear":
        setHistory([]);
        setInput("");
        return;

      case "exit":
        window.location.hash = "#/";
        return;

      default:
        output = (
          <div style={{ color: "#ff5555" }}>
            Comando no reconocido: "{clean}". Escribe `help` para ver comandos válidos.
          </div>
        );
        break;
    }

    setHistory((prev) => [...prev, { cmd: clean, output }]);
    setInput("");
  };

  return (
    <div className="wrap page terminal-page" style={{ paddingTop: "2rem" }}>
      <div style={{ border: "1px solid var(--line-strong)", background: "#050505", padding: "1.5rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--line)", paddingBottom: "0.75rem", marginBottom: "1rem" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem", color: "var(--text-muted)" }}>
            TERMINAL // NK_CHESS
          </span>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem", color: "#55ff55" }}>
            ● ONLINE
          </span>
        </div>

        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.9rem", minHeight: "min(360px, 40dvh)", overflowWrap: "anywhere" }}>
          {history.map((h, i) => (
            <div key={i} style={{ marginBottom: "1rem" }}>
              <div style={{ color: "var(--text-muted)" }}>
                guest@nk-chess:~$ <span style={{ color: "#ffffff" }}>{h.cmd}</span>
              </div>
              <div style={{ marginTop: "4px", color: "var(--text)", lineHeight: 1.6 }}>{h.output}</div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        <form onSubmit={handleCommand} style={{ display: "flex", alignItems: "center", borderTop: "1px solid var(--line)", paddingTop: "0.75rem", marginTop: "1rem" }}>
          <span className="term-ps1">
            <span className="term-user">guest@nk-chess:</span>~$
          </span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            style={{
              flex: 1,
              minWidth: 0,
              minHeight: 32,
              background: "transparent",
              border: "none",
              color: "#ffffff",
              fontFamily: "var(--font-mono)",
              fontSize: "0.9rem",
              outline: "none",
            }}
            aria-label="Comando"
            placeholder="Escribe un comando..."
          />
        </form>
      </div>
    </div>
  );
}
