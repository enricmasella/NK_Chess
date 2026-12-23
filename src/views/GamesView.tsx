import { useMemo, useRef, useState } from "react";
import { Board } from "../components/Board";
import { COURSES, getCourse } from "../data";
import type { Side } from "../data/types";
import { positionKey } from "../lib/chess";
import { analyzeMove } from "../lib/chessEngine";
import { formatScore } from "../lib/analysis";
import { drillKey, drillsOf } from "../lib/drills";
import {
  fetchGames,
  GameFetchError,
  loadGames,
  MAX_FILE_BYTES,
  MAX_GAMES,
  parsePgn,
  playersOf,
  saveGames,
  sideOf,
  type GameSite,
  type ImportedGame,
  type SavedGames,
} from "../lib/games";
import { useProgress } from "../lib/progress";
import {
  buildRepertoire,
  fullRepertoire,
  reviewGame,
  type GameReview,
  type TaughtMove,
} from "../lib/repertoire";

interface Reviewed {
  game: ImportedGame;
  side: Side;
  review: GameReview;
}

interface Exit {
  id: string;
  side: Side;
  review: GameReview;
  games: Reviewed[];
  /** Cuántas veces se jugó cada jugada distinta de la del curso. */
  played: Array<[string, number]>;
}

const SITES: Array<{ id: GameSite; label: string }> = [
  { id: "lichess", label: "Lichess" },
  { id: "chesscom", label: "Chess.com" },
];

const moveNumber = (fen: string) => {
  const parts = fen.split(" ");
  return `${parts[5]}${parts[1] === "b" ? "..." : "."}`;
};

const lineLink = (move: TaughtMove) =>
  `#/curso/${move.courseId}/${move.chapterId}/${move.line}/${move.ply}`;

/** Agrupa las partidas que se salen del curso en la misma posición, de la más repetida a la menos. */
function groupExits(reviewed: Reviewed[]): Exit[] {
  const groups = new Map<string, Reviewed[]>();
  for (const item of reviewed) {
    if (item.review.outcome !== "you") continue;
    const id = `${item.side}|${positionKey(item.review.fen)}`;
    groups.set(id, [...(groups.get(id) ?? []), item]);
  }
  return [...groups]
    .map(([id, games]) => {
      const count = new Map<string, number>();
      for (const { review } of games) {
        if (review.played) count.set(review.played, (count.get(review.played) ?? 0) + 1);
      }
      const first = games[0] as Reviewed;
      return {
        id,
        side: first.side,
        review: first.review,
        games,
        played: [...count].sort(([, a], [, b]) => b - a),
      };
    })
    .sort((a, b) => b.games.length - a.games.length || b.review.bookPlies - a.review.bookPlies);
}

export function GamesView() {
  const [saved, setSaved] = useState<SavedGames | null>(loadGames);
  const [notice, setNotice] = useState<string | null>(null);

  const accept = (text: string, wanted?: string): boolean => {
    const { games, skipped, left } = parsePgn(text);
    if (games.length === 0) {
      setNotice("No he encontrado ninguna partida de ajedrez normal en ese texto. Tiene que estar en formato PGN.");
      return false;
    }
    const players = playersOf(games);
    const player =
      players.find((name) => name.toLowerCase() === wanted?.trim().toLowerCase()) ?? players[0] ?? "";
    const next = { player, games };
    setSaved(next);
    saveGames(next);
    setNotice(
      [
        skipped > 0 &&
          (skipped === 1
            ? "Una partida no se ha podido leer o es de otra modalidad."
            : `${skipped} partidas no se han podido leer o son de otra modalidad.`),
        left > 0 && `Solo se guardan las ${MAX_GAMES} primeras.`,
      ]
        .filter(Boolean)
        .join(" ") || null,
    );
    return true;
  };

  return (
    <div className="wrap page games-page">
      <p className="eyebrow">Tus partidas</p>
      <h1 className="page-title">Dónde te sales de la apertura</h1>
      <p className="train-help">
        Trae tus partidas y las comparo con las líneas de los cursos. Se guardan solo en este navegador.
      </p>
      {notice && (
        <p className="games-notice" role="status">
          {notice}
        </p>
      )}
      {saved ? (
        <GamesReport
          saved={saved}
          onPlayer={(player) => {
            const next = { ...saved, player };
            setSaved(next);
            saveGames(next);
          }}
          onClear={() => {
            setSaved(null);
            setNotice(null);
            saveGames(null);
          }}
        />
      ) : (
        <ImportForm onText={accept} onError={setNotice} />
      )}
    </div>
  );
}

function ImportForm({
  onText,
  onError,
}: {
  onText: (text: string, player?: string) => boolean;
  onError: (message: string | null) => void;
}) {
  const [site, setSite] = useState<GameSite>("lichess");
  const [user, setUser] = useState("");
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const load = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!user.trim() || loading) return;
    setLoading(true);
    onError(null);
    try {
      const pgn = await fetchGames(site, user);
      if (pgn.trim()) onText(pgn, user);
      else onError("Ese usuario no tiene partidas públicas recientes.");
    } catch (error) {
      onError(
        error instanceof GameFetchError ? error.message : "No he entendido la respuesta de la web.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="import-grid">
      <form className="panel" onSubmit={load}>
        <h2>Por nombre de usuario</h2>
        <p>Descarga tus últimas 50 partidas públicas. No hace falta contraseña.</p>
        <div className="chips" role="group" aria-label="Web de origen">
          {SITES.map((item) => (
            <button
              key={item.id}
              type="button"
              className="chip"
              aria-pressed={site === item.id}
              onClick={() => setSite(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <label className="field">
          <span>Tu usuario</span>
          <input
            value={user}
            onChange={(event) => setUser(event.target.value)}
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
          />
        </label>
        <button className="btn primary" disabled={!user.trim() || loading}>
          {loading ? "Descargando..." : "Traer partidas"}
        </button>
      </form>

      <form
        className="panel"
        onSubmit={(event) => {
          event.preventDefault();
          onText(text);
        }}
      >
        <h2>Pegar o subir un PGN</h2>
        <p>Sirve cualquier programa de ajedrez. Puede llevar muchas partidas.</p>
        <label className="field">
          <span>Texto de las partidas</span>
          <textarea
            rows={5}
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder={'[White "Tú"]\n[Black "Rival"]\n\n1. e4 e5 2. Nf3 Nc6'}
            spellCheck={false}
          />
        </label>
        <div className="session-actions">
          <button className="btn primary" disabled={!text.trim()}>
            Comparar
          </button>
          <button type="button" className="btn" onClick={() => fileRef.current?.click()}>
            Subir archivo
          </button>
          <input
            ref={fileRef}
            type="file"
            accept=".pgn,.txt"
            hidden
            aria-label="Archivo PGN"
            onChange={async (event) => {
              const file = event.target.files?.[0];
              event.target.value = "";
              if (!file) return;
              if (file.size > MAX_FILE_BYTES) {
                onError("Ese archivo pasa de 5 MB. Divide el PGN o sube solo tus últimas partidas.");
                return;
              }
              onText(await file.text());
            }}
          />
        </div>
      </form>
    </div>
  );
}

function GamesReport({
  saved,
  onPlayer,
  onClear,
}: {
  saved: SavedGames;
  onPlayer: (player: string) => void;
  onClear: () => void;
}) {
  const { progress } = useProgress();
  const [scope, setScope] = useState<"all" | "started">("all");
  const [open, setOpen] = useState<string | null>(null);
  const started = useMemo(
    () => COURSES.filter((course) => course.chapters.some((chapter) => progress.chapters[chapter.id])),
    [progress],
  );

  const reviewed = useMemo(() => {
    const pick = (side: Side) =>
      scope === "all" ? fullRepertoire(side) : buildRepertoire(started, side);
    const repertoire = { white: pick("white"), black: pick("black") };
    return saved.games.flatMap((game): Reviewed[] => {
      const side = sideOf(game, saved.player);
      return side ? [{ game, side, review: reviewGame(game, side, repertoire[side]) }] : [];
    });
  }, [saved, scope, started]);

  const exits = useMemo(() => groupExits(reviewed), [reviewed]);
  const total = (outcome: GameReview["outcome"]) =>
    reviewed.filter(({ review }) => review.outcome === outcome).length;
  const average = reviewed.length
    ? reviewed.reduce((sum, { review }) => sum + review.bookPlies, 0) / reviewed.length / 2
    : 0;
  const selected = exits.find((exit) => exit.id === open) ?? exits[0];
  const players = playersOf(saved.games).slice(0, 12);

  return (
    <>
      <div className="toolbar">
        <label className="course-picker">
          <span>Tú eres</span>
          <select value={saved.player} onChange={(event) => onPlayer(event.target.value)}>
            {players.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
        <div className="chips" role="group" aria-label="Con qué cursos comparar">
          <button className="chip" aria-pressed={scope === "all"} onClick={() => setScope("all")}>
            Todos los cursos
          </button>
          <button
            className="chip"
            aria-pressed={scope === "started"}
            onClick={() => setScope("started")}
            disabled={started.length === 0}
          >
            Solo los que he empezado
          </button>
        </div>
        <button className="btn ghost spacer" onClick={onClear}>
          Traer otras partidas
        </button>
      </div>

      <div className="stat-grid">
        <Stat value={reviewed.length} label="Partidas" />
        <Stat value={total("you")} label="Te sales tú" />
        <Stat value={total("rival")} label="Se sale el rival" />
        <Stat value={average.toFixed(1).replace(".", ",")} label="Jugadas en el curso, de media" />
      </div>

      {selected ? (
        <div className="exits">
          <div>
            <div className="section-title">
              <h2>Tus salidas más repetidas</h2>
              <span>
                {exits.length} {exits.length === 1 ? "posición" : "posiciones"}
              </span>
            </div>
            <ul className="exit-list">
              {exits.slice(0, 12).map((exit) => (
                <li key={exit.id}>
                  <button aria-pressed={exit === selected} onClick={() => setOpen(exit.id)}>
                    <span className="exit-count">{exit.games.length}×</span>
                    <span>
                      <strong>
                        {moveNumber(exit.review.fen)}
                        {exit.played[0]?.[0]}
                      </strong>{" "}
                      en lugar de {exit.review.expected.slice(0, 2).map((move) => move.san).join(" o ")}
                      <small>
                        {exit.side === "white" ? "Con blancas" : "Con negras"} ·{" "}
                        {getCourse(exit.review.expected[0]?.courseId ?? "")?.name}
                      </small>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <ExitDetail key={selected.id} exit={selected} />
        </div>
      ) : (
        <div className="empty">
          {reviewed.length === 0
            ? "Ninguna partida es de ese jugador."
            : "En ninguna de estas partidas te sales tú antes que el rival."}
        </div>
      )}

      <GameTable reviewed={reviewed} />
    </>
  );
}

function Stat({ value, label }: { value: number | string; label: string }) {
  return (
    <div className="stat-card">
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

function ExitDetail({ exit }: { exit: Exit }) {
  const { markFailed } = useProgress();
  const [verdict, setVerdict] = useState<string | null>(null);
  const [queued, setQueued] = useState(false);
  const { fen, expected } = exit.review;
  const played = exit.played[0]?.[0];

  // Ejercicio del curso en esta misma posición, para mandarlo al repaso de hoy.
  const drill = useMemo(() => {
    for (const move of expected) {
      const course = getCourse(move.courseId);
      const chapter = course?.chapters.find((item) => item.id === move.chapterId);
      if (!course || !chapter) continue;
      const found = drillsOf(course, chapter).find((item) => positionKey(item.fen) === positionKey(fen));
      if (found) return found;
    }
    return null;
  }, [expected, fen]);

  const analyse = () => {
    if (!played) return;
    setVerdict("Analizando con Stockfish...");
    analyzeMove(fen, played)
      .then((result) => setVerdict(`${result.explanation} Evaluación tras ${played}: ${formatScore(result.evalAfter)}.`))
      .catch(() => setVerdict("El motor no está disponible en este navegador."));
  };

  return (
    <div className="exit-detail">
      <div className="board-frame">
        <Board fen={fen} orientation={exit.side} />
      </div>
      <div className="panel">
        <h3>
          Jugada {moveNumber(fen).replace(/\.$/, "")}: jugaste{" "}
          {exit.played.map(([san, times]) => (times > 1 ? `${san} (${times} veces)` : san)).join(", ")}
        </h3>
        <p>En esta posición los cursos enseñan:</p>
        <ul className="taught-list">
          {expected.slice(0, 4).map((move) => (
            <li key={move.san}>
              <a href={lineLink(move)}>
                <strong>{move.san}</strong> · {getCourse(move.courseId)?.name}: {move.chapterTitle}
              </a>
            </li>
          ))}
        </ul>
        {verdict && <p className="drill-verdict" aria-live="polite">{verdict}</p>}
        <div className="session-actions">
          {drill && (
            <button
              className="btn primary"
              disabled={queued}
              onClick={() => {
                markFailed(drill.chapterId, drillKey(drill));
                setQueued(true);
              }}
            >
              {queued ? "Añadida al repaso de hoy" : "Añadir al repaso"}
            </button>
          )}
          {!verdict && (
            <button className="btn" onClick={analyse}>
              ¿Era mala {played}?
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

const OUTCOME: Record<GameReview["outcome"], string> = {
  you: "Te sales tú",
  rival: "Se sale el rival",
  followed: "Sigues el curso hasta el final",
  unknown: "Fuera de los cursos",
};

function GameTable({ reviewed }: { reviewed: Reviewed[] }) {
  const [all, setAll] = useState(false);
  const shown = all ? reviewed : reviewed.slice(0, 10);
  if (reviewed.length === 0) return null;
  return (
    <>
      <div className="section-title">
        <h2>Partida a partida</h2>
        <span>{reviewed.length} en total</span>
      </div>
      <ul className="game-list">
        {shown.map(({ game, side, review }, index) => {
          const rival = side === "white" ? game.black : game.white;
          const move = review.expected[0];
          return (
            <li key={index}>
              <span className="game-rival">
                {side === "white" ? "Blancas" : "Negras"} contra{" "}
                {game.url ? (
                  <a href={game.url} target="_blank" rel="noreferrer">
                    {rival || "rival"}
                  </a>
                ) : (
                  rival || "rival"
                )}
                <small>
                  {game.date.replaceAll(".", "-")} {game.result}
                </small>
              </span>
              <span>
                {OUTCOME[review.outcome]}
                {(review.outcome === "you" || review.outcome === "rival") && (
                  <>
                    {" "}
                    con{" "}
                    <strong>
                      {moveNumber(review.fen)}
                      {review.played}
                    </strong>
                  </>
                )}
              </span>
              <span>{move && <a href={lineLink(move)}>{getCourse(move.courseId)?.name}</a>}</span>
            </li>
          );
        })}
      </ul>
      {!all && reviewed.length > shown.length && (
        <button className="btn" onClick={() => setAll(true)}>
          Ver las {reviewed.length}
        </button>
      )}
    </>
  );
}
