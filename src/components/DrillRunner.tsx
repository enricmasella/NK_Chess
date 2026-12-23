import { Chess } from "chess.js";
import { useMemo, useState } from "react";
import { getCourse } from "../data";
import type { Drill } from "../data/types";
import { analyzeMove } from "../lib/chessEngine";
import { MAIN_LINE, positionKey } from "../lib/chess";
import { answerMove, drillKey, solves } from "../lib/drills";
import { MISTAKES_ID } from "../lib/mistakes";
import { useProgress } from "../lib/progress";
import { fullRepertoire } from "../lib/repertoire";
import { Board } from "./Board";

interface DrillRunnerProps {
  drills: Drill[];
  /** `clean` es falso si hubo fallos o ayudas antes de acertar. */
  onSolved?: (drill: Drill, clean: boolean) => void;
  onFailed?: (drill: Drill) => void;
  solvedKeys?: string[];
  /** Sesión con final: lo fallado vuelve a salir y al terminar hay resumen. */
  session?: boolean;
  /** Botones que se muestran bajo el resumen de la sesión. */
  onRestart?: () => void;
}

type Status = "idle" | "good" | "bad" | "other" | "shown";

/** Jugada que otro capítulo o curso enseña en esta misma posición. */
function taughtElsewhere(drill: Drill, san: string): string | null {
  const side = getCourse(drill.courseId)?.side;
  if (!side) return null;
  const moves = fullRepertoire(side).get(positionKey(drill.fen)) ?? [];
  const found =
    moves.find((move) => move.san === san && !move.aside && move.courseId === drill.courseId) ??
    moves.find((move) => move.san === san && !move.aside);
  if (!found) return null;
  return found.courseId === drill.courseId
    ? `el capítulo «${found.chapterTitle}» de este curso`
    : `el curso «${getCourse(found.courseId)?.name ?? found.chapterTitle}»`;
}

export function DrillRunner({
  drills,
  onSolved,
  onFailed,
  solvedKeys = [],
  session = false,
  onRestart,
}: DrillRunnerProps) {
  const [queue, setQueue] = useState(drills);
  const [index, setIndex] = useState(0);
  const [status, setStatus] = useState<Status>("idle");
  const [attempt, setAttempt] = useState<{ san: string; note: string } | null>(null);
  const [hint, setHint] = useState(false);
  const [clean, setClean] = useState(true);
  const [verdict, setVerdict] = useState<string | null>(null);
  /** Primer resultado de cada ejercicio de la sesión: verdadero si salió a la primera. */
  const [results, setResults] = useState<Map<string, boolean>>(new Map());

  const { progress, removeMistake } = useProgress();

  const drill = queue[index];
  const answer = useMemo(() => (drill ? answerMove(drill) : null), [drill]);
  const solvedSet = useMemo(() => new Set(solvedKeys), [solvedKeys]);

  if (drills.length === 0) {
    return (
      <div className="empty">
        Este capítulo no tiene ejercicios: es una línea de demostración o no hay ninguna jugada tuya que
        encontrar.
      </div>
    );
  }
  if (!drill) return <SessionSummary drills={drills} results={results} onRestart={onRestart} />;

  const key = drillKey(drill);
  const own = drill.courseId === MISTAKES_ID;
  // En un error propio puede valer más de una jugada: el tablero enseña la que se ha hecho.
  const solution = status === "good" && attempt ? answerMove(drill, attempt.san) : answer;
  const course = getCourse(drill.courseId);
  // Juega quien tiene el turno: al mezclar cursos conviven ejercicios de los dos bandos.
  const orientation = drill.fen.split(" ")[1] === "b" ? "black" : "white";

  const settle = (first: boolean) => {
    if (!results.has(key)) setResults(new Map(results).set(key, first));
  };

  const miss = () => {
    setClean(false);
    settle(false);
    onFailed?.(drill);
  };

  const solve = (from: string, to: string, promotion?: string) => {
    let san: string;
    try {
      san = new Chess(drill.fen).move({ from, to, promotion: promotion ?? "q" }).san;
    } catch {
      return;
    }
    setVerdict(null);
    if (solves(drill, san)) {
      setAttempt({ san, note: "" });
      setStatus("good");
      settle(clean);
      // Repetir la solución sirve para practicar, pero no puntúa.
      if (status !== "shown") onSolved?.(drill, clean);
      return;
    }
    if (status === "shown") return;
    const elsewhere = taughtElsewhere(drill, san);
    if (elsewhere) {
      setAttempt({ san, note: elsewhere });
      setStatus("other");
      return;
    }
    setAttempt({ san, note: "" });
    setStatus("bad");
    miss();
  };

  const explain = () => {
    if (!attempt) return;
    const { san } = attempt;
    setVerdict("Analizando con Stockfish...");
    analyzeMove(drill.fen, san)
      .then((result) =>
        // No se nombra la mejor jugada: suele ser la solución.
        setVerdict((current) => (current === null ? null : verdictText(san, result.centipawnLoss, own))),
      )
      .catch(() => setVerdict("El motor no está disponible en este navegador."));
  };

  const next = () => {
    if (session && results.get(key) === false && !clean) setQueue([...queue, drill]);
    const last = index + 1 >= queue.length;
    setIndex(last && !session ? 0 : index + 1);
    setStatus("idle");
    setAttempt(null);
    setHint(false);
    setClean(true);
    setVerdict(null);
  };

  const done = status === "good" || status === "shown";
  const solved = drills.filter((item) => solvedSet.has(drillKey(item))).length;

  return (
    <div className="two-col">
      <div>
        <div className="board-frame">
          <Board
            fen={status === "good" && solution ? solution.after : drill.fen}
            lastMove={status === "good" ? solution : drill.previous}
            recommendationArrow={status === "shown" ? answer : null}
            orientation={orientation}
            interactive={status !== "good"}
            onMove={solve}
            hintSquare={hint && !done ? answer?.from : undefined}
          />
        </div>
        <div className="board-bar">
          <button
            className="btn ghost"
            onClick={() => {
              setHint(true);
              setClean(false);
              settle(false);
            }}
            disabled={done || hint}
          >
            Pista
          </button>
          <button
            className="btn"
            onClick={() => {
              setStatus("shown");
              miss();
            }}
            disabled={done}
          >
            Ver solución
          </button>
          <button className="btn primary" onClick={next}>
            Siguiente
          </button>
        </div>
      </div>

      <aside className="panel drill-panel">
        <div className="drill-head">
          <h2 className="panel-title">{course?.name ?? drill.chapterTitle}</h2>
          <span className="drill-count">
            {index + 1} / {queue.length}
            {!session && ` · ${solved} ${solved === 1 ? "resuelto" : "resueltos"}`}
          </span>
        </div>
        <p className="drill-prompt">
          {orientation === "black" ? "Juegan negras" : "Juegan blancas"}&nbsp;· {drill.label}
          {solvedSet.has(key) && status === "idle" && <span className="badge">Ya resuelto</span>}
        </p>
        <p className="drill-help">
          {drill.previous && (
            <>
              El rival acaba de jugar <strong>{drill.previous.san}</strong>.{" "}
            </>
          )}
          {own
            ? "Aquí te equivocaste en tu partida. Encuentra una jugada mejor."
            : "Encuentra la jugada que enseña el curso y hazla en el tablero."}
        </p>
      </aside>

      <div className={`drill-result${status === "idle" ? " idle" : ""}`}>
        <div className="drill-state" aria-live="polite">
          {status === "good" && (
            <div className="drill-feedback good">
              Correcto: <strong>{own ? solution?.san : drill.answer}</strong>.
              {own && solution && solution.san !== answer?.san && ` También valía ${drill.answer}.`}
            </div>
          )}
          {status === "bad" && attempt && (
            <div className="drill-feedback bad">
              {attempt.san} {own ? "no basta: hay una jugada mejor" : "no es la jugada del curso"}. Vuelve a intentarlo o pide una pista.
            </div>
          )}
          {status === "other" && attempt && (
            <div className="drill-feedback">
              <strong>{attempt.san}</strong> también vale: la enseña {attempt.note}. Aquí se busca otra, y
              no cuenta como fallo.
            </div>
          )}
          {status === "shown" && (
            <div className="drill-feedback">
              La jugada es <strong>{drill.answer}</strong>. Repítela en el tablero para fijarla (sin XP).
            </div>
          )}
          {status === "bad" && verdict && <p className="drill-verdict">{verdict}</p>}
        </div>
        {status === "bad" && !verdict && (
          <button className="btn ghost drill-why" onClick={explain}>
            ¿Es mala mi jugada?
          </button>
        )}

        {done && (
          <div className="drill-context">
            <p className="drill-context-title">
              {drill.chapterTitle}
              {drill.lineName !== MAIN_LINE && ` · ${drill.lineName}`}
            </p>
            <p>{drill.note}</p>
            {!own && <a href={`#/curso/${drill.courseId}/${drill.chapterId}`}>Estudiar el capítulo</a>}
            {own && (
              <button
                type="button"
                className="btn ghost drill-why"
                disabled={!progress.mistakes[key]}
                onClick={() => removeMistake(key)}
              >
                {progress.mistakes[key] ? "Quitar de mi repaso" : "Quitado de tu repaso"}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function verdictText(san: string, loss: number, own: boolean): string {
  if (loss <= 30 && own) return `${san} es casi igual de buena según el motor. Busca otra que la iguale o la supere.`;
  if (loss <= 30) return `${san} es igual de buena según el motor, pero no es la que entrena este curso.`;
  if (loss <= 70) return `${san} es jugable: cede muy poco según el motor.`;
  if (loss <= 150) return `${san} es una imprecisión: cede algo más de medio peón.`;
  if (loss <= 300) return `${san} es un error: cuesta entre un peón y medio y tres.`;
  return `${san} es un error grave: pierde material o la partida.`;
}

function SessionSummary({
  drills,
  results,
  onRestart,
}: {
  drills: Drill[];
  results: Map<string, boolean>;
  onRestart?: () => void;
}) {
  const answered = drills.filter((drill) => results.has(drillKey(drill)));
  const missed = answered.filter((drill) => results.get(drillKey(drill)) === false);
  const right = answered.length - missed.length;
  const percent = answered.length ? Math.round((right / answered.length) * 100) : 0;

  return (
    <section className="session-summary" aria-label="Resumen de la sesión">
      <h2>Sesión terminada</h2>
      <p className="session-score">
        <strong>
          {right} de {answered.length}
        </strong>{" "}
        a la primera ({percent} %)
      </p>
      <p>
        {answered.length === 0
          ? "Has pasado todos los ejercicios sin contestar: seguirán pendientes."
          : missed.length === 0
            ? "Ningún fallo. Estos ejercicios volverán más adelante, cada vez más espaciados."
            : "Lo que has fallado vuelve mañana. Lo acertado tardará más en volver."}
      </p>
      {missed.length > 0 && (
        <ul className="missed-list">
          {missed.map((drill) => (
            <li key={drillKey(drill)}>
              {drill.courseId === MISTAKES_ID ? (
                <>
                  <strong>{drill.answer}</strong> · {drill.label} · {drill.chapterTitle}
                </>
              ) : (
                <a href={`#/curso/${drill.courseId}/${drill.chapterId}`}>
                  <strong>{drill.answer}</strong> · {drill.label} · {getCourse(drill.courseId)?.name}:{" "}
                  {drill.chapterTitle}
                </a>
              )}
            </li>
          ))}
        </ul>
      )}
      <div className="session-actions">
        {onRestart && (
          <button className="btn primary" onClick={onRestart}>
            Otra sesión
          </button>
        )}
        <a className="btn" href="#/progreso">
          Ver mi progreso
        </a>
      </div>
    </section>
  );
}
