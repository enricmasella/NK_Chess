import { Chess } from "chess.js";
import { useState } from "react";
import { AsciiSculpture } from "../components/AsciiSculpture";
import { CourseCard } from "../components/CourseCard";
import { COURSES, LEARNING_PATHS, STATS } from "../data";

const LEVEL_TEXT: Record<string, string> = {
  beginner: "Principiante",
  intermediate: "Intermedio",
  advanced: "Avanzado",
};

// Protocolos destacados para el flujo editorial
const FEATURED_IDS = ["fried-liver", "dutch-ilyin-zhenevsky", "smith-morra", "vienna", "dragon", "ruy-lopez"];

interface BoardStudy {
  id: string;
  name: string;
  courseId: string;
  moves: string[];
  /** Stockfish 19 a profundidad 20 en la posición final. */
  evalScore: string;
  commentary: string;
}

const TACTICAL_STUDIES: [BoardStudy, ...BoardStudy[]] = [
  {
    id: "dragon",
    name: "SICILIANA DRAGÓN",
    courseId: "dragon",
    moves: ["e4", "c5", "Nf3", "d6", "d4", "cxd4", "Nxd4", "Nf6", "Nc3", "g6"],
    evalScore: "+0.63",
    commentary:
      "Con ...g6 el negro prepara el fianchetto en g7. Desde ahí el alfil apunta al flanco de dama blanco.",
  },
  {
    id: "fried",
    name: "ATAQUE FRIED LIVER",
    courseId: "fried-liver",
    moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Nf6", "Ng5", "d5", "exd5", "Nxd5", "Nxf7"],
    evalScore: "+1.05",
    commentary:
      "El caballo se entrega en f7 para sacar al rey negro al centro. La dama llega a f3 con jaque.",
  },
  {
    id: "vienna",
    name: "GAMBITO VIENA",
    courseId: "vienna",
    moves: ["e4", "e5", "Nc3", "Nf6", "f4", "d5", "fxe5", "Nxe4"],
    evalScore: "-0.13",
    commentary:
      "3.f4 abre la columna f y disputa el centro. El negro iguala si responde con 3...d5.",
  },
];

/** Dibuja en ASCII la posición real tras las primeras `plies` jugadas. */
function asciiBoard(moves: string[], plies: number): string {
  const chess = new Chess();
  for (const san of moves.slice(0, plies)) chess.move(san);
  const border = `  +${"---+".repeat(8)}`;
  const ranks = chess.board().map((rank, index) => {
    const cells = rank.map((piece) =>
      piece ? (piece.color === "w" ? piece.type.toUpperCase() : piece.type) : ".",
    );
    return `${8 - index} | ${cells.join(" | ")} |`;
  });
  return [border, ...ranks, border, "    a   b   c   d   e   f   g   h"].join("\n");
}

export function Home() {
  const [study, setStudy] = useState<BoardStudy>(TACTICAL_STUDIES[0]);
  const [stepIndex, setStepIndex] = useState<number>(TACTICAL_STUDIES[0].moves.length - 1);
  const featuredCourses = COURSES.filter((c) => FEATURED_IDS.includes(c.id));

  return (
    <div className="stream-canvas">
      {/* Ticker Superior de Telemetría */}
      <div className="cyber-ticker">
        <span className="ticker-badge">[*]</span>
        <span>
          NK_CHESS // {STATS.courses} CURSOS · {STATS.lines} LÍNEAS
          <span className="ticker-extra"> · STOCKFISH 19 EN TU NAVEGADOR · SIN VÍDEOS · SIN CUENTA</span>
        </span>
      </div>

      <div className="wrap stream-flow">
        {/* ====================================================================
            BLOQUE 1: BRAND IDENTITY & HERO MANIFESTO (FLUIDO, SIN CORTE)
            ==================================================================== */}
        <div className="flow-block hero-flow">
          <div className="stream-spine-marker">01 // BRAND IDENT</div>

          <div className="hero-columns">
            <div className="hero-typography">
              <div className="hero-tag">
                <span className="bracket">[</span>
                <span>SISTEMA DE PRECISIÓN TÁCTICA</span>
                <span className="bracket">]</span>
              </div>

              <h1 className="hero-title">
                THE ARCHITECTURE <br />
                <span className="glitch-text" data-text="OF SILENCE.">
                  OF SILENCE.
                </span>
              </h1>

              <p className="hero-lede">
                Aprende ajedrez como se domina un lenguaje: <strong>decidiendo</strong>. Sin vídeos
                de 40 minutos ni explicaciones pasivas. {STATS.courses} cursos con líneas
                revisadas con Stockfish 19 y ejercicios que se corrigen al instante.
              </p>

              <div className="hero-actions">
                <a href="#/cursos" className="btn-awwwards primary">
                  <span>EXPLORAR {STATS.courses} CURSOS</span>
                  <svg viewBox="0 0 10 10" fill="none" className="arrow-icon" aria-hidden="true">
                    <path d="M1 9L9 1M9 1H2M9 1V8" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </a>
                <a href="#/train" className="btn-awwwards secondary">
                  <span>MODO ENTRENAMIENTO</span>
                </a>
                <a href="#/terminal" className="btn-awwwards text-btn">
                  <span>[TERMINAL TÁCTICA]</span>
                </a>
              </div>

              <div className="telemetry-bar">
                <div className="telemetry-cell">
                  <span className="t-label">CURSOS</span>
                  <span className="t-val">{STATS.courses}</span>
                </div>
                <div className="t-divider">/</div>
                <div className="telemetry-cell">
                  <span className="t-label">CAPÍTULOS</span>
                  <span className="t-val">{STATS.chapters}</span>
                </div>
                <div className="t-divider">/</div>
                <div className="telemetry-cell">
                  <span className="t-label">JUGADAS</span>
                  <span className="t-val">{STATS.plies.toLocaleString("es-ES", { useGrouping: true })}</span>
                </div>
                <div className="t-divider">/</div>
                <div className="telemetry-cell">
                  <span className="t-label">MOTOR</span>
                  <span className="t-val">STOCKFISH 19</span>
                </div>
              </div>
            </div>

            {/* Visualizador 3D ASCII Monocromo */}
            <div className="hero-sculpture-col">
              <div className="visual-frame">
                <div className="corner-mark top-left">+</div>
                <div className="corner-mark top-right">+</div>
                <div className="corner-mark bottom-left">+</div>
                <div className="corner-mark bottom-right">+</div>
                <AsciiSculpture width={44} height={22} />
              </div>
            </div>
          </div>
        </div>

        {/* ====================================================================
            BLOQUE 2: FLUJO NARRATIVO EDITORIAL & DUELO TÁCTICO INTERACTIVO
            ==================================================================== */}
        <div className="flow-block tactical-flow">
          <div className="stream-spine-marker">02 // ESTUDIO TÁCTICO INTERACTIVO</div>

          <div className="tactical-layout">
            <div className="tactical-copy">
              <span className="mono-sub">// EL ERROR DE MIRAR EN VEZ DE CALCULAR</span>
              <h2 className="tactical-headline">
                "LA ATENCIÓN NO SE PIDE.
                <br />
                SE TOMA EN EL TABLERO."
              </h2>
              <p>
                Ver a un Gran Maestro jugar en YouTube produce una falsa sensación de entendimiento:
                parece fácil porque él ya resolvió la tensión por ti. Pero al sentarte a jugar, tu
                cerebro no tiene memoria muscular.
              </p>
              <p>
                En <strong>NK_CHESS</strong> cada capítulo es un estudio activo. Mueves la pieza,
                evalúas la réplica del rival y entiendes el porqué de cada casilla. Si fallas, el
                sistema no te juzga: te enseña la refutación exacta.
              </p>
              <div className="tactical-quote">
                "Una casilla cedida es territorio que jamás podrás volver a reclamar."
              </div>
            </div>

            {/* Consola Interactiva del Estudio */}
            <div className="tactical-widget-box card-aw">
              <div className="widget-header">
                <span className="widget-tag">// ESTUDIO TÁCTICO // STOCKFISH 19</span>
                <div className="study-tabs">
                  {TACTICAL_STUDIES.map((s) => (
                    <button
                      key={s.id}
                      className={`s-tab ${study.id === s.id ? "active" : ""}`}
                      onClick={() => {
                        setStudy(s);
                        setStepIndex(s.moves.length - 1);
                      }}
                    >
                      {s.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tablero ASCII reactivo */}
              <pre className="ascii-board-display">
                {asciiBoard(study.moves, stepIndex + 1)}
              </pre>

              {/* Línea de jugadas interactiva */}
              <div className="study-moves-track">
                <span className="track-label">LÍNEA TEÓRICA:</span>
                <div className="moves-chip-list">
                  {study.moves.map((move, idx) => (
                    <button
                      key={idx}
                      className={`move-chip ${idx === stepIndex ? "current" : ""}`}
                      onClick={() => setStepIndex(idx)}
                      title={`Ver posición tras ${move}`}
                    >
                      {idx % 2 === 0 ? `${idx / 2 + 1}.${move}` : move}
                    </button>
                  ))}
                </div>
              </div>

              <div className="widget-footer">
                <div className="eval-pill">
                  <span className="eval-dot" />
                  <span>EVALUACIÓN FINAL: {study.evalScore}</span>
                </div>
                <span className="commentary-text">{study.commentary}</span>
                <a href={`#/curso/${study.courseId}`} className="study-link">
                  <span>ESTUDIAR CURSO COMPLETO</span>
                  <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M6 3l6 5-6 5V3z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ====================================================================
            BLOQUE 3: PROTOCOLOS EMBLEMÁTICOS (BLOQUE 1: 1.e4 Y LÍNEAS MAESTRAS)
            ==================================================================== */}
        <div className="flow-block catalog-flow">
          <div className="stream-spine-marker">03 // CURSOS SELECCIONADOS</div>

          <div className="flow-header">
            <div>
              <span className="mono-sub">// REPERTORIOS CRÍTICOS</span>
              <h2 className="flow-title">BLOQUE 1: LÍNEAS MAESTRAS Y 1.e4</h2>
            </div>
            <a href="#/cursos" className="see-more-link">
              <span>VER CATÁLOGO COMPLETO ({STATS.courses} CURSOS)</span>
              <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor">
                <path d="M6 3l6 5-6 5V3z" />
              </svg>
            </a>
          </div>

          <div className="grid">
            {featuredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>

        {/* ====================================================================
            BLOQUE 4: RUTAS DE APRENDIZAJE ESTRUCTURADAS
            ==================================================================== */}
        <div className="flow-block paths-flow">
          <div className="stream-spine-marker">04 // RUTAS DE APRENDIZAJE</div>

          <div className="flow-header">
            <div>
              <span className="mono-sub">// PLANES DE ESTUDIO INTEGRADOS</span>
              <h2 className="flow-title">MATRICES DE MAESTRÍA</h2>
            </div>
            <span className="mono-label">[{LEARNING_PATHS.length} RUTAS]</span>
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
                <div className="card-foot" style={{ marginTop: "1.2rem" }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem" }}>
                    {path.courseIds.length} CURSOS
                  </span>
                  <a href={`#/ruta/${path.id}`} className="inline-arrow-link">
                    <span>INICIAR RUTA</span>
                    <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor">
                      <path d="M6 3l6 5-6 5V3z" />
                    </svg>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ====================================================================
            BLOQUE 5: LOS CUATRO MANDAMIENTOS DE NK_CHESS (MARCA)
            ==================================================================== */}
        <div className="flow-block brand-flow">
          <div className="stream-spine-marker">05 // CÓDIGO DE MARCA</div>

          <div className="flow-header">
            <div>
              <span className="mono-sub">// IDENTIDAD Y PRECISIÓN</span>
              <h2 className="flow-title">LOS CUATRO PILARES DE NK_CHESS</h2>
            </div>
          </div>

          <div className="principles-grid">
            <div className="principle-card card-aw">
              <span className="principle-num">01</span>
              <div className="corner-mark top-right">+</div>
              <h3>CÁLCULO ACTIVO</h3>
              <p>
                La memoria pasiva de ver vídeos se olvida a los tres días. El cálculo activo
                interactivo en el tablero fija patrones indelebles en la corteza cognitiva.
              </p>
            </div>
            <div className="principle-card card-aw">
              <span className="principle-num">02</span>
              <div className="corner-mark top-right">+</div>
              <h3>REVISIÓN CON STOCKFISH 19</h3>
              <p>
                Las líneas principales pasan por el motor a profundidad 16. Las jugadas que el
                motor discute, como las de muchos gambitos, quedan anotadas en la auditoría.
              </p>
            </div>
            <div className="principle-card card-aw">
              <span className="principle-num">03</span>
              <div className="corner-mark top-right">+</div>
              <h3>MONOCROMO Y CERO RUIDO</h3>
              <p>
                Sin puntos de colores que distraen ni ludificación barata. Sólo la geometría desnuda
                de 64 casillas, las piezas de alta definición y tu razonamiento táctico.
              </p>
            </div>
            <div className="principle-card card-aw">
              <span className="principle-num">04</span>
              <div className="corner-mark top-right">+</div>
              <h3>DOMINIO DEL REPERTORIO</h3>
              <p>
                {STATS.courses} cursos pensados para que sepas exactamente qué responder en cada
                fase de la partida: desde la primera jugada hasta el final de torres.
              </p>
            </div>
          </div>
        </div>

        {/* ====================================================================
            BLOQUE 6: LANZADERA FINAL DE LA MARCA
            ==================================================================== */}
        <div className="flow-block footer-flow">
          <div className="banner-box card-aw">
            <div className="corner-mark top-left">+</div>
            <div className="corner-mark top-right">+</div>
            <div className="corner-mark bottom-left">+</div>
            <div className="corner-mark bottom-right">+</div>

            <pre className="banner-ascii">
{String.raw`
 _   _ _  __     ____ _                     
| \ | | |/ /    / ___| |__   ___  ___ ___   
|  \| | ' /    | |   | '_ \ / _ \/ __/ __|  
| |\  | . \    | |___| | | |  __/\__ \__ \  
|_| \_|_|\_\    \____|_| |_|\___||___/___/  
              [SYSTEM_STATUS: ONLINE]
`}
            </pre>

            <div style={{ textAlign: "center", marginTop: "1.2rem" }}>
              <p style={{ color: "var(--text-muted)", marginBottom: "1.6rem", fontSize: "15px" }}>
                Comienza ahora tu entrenamiento táctico con el catálogo completo de repertorios.
              </p>
              <a href="#/cursos" className="btn-awwwards primary" style={{ display: "inline-flex" }}>
                <span>ACCEDER AL CATÁLOGO ({STATS.courses}&nbsp;CURSOS)</span>
                <svg viewBox="0 0 10 10" fill="none" className="arrow-icon" aria-hidden="true">
                  <path d="M1 9L9 1M9 1H2M9 1V8" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
