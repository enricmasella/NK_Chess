import { Chess } from "chess.js";
import { useEffect, useMemo, useState } from "react";
import type { Course, Drill } from "../data/types";
import { MAIN_LINE, parseLine, positionKey, trainedSide } from "../lib/chess";
import { drillsOf, sameMove } from "../lib/drills";
import { Board } from "./Board";

interface LineRunnerProps {
  course: Course;
  onSolved: (drill: Drill, clean: boolean) => void;
  onFailed: (drill: Drill) => void;
}

/** Pausa antes de que responda el rival. */
const REPLY_MS = 550;

/** Líneas del curso que se pueden jugar enteras: las mismas que generan ejercicios. */
function playableLines(course: Course) {
  return course.chapters.flatMap((chapter) => {
    const drills = drillsOf(course, chapter);
    const names = new Set(drills.map((drill) => drill.lineName));
    const byPosition = new Map(drills.map((drill) => [positionKey(drill.fen), drill]));
    return [
      { name: MAIN_LINE, line: chapter.line, note: chapter.idea },
      ...(chapter.alternatives ?? []),
    ]
      .filter((item) => names.has(item.name))
      .map((item) => ({ chapter, name: item.name, note: item.note, line: item.line, byPosition }));
  });
}

export function LineRunner({ course, onSolved, onFailed }: LineRunnerProps) {
  const lines = useMemo(() => playableLines(course), [course]);
  const [index, setIndex] = useState(0);
  const [round, setRound] = useState(0);
  const current = lines[index];
  if (!current) return <div className="empty">Este curso no tiene líneas para jugar enteras.</div>;

  return (
    <LineGame
      key={`${index}-${round}`}
      course={course}
      line={current}
      position={`${index + 1} / ${lines.length}`}
      onSolved={onSolved}
      onFailed={onFailed}
      onRepeat={() => setRound(round + 1)}
      onNext={() => setIndex((index + 1) % lines.length)}
    />
  );
}

interface LineGameProps extends LineRunnerProps {
  line: ReturnType<typeof playableLines>[number];
  position: string;
  onRepeat: () => void;
  onNext: () => void;
}

function LineGame({ course, line, position, onSolved, onFailed, onRepeat, onNext }: LineGameProps) {
  const { chapter } = line;
  const side = trainedSide(course, chapter);
  const steps = useMemo(() => parseLine(chapter.fen, line.line), [chapter, line]);
  const lastOwn = steps.reduce((last, step, i) => (step.color === side ? i : last), -1);
  const start = chapter.fen ?? new Chess().fen();

  const [ply, setPly] = useState(0);
  const [misses, setMisses] = useState(0);
  const [wrong, setWrong] = useState<{ san: string; tries: number } | null>(null);

  const step = steps[ply];
  const fen = steps[ply - 1]?.fen ?? start;
  const finished = ply > lastOwn;
  const mine = !finished && step?.color === side;

  useEffect(() => {
    if (finished || mine) return;
    const timer = setTimeout(() => setPly((now) => now + 1), REPLY_MS);
    return () => clearTimeout(timer);
  }, [finished, mine, ply]);

  const drill = line.byPosition.get(positionKey(fen));

  const play = (from: string, to: string, promotion?: string) => {
    if (!mine || !step) return;
    let san: string;
    try {
      san = new Chess(fen).move({ from, to, promotion: promotion ?? "q" }).san;
    } catch {
      return;
    }
    if (sameMove(san, step.san)) {
      if (drill) onSolved(drill, wrong === null);
      setWrong(null);
      setPly(ply + 1);
      return;
    }
    if (wrong === null) {
      setMisses(misses + 1);
      if (drill) onFailed(drill);
    }
    setWrong({ san, tries: (wrong?.tries ?? 0) + 1 });
  };

  const own = steps.filter((item, i) => item.color === side && i <= lastOwn).length;
  const played = steps.slice(0, ply).map((item, i) => {
    const number = (steps[i - 1]?.fen ?? start).split(" ")[5];
    if (item.color === "white") return `${number}.${item.san}`;
    return i === 0 ? `${number}...${item.san}` : item.san;
  });

  return (
    <div className="two-col">
      <div>
        <div className="board-frame">
          <Board
            fen={fen}
            lastMove={steps[ply - 1] ?? null}
            orientation={side}
            interactive={mine}
            onMove={play}
            // Al segundo fallo se enseña la jugada para poder seguir.
            recommendationArrow={mine && wrong && wrong.tries >= 2 ? (step ?? null) : null}
          />
        </div>
        <div className="board-bar">
          <button className="btn" onClick={onRepeat}>
            Repetir
          </button>
          <button className="btn primary" onClick={onNext}>
            Siguiente línea
          </button>
        </div>
      </div>

      <aside className="panel drill-panel">
        <div className="drill-head">
          <h2 className="panel-title">{course.name}</h2>
          <span className="drill-count">Línea {position}</span>
        </div>
        <p className="drill-prompt">{chapter.title}</p>
        <p className="drill-help">
          {line.name === MAIN_LINE ? "Línea principal" : line.name}. Juega tus jugadas; el rival contesta
          solo.
        </p>
      </aside>

      <div className={`drill-result${wrong || played.length > 0 ? "" : " idle"}`}>
        <div className="drill-state" aria-live="polite">
          {wrong && !finished && (
            <div className="drill-feedback bad">
              {wrong.san} no es la jugada de esta línea.{" "}
              {wrong.tries >= 2 ? "Sigue la flecha para continuar." : "Prueba otra vez."}
            </div>
          )}
          {finished && (
            <div className={`drill-feedback ${misses === 0 ? "good" : ""}`}>
              {misses === 0
                ? `Línea completa sin fallos: ${own} jugadas.`
                : `Línea completa: ${own - misses} de ${own} jugadas a la primera.`}
            </div>
          )}
        </div>
        <p className="line-moves">{played.join(" ")}</p>
        {finished && (
          <div className="drill-context">
            <p>{line.note}</p>
            <a href={`#/curso/${course.id}/${chapter.id}`}>Estudiar el capítulo</a>
          </div>
        )}
      </div>
    </div>
  );
}
