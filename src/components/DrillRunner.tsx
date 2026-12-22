import { Chess } from "chess.js";
import { useEffect, useState } from "react";
import { Board } from "./Board";
import type { Drill } from "../data/types";

interface DrillRunnerProps {
  drills: Drill[];
  /** `clean` es falso si hubo fallos o ayudas antes de acertar. */
  onSolved?: (drill: Drill, clean: boolean) => void;
  onFailed?: (drill: Drill) => void;
  solvedKeys?: string[];
}

export const drillKey = (drill: Drill) => `${drill.chapterId}:${drill.fen}`;

const strip = (san: string) => san.replace(/[+#!?]/g, "");

export function DrillRunner({ drills, onSolved, onFailed, solvedKeys = [] }: DrillRunnerProps) {
  const [index, setIndex] = useState(0);
  const [status, setStatus] = useState<"idle" | "good" | "bad" | "shown">("idle");
  const [attempt, setAttempt] = useState<string | null>(null);
  const [hint, setHint] = useState<string | undefined>();
  const [clean, setClean] = useState(true);

  const drill = drills[index];
  // Juega quien tiene el turno: al mezclar cursos conviven ejercicios de los dos bandos.
  const orientation = drill?.fen.split(" ")[1] === "b" ? "black" : "white";
  const key = drill ? drillKey(drill) : "";

  // Un ejercicio ya resuelto empieza de cero: se puede repetir las veces que haga falta.
  useEffect(() => {
    setStatus("idle");
    setAttempt(null);
    setHint(undefined);
    setClean(true);
  }, [key]);

  if (!drill) {
    return <div className="empty">No hay ejercicios disponibles para este capítulo.</div>;
  }

  const solve = (from: string, to: string, promotion?: string) => {
    const chess = new Chess(drill.fen);
    let san: string;
    try {
      san = chess.move({ from, to, promotion: promotion ?? "q" }).san;
    } catch {
      return;
    }
    setAttempt(san);
    if (strip(san) === strip(drill.answer)) {
      setStatus("good");
      // Repetir la solución sirve para practicar, pero no puntúa.
      if (status !== "shown") onSolved?.(drill, clean);
    } else if (status !== "shown") {
      setStatus("bad");
      setClean(false);
      onFailed?.(drill);
    }
  };

  const next = () => {
    setIndex((current) => (current + 1) % drills.length);
    setStatus("idle");
  };

  const solvedSet = new Set(solvedKeys);
  const solved = drills.filter((item) => solvedSet.has(drillKey(item))).length;
  const answer = findAnswer(drill);

  return (
    <div className="two-col">
      <div>
        <div className="board-frame">
          <Board
            fen={status === "good" && answer ? answer.after : drill.fen}
            lastMove={status === "good" ? answer : null}
            recommendationArrow={status === "shown" ? answer : null}
            orientation={orientation}
            interactive={status !== "good"}
            onMove={(from, to, promotion) => solve(from, to, promotion)}
            hintSquare={hint}
          />
        </div>
        <div className="board-bar">
          <span className="badge">
            {index + 1} / {drills.length}
          </span>
          <span className="badge">{solved} resueltos</span>
          <span className="spacer" />
          <button className="btn ghost" onClick={() => {
              setHint(answer?.from);
              setClean(false);
            }}
            disabled={status === "good" || status === "shown"}
          >
            Pista
          </button>
          <button
            className="btn"
            onClick={() => {
              setStatus("shown");
              setHint(undefined);
              setClean(false);
              onFailed?.(drill);
            }}
            disabled={status === "good" || status === "shown"}
          >
            Ver solución
          </button>
          <button className="btn primary" onClick={next}>
            Siguiente
          </button>
        </div>
      </div>

      <aside className="panel drill-panel">
        <h4>{`Ejercicio · ${drill.chapterTitle}`}</h4>
        <p className="drill-prompt">
          {orientation === "black" ? "Juegan negras" : "Juegan blancas"} · {drill.label}
          {solvedSet.has(key) && status === "idle" && <span className="badge">Ya resuelto</span>}
        </p>
        <p className="drill-help">
          Encuentra la jugada del repertorio. Mueve la pieza en el tablero; el ejercicio se corrige al
          instante.
        </p>

        <div className="drill-state" aria-live="polite">
          {status === "good" && (
            <div className="drill-feedback good">
              Correcto: <strong>{drill.answer}</strong>. Esta jugada es la que sostiene el plan del curso.
            </div>
          )}
          {status === "bad" && (
            <div className="drill-feedback bad">
              Has jugado {attempt}. No es la jugada del repertorio: vuelve a intentarlo o pide una pista.
            </div>
          )}
          {status === "shown" && (
            <div className="drill-feedback">
              La jugada correcta es <strong>{drill.answer}</strong>. Repítela en el tablero para fijarla (sin XP).
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}

function findAnswer(drill: Drill) {
  const chess = new Chess(drill.fen);
  return chess.moves({ verbose: true }).find((move) => strip(move.san) === strip(drill.answer)) ?? null;
}
