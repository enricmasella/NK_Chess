import { useEffect, useMemo, useRef, useState } from "react";
import { Board } from "../components/Board";
import { StepByStep } from "../components/StepByStep";
import type { Side } from "../data/types";
import { CLASSIFICATION_LABEL, formatScore, type MoveClassification } from "../lib/analysis";
import {
  analyzeMove,
  BOTS,
  ENGINE_NAME,
  getBotMove,
  loadEngine,
  type BotProfile,
  type LiveCorrectionResult,
} from "../lib/chessEngine";
import { explainMove, type MoveExplanation } from "../lib/explain";
import {
  formatClock,
  gameFromHistory,
  gameResult,
  positionAt,
  toPgn,
  undoLength,
  type GameResult,
} from "../lib/game";
import {
  clocksAt,
  createRoom,
  expire,
  join,
  loadSeat,
  offerDraw,
  play,
  readRoom,
  resign,
  saveRoom,
  saveSeat,
  watchRoom,
  type Color,
  type Room,
} from "../lib/multiplayer";
import { findMistakes, type FoundMistake } from "../lib/gameReview";
import { useProgress } from "../lib/progress";
import { dayKey } from "../lib/schedule";
import { loadGame, saveGame, type SavedGame } from "../lib/savedGame";

type PlayMode = "bots" | "coach" | "tabs";
type Phase = "idle" | "playing" | "paused" | "over";
type EngineStatus = "loading" | "ready" | "error";

const MODE_LABEL: Record<PlayMode, string> = {
  bots: "OPONENTES STOCKFISH",
  coach: "ENTRENADOR EN VIVO",
  tabs: "DOS PESTAÑAS",
};
const COACH_BOT = BOTS[4]!;
const SIDE_LABEL: Record<Side, string> = { white: "BLANCAS", black: "NEGRAS" };
const colorOf = (side: Side): Color => (side === "white" ? "w" : "b");
const sideOf = (color: Color): Side => (color === "w" ? "white" : "black");

/** Jugadas que merecen explicar la alternativa en lugar de la jugada hecha. */
const BAD: MoveClassification[] = ["INACCURACY", "MISTAKE", "BLUNDER"];

type GameReviewState =
  | { status: "working"; done: number; total: number }
  | { status: "done"; mistakes: FoundMistake[] }
  | { status: "error" };

export function PlayView() {
  // Lo que quedó a medias al recargar o cambiar de pantalla: una sala o una partida contra el motor.
  const [seat] = useState(loadSeat);
  const [saved] = useState(() => (seat ? null : loadGame()));
  const [mode, setMode] = useState<PlayMode>(seat ? "tabs" : (saved?.mode ?? "bots"));
  const [selectedBot, setSelectedBot] = useState<BotProfile>(
    () => BOTS.find((bot) => bot.id === saved?.botId) ?? BOTS[0]!,
  );
  const [userSide, setUserSide] = useState<Side>(seat ? sideOf(seat.side) : (saved?.side ?? "white"));
  const [minutes, setMinutes] = useState(saved?.minutes ?? 10);

  // Partida contra el motor
  const [phase, setPhase] = useState<Phase>(saved ? "paused" : "idle");
  const [history, setHistory] = useState<string[]>(saved?.history ?? []);
  const [lastMove, setLastMove] = useState<{ from: string; to: string } | null>(() =>
    saved ? positionAt(saved.history, saved.history.length).lastMove : null,
  );
  const [clocks, setClocks] = useState<Record<Color, number>>(saved?.clocks ?? { w: 600, b: 600 });
  const [resumed, setResumed] = useState(saved !== null);
  const [outcome, setOutcome] = useState<GameResult | null>(null);
  /** Jugada que se está repasando. `null` sigue la partida. */
  const [reviewPly, setReviewPly] = useState<number | null>(null);
  const [pgnState, setPgnState] = useState<"idle" | "copied" | "error">("idle");

  // Motor y entrenador
  const [engineStatus, setEngineStatus] = useState<EngineStatus>("loading");
  const [coachEnabled, setCoachEnabled] = useState(true);
  const [showArrow, setShowArrow] = useState(true);
  const [analysing, setAnalysing] = useState(false);
  const [correction, setCorrection] = useState<LiveCorrectionResult | null>(null);
  const [explanation, setExplanation] = useState<MoveExplanation | null>(null);
  /** Análisis hechos durante la partida, por número de jugada. */
  const analysed = useRef(new Map<number, LiveCorrectionResult>());
  const [review, setReview] = useState<GameReviewState | null>(null);
  const { addMistakes } = useProgress();

  // Sala entre pestañas
  const [room, setRoom] = useState<Room | null>(seat?.room ?? null);
  const [roomInput, setRoomInput] = useState("");
  const [roomError, setRoomError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [now, setNow] = useState(() => Date.now());

  // Cambia con cada partida: descarta respuestas del motor que lleguen tarde.
  const gameId = useRef(0);
  const boardRef = useRef<HTMLDivElement>(null);
  const historyRef = useRef<HTMLDivElement>(null);

  const isTabs = mode === "tabs";
  const activeHistory = isTabs ? (room?.history ?? []) : history;
  const chess = useMemo(() => gameFromHistory(activeHistory), [activeHistory]);
  const me = colorOf(userSide);
  const opponent: Color = me === "w" ? "b" : "w";
  const result: GameResult | null = isTabs
    ? room?.status === "finished"
      ? { winner: room.winner, reason: room.reason ?? "Partida terminada" }
      : null
    : outcome;
  const reviewing = reviewPly !== null && reviewPly < activeHistory.length;
  const shown = useMemo(
    () => (reviewing ? positionAt(activeHistory, reviewPly) : null),
    [reviewing, activeHistory, reviewPly],
  );
  const shownClocks = isTabs
    ? room
      ? clocksAt(room, now)
      : { w: minutes * 60, b: minutes * 60 }
    : phase === "idle"
      ? { w: minutes * 60, b: minutes * 60 }
      : clocks;
  const inProgress = isTabs ? room !== null && room.status !== "finished" : phase === "playing" || phase === "paused";
  const myTurn = chess.turn() === me && (isTabs ? room?.status === "active" : phase === "playing");
  const opponentBot = mode === "coach" ? COACH_BOT : selectedBot;
  const engineReady = engineStatus === "ready";

  const startEngine = () => {
    setEngineStatus("loading");
    loadEngine().then(
      () => setEngineStatus("ready"),
      () => setEngineStatus("error"),
    );
  };
  useEffect(startEngine, []);

  // La partida contra el motor se guarda en cada jugada y al irse, con el reloj de ese momento.
  const snapshot = useRef<SavedGame | null>(null);
  snapshot.current =
    mode !== "tabs" && (phase === "playing" || phase === "paused")
      ? { mode, botId: selectedBot.id, side: userSide, minutes, history, clocks }
      : null;
  useEffect(() => saveGame(snapshot.current), [history, phase]);
  useEffect(() => {
    const save = () => saveGame(snapshot.current);
    window.addEventListener("pagehide", save);
    return () => {
      window.removeEventListener("pagehide", save);
      save();
    };
  }, []);

  const seatRoom = room && room.status !== "finished" ? room.roomId : null;
  useEffect(() => saveSeat(seatRoom ? { roomId: seatRoom, side: me } : null), [seatRoom, me]);

  // Al salir de la vista, ninguna respuesta pendiente debe tocar el estado.
  useEffect(() => () => void gameId.current++, []);

  const engineFailed = () => {
    setEngineStatus("error");
    setPhase((current) => (current === "playing" ? "paused" : current));
  };

  // Reloj de la partida contra el motor.
  const turn = chess.turn();
  useEffect(() => {
    if (isTabs || phase !== "playing") return;
    let last = Date.now();
    const timer = setInterval(() => {
      const elapsed = (Date.now() - last) / 1000;
      last = Date.now();
      setClocks((current) => ({ ...current, [turn]: Math.max(0, current[turn] - elapsed) }));
    }, 250);
    return () => clearInterval(timer);
  }, [isTabs, phase, turn]);

  const flagged = !isTabs && phase === "playing" && clocks[turn] <= 0;
  useEffect(() => {
    if (!flagged) return;
    setOutcome({
      winner: turn === "w" ? "b" : "w",
      reason: `Tiempo agotado: ganan las ${turn === "w" ? "negras" : "blancas"}`,
    });
    setPhase("over");
  }, [flagged, turn]);

  const commitMove = (move: { san: string; from: string; to: string }) => {
    const nextHistory = [...history, move.san];
    setHistory(nextHistory);
    setLastMove({ from: move.from, to: move.to });
    const ending = gameResult(gameFromHistory(nextHistory));
    if (ending) {
      setOutcome(ending);
      setPhase("over");
    }
  };

  // Turno del bot.
  useEffect(() => {
    if (isTabs || phase !== "playing" || chess.turn() === me) return;
    let cancelled = false;
    getBotMove(chess.fen(), opponentBot).then(
      (move) => {
        if (!cancelled && move) commitMove(move);
      },
      () => {
        if (!cancelled) engineFailed();
      },
    );
    return () => {
      cancelled = true;
    };
    // commitMove solo depende de `history`, que ya cambia junto a `chess`.
  }, [isTabs, phase, chess, me, opponentBot]);

  // Sala: avisos de la otra pestaña y caída de bandera.
  const roomId = room?.roomId;
  useEffect(() => (roomId ? watchRoom(roomId, setRoom) : undefined), [roomId]);
  useEffect(() => {
    if (!room || room.status !== "active") return;
    const timer = setInterval(() => {
      const instant = Date.now();
      setNow(instant);
      const checked = expire(room, instant);
      if (checked !== room) updateRoom(checked);
    }, 250);
    return () => clearInterval(timer);
  }, [room]);

  const updateRoom = (next: Room) => {
    saveRoom(next);
    setNow(Date.now());
    setRoom(next);
  };

  const resetGame = () => {
    gameId.current++;
    setHistory([]);
    setLastMove(null);
    setOutcome(null);
    setReviewPly(null);
    setCorrection(null);
    setExplanation(null);
    setAnalysing(false);
    analysed.current = new Map();
    setReview(null);
    setResumed(false);
    setPhase("idle");
  };

  const leaveRoom = () => {
    if (room?.status === "active") saveRoom(resign(room, me, Date.now()));
    setRoom(null);
    setRoomError(null);
    setReviewPly(null);
  };

  // Repasar jugadas: al llegar a la última se vuelve a la partida.
  const goToPly = (ply: number) => {
    const target = Math.max(0, ply);
    setReviewPly(target >= activeHistory.length ? null : target);
  };
  const currentPly = reviewing ? reviewPly : activeHistory.length;

  useEffect(() => {
    if (activeHistory.length === 0) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLInputElement) return;
      if (event.key === "ArrowLeft") goToPly(currentPly - 1);
      else if (event.key === "ArrowRight") goToPly(currentPly + 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeHistory, currentPly]);

  // La lista acompaña a la partida mientras no se repasa.
  useEffect(() => {
    const list = historyRef.current;
    if (list && !reviewing) list.scrollTop = list.scrollHeight;
  }, [activeHistory, reviewing]);

  useEffect(() => setPgnState("idle"), [activeHistory]);

  const undoTo = undoLength(history, me);
  const canUndo =
    !isTabs && undoTo !== null && (phase === "playing" || (phase === "over" && clocks.w > 0 && clocks.b > 0));
  const undo = () => {
    if (!canUndo || undoTo === null) return;
    gameId.current++;
    // Lo que se deshace deja de contar como error.
    for (const ply of analysed.current.keys()) if (ply >= undoTo) analysed.current.delete(ply);
    setHistory(history.slice(0, undoTo));
    setLastMove(positionAt(history, undoTo).lastMove);
    setOutcome(null);
    setReviewPly(null);
    setCorrection(null);
    setExplanation(null);
    setAnalysing(false);
    setReview(null);
    setPhase("playing");
  };

  // Al acabar contra el motor, los errores graves pasan al repaso. Sigue aunque se cambie de pantalla.
  const finished = !isTabs && phase === "over";
  useEffect(() => {
    if (!finished) return;
    const game = gameId.current;
    const show = (next: GameReviewState) => {
      if (game === gameId.current) setReview(next);
    };
    const about = { rival: opponentBot.name.replace(/^\d+ — /, ""), date: dayKey() };
    findMistakes(history, me, analysed.current, about, (done, total) => show({ status: "working", done, total })).then(
      (mistakes) => {
        addMistakes(mistakes.map(({ ply: _ply, ...mistake }) => mistake));
        show({ status: "done", mistakes });
      },
      () => show({ status: "error" }),
    );
    // Solo al terminar: la partida ya no cambia.
  }, [finished]);

  /** Abandonar cuenta como derrota: así también se aprende de la partida. */
  const giveUp = () => {
    if (!mayLeave()) return;
    if (undoTo === null) {
      resetGame();
      return;
    }
    setOutcome({ winner: opponent, reason: `Abandono: ganan las ${opponent === "w" ? "blancas" : "negras"}` });
    setPhase("over");
  };

  const copyPgn = async () => {
    const rival = isTabs ? "Otra pestaña" : `Stockfish ${opponentBot.elo}`;
    const players =
      userSide === "white" ? { white: "Tú", black: rival } : { white: rival, black: "Tú" };
    try {
      await navigator.clipboard.writeText(toPgn(activeHistory, players, result, new Date()));
      setPgnState("copied");
    } catch {
      setPgnState("error");
    }
  };

  /** Pide confirmación solo si hay algo que perder. */
  const mayLeave = () =>
    !inProgress ||
    (isTabs && room?.status === "waiting") ||
    activeHistory.length === 0 ||
    window.confirm("Hay una partida en curso. ¿Quieres abandonarla?");

  const changeMode = (next: PlayMode) => {
    if (next === mode || !mayLeave()) return;
    leaveRoom();
    resetGame();
    setMode(next);
  };

  const scrollToBoard = () => {
    if (window.matchMedia("(max-width: 860px)").matches) {
      boardRef.current?.scrollIntoView({ block: "start" });
    }
  };

  const startGame = () => {
    resetGame();
    setClocks({ w: minutes * 60, b: minutes * 60 });
    setPhase("playing");
    scrollToBoard();
  };

  const openRoom = () => {
    try {
      setRoom(createRoom(me, minutes));
      setRoomError(null);
    } catch {
      setRoomError("El navegador no permite guardar la sala. Revisa si estás en modo privado.");
    }
  };

  const joinRoom = () => {
    const found = readRoom(roomInput.trim());
    const joined = found && join(found, Date.now());
    if (!joined) {
      setRoomError(
        found
          ? "Esa sala ya está completa o ha terminado."
          : "No hay ninguna sala con ese código en este navegador.",
      );
      return;
    }
    setUserSide(sideOf(joined.creatorSide === "w" ? "b" : "w"));
    setRoomError(null);
    updateRoom(joined);
    scrollToBoard();
  };

  const handleUserMove = (from: string, to: string, promotion?: string) => {
    if (!myTurn) return;
    const before = chess.fen();
    let move;
    try {
      move = gameFromHistory(activeHistory).move({ from, to, promotion });
    } catch {
      return;
    }
    if (isTabs) {
      if (room) updateRoom(play(room, me, move.san, Date.now()));
      return;
    }
    commitMove(move);
    setCorrection(null);
    if (!coachEnabled) {
      setExplanation(null);
      return;
    }
    const game = gameId.current;
    const san = move.san;
    const ply = history.length;
    const known = analysed.current;
    setAnalysing(true);
    analyzeMove(before, san).then(
      (result) => {
        if (game !== gameId.current) return;
        known.set(ply, result);
        setCorrection(result);
        // Tras un error se explica la jugada buena, no la que se ha hecho.
        const teach = BAD.includes(result.classification) ? result.bestMove.san : san;
        setExplanation(explainMove(before, teach));
        setAnalysing(false);
      },
      () => {
        if (game !== gameId.current) return;
        setAnalysing(false);
        engineFailed();
      },
    );
  };

  const copyRoomCode = async () => {
    if (!room) return;
    try {
      await navigator.clipboard.writeText(room.roomId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setRoomError("No se ha podido copiar. Selecciona el código a mano.");
    }
  };

  const opponentLabel = isTabs
    ? "[ RIVAL ] Otra pestaña"
    : mode === "coach"
      ? `[ BOT ] Entrenador (${COACH_BOT.elo})`
      : `[ BOT ] ${selectedBot.name} (${selectedBot.elo})`;
  const drawOffered = room?.drawOffer === opponent;
  const bad = correction !== null && BAD.includes(correction.classification);
  const rivalMove = activeHistory.length > 0 && chess.turn() === me ? activeHistory.at(-1) : null;

  const alertFor = (color: Color) =>
    chess.inCheck() && chess.turn() === color ? (
      <span className="check-alert">{chess.isCheckmate() ? "[ JAQUE MATE ]" : "[ JAQUE ]"}</span>
    ) : null;

  return (
    <div className="play-container">
      <div className="play-header-terminal">
        <div className="play-header-brand">
          <span className="dot active" />
          <h1 className="terminal-tag">[ JUGAR ]</h1>
        </div>
        <div className="play-mode-tabs">
          {(Object.keys(MODE_LABEL) as PlayMode[]).map((item) => (
            <button
              key={item}
              type="button"
              className={`play-tab-btn ${mode === item ? "active" : ""}`}
              aria-pressed={mode === item}
              onClick={() => changeMode(item)}
            >
              {MODE_LABEL[item]}
            </button>
          ))}
        </div>
      </div>

      <div className={`play-layout${inProgress || result ? " in-game" : ""}`}>
        <div className="play-sidebar">
          {mode === "bots" && (
            <div className="bot-selector-card">
              <div className="section-subtitle">[ SELECCIÓN DE OPONENTE ]</div>
              <div className="bot-list">
                {BOTS.map((bot) => (
                  <button
                    key={bot.id}
                    type="button"
                    className={`bot-item-btn ${selectedBot.id === bot.id ? "selected" : ""}`}
                    aria-pressed={selectedBot.id === bot.id}
                    disabled={inProgress}
                    onClick={() => setSelectedBot(bot)}
                  >
                    <div className="bot-item-head">
                      <span className="bot-name">{bot.name}</span>
                      <span className="bot-elo">{bot.elo} ELO</span>
                    </div>
                    <div className="bot-item-desc">{bot.description}</div>
                    <div className="bot-item-meta">
                      <span>ESTILO: {bot.style}</span>
                      <span>{bot.difficulty.toUpperCase()}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {isTabs && (
            <div className="online-lobby-card">
              <div className="section-subtitle">[ SALA LOCAL ]</div>
              {!room ? (
                <div className="online-setup">
                  <p className="online-desc">
                    Juega entre dos pestañas o ventanas de este navegador. Crea una sala aquí, abre
                    otra pestaña y entra con el código.
                  </p>
                  <button
                    type="button"
                    className="btn primary start-btn"
                    style={{ marginBottom: 16 }}
                    onClick={openRoom}
                  >
                    CREAR SALA
                  </button>
                  <div className="room-divider">O ENTRAR EN UNA SALA</div>
                  <form
                    className="room-join-row"
                    onSubmit={(event) => {
                      event.preventDefault();
                      joinRoom();
                    }}
                  >
                    <input
                      type="text"
                      className="room-input"
                      aria-label="Código de la sala"
                      placeholder="NK-1234"
                      value={roomInput}
                      onChange={(event) => setRoomInput(event.target.value.toUpperCase())}
                    />
                    <button type="submit" className="btn">
                      ENTRAR
                    </button>
                  </form>
                </div>
              ) : (
                <div className="online-active-room">
                  <div className="room-badge">
                    <span>SALA:</span>
                    <strong>{room.roomId}</strong>
                    <button type="button" className="copy-btn" onClick={copyRoomCode}>
                      {copied ? "[ COPIADO ]" : "[ COPIAR ]"}
                    </button>
                  </div>
                  <div className="room-telemetry">
                    <div>
                      ESTADO:{" "}
                      {room.status === "waiting"
                        ? "ESPERANDO RIVAL"
                        : room.status === "active"
                          ? myTurn
                            ? "TU TURNO"
                            : "TURNO DEL RIVAL"
                          : "TERMINADA"}
                    </div>
                    <div>TU COLOR: {SIDE_LABEL[userSide]}</div>
                  </div>
                  <div className="room-actions">
                    {room.status === "active" && (
                      <>
                        <button
                          type="button"
                          className="btn"
                          disabled={room.drawOffer === me}
                          onClick={() => updateRoom(offerDraw(room, me, Date.now()))}
                        >
                          {drawOffered
                            ? "ACEPTAR TABLAS"
                            : room.drawOffer === me
                              ? "TABLAS OFRECIDAS"
                              : "OFRECER TABLAS"}
                        </button>
                        <button
                          type="button"
                          className="btn"
                          onClick={() => {
                            if (mayLeave()) updateRoom(resign(room, me, Date.now()));
                          }}
                        >
                          RENDIRSE
                        </button>
                      </>
                    )}
                    {room.status !== "active" && (
                      <button type="button" className="btn" onClick={leaveRoom}>
                        SALIR DE LA SALA
                      </button>
                    )}
                  </div>
                </div>
              )}
              {roomError && (
                <p className="room-error" role="alert">
                  {roomError}
                </p>
              )}
            </div>
          )}

          <div className="game-options-card">
            <div className="section-subtitle">[ AJUSTES DE PARTIDA ]</div>
            <div className="opt-row">
              <span className="opt-label">COLOR:</span>
              <div className="btn-group">
                {(["white", "black"] as const).map((side) => (
                  <button
                    key={side}
                    type="button"
                    className={`btn-opt ${userSide === side ? "active" : ""}`}
                    aria-pressed={userSide === side}
                    disabled={inProgress}
                    onClick={() => {
                      setUserSide(side);
                      if (phase === "over") resetGame();
                    }}
                  >
                    {SIDE_LABEL[side]}
                  </button>
                ))}
              </div>
            </div>

            <div className="opt-row">
              <span className="opt-label">RITMO:</span>
              <div className="btn-group">
                {[3, 5, 10, 15].map((value) => (
                  <button
                    key={value}
                    type="button"
                    className={`btn-opt ${minutes === value ? "active" : ""}`}
                    aria-pressed={minutes === value}
                    disabled={inProgress}
                    onClick={() => setMinutes(value)}
                  >
                    {value}m
                  </button>
                ))}
              </div>
            </div>

            {!isTabs && !inProgress && (
              <button
                type="button"
                className="btn primary start-btn"
                onClick={startGame}
                disabled={!engineReady}
              >
                {engineStatus === "loading" ? "CARGANDO MOTOR…" : "COMENZAR PARTIDA"}
              </button>
            )}
            {!isTabs && inProgress && (
              <>
                <button
                  type="button"
                  className="btn primary start-btn"
                  disabled={phase === "paused" && !engineReady}
                  onClick={() => {
                    setResumed(false);
                    setPhase(phase === "paused" ? "playing" : "paused");
                    if (phase === "paused") scrollToBoard();
                  }}
                >
                  {phase === "paused" ? "REANUDAR" : "PAUSAR"}
                </button>
                <button type="button" className="btn start-btn"
                  onClick={giveUp}
                >
                  ABANDONAR PARTIDA
                </button>
              </>
            )}
            {!isTabs && engineStatus === "error" && (
              <p className="room-error" role="alert">
                No se ha podido usar el motor.{" "}
                <button type="button" className="copy-btn" onClick={startEngine}>
                  [ REINTENTAR ]
                </button>
              </p>
            )}
          </div>

          {!isTabs && (
            <div className="coach-config-card">
              <div className="section-subtitle">[ CORRECCIÓN EN VIVO ]</div>
              <p className="coach-desc">
                {ENGINE_NAME} revisa cada una de tus jugadas. Si hay una mejor, te dice cuál es y
                cuánto has perdido.
              </p>
              <div className="coach-toggle-box">
                <button
                  type="button"
                  className={`btn-toggle ${coachEnabled ? "active" : ""}`}
                  aria-pressed={coachEnabled}
                  onClick={() => setCoachEnabled(!coachEnabled)}
                >
                  CORREGIR JUGADAS: {coachEnabled ? "[ SÍ ]" : "[ NO ]"}
                </button>
                <button
                  type="button"
                  className={`btn-toggle ${showArrow ? "active" : ""}`}
                  aria-pressed={showArrow}
                  onClick={() => setShowArrow(!showArrow)}
                >
                  FLECHA EN EL TABLERO: {showArrow ? "[ SÍ ]" : "[ NO ]"}
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="play-board-area" ref={boardRef}>
          <div className="player-bar top">
            <div className="player-info">
              <span className="player-badge">{opponentLabel}</span>
              {alertFor(opponent)}
            </div>
            <div className="player-clock">{formatClock(shownClocks[opponent])}</div>
          </div>

          <div className="board-wrapper-play">
            <Board
              fen={(shown?.chess ?? chess).fen()}
              orientation={userSide}
              interactive={myTurn && !reviewing}
              lastMove={shown ? shown.lastMove : isTabs ? (room?.lastMove ?? null) : lastMove}
              onMove={handleUserMove}
              recommendationArrow={
                !isTabs && !reviewing && showArrow && correction && correction.classification !== "BEST"
                  ? correction.bestMove
                  : null
              }
            />
          </div>

          <div className="player-bar bottom">
            <div className="player-info">
              <span className="player-badge">[ TÚ ] {SIDE_LABEL[userSide]}</span>
              {alertFor(me)}
            </div>
            <div className="player-clock">{formatClock(shownClocks[me])}</div>
          </div>

          <p className="sr-only" aria-live="polite">
            {rivalMove && `El rival juega ${rivalMove}.${chess.inCheck() && !result ? " Jaque." : ""}`}
          </p>

          {phase === "paused" && !isTabs && (
            <div className="review-note paused" role="status">
              {resumed ? "He guardado la partida que tenías a medias." : "Partida en pausa."}{" "}
              <button
                type="button"
                className="btn primary"
                disabled={!engineReady}
                onClick={() => {
                  setResumed(false);
                  setPhase("playing");
                }}
              >
                {engineReady ? "Reanudar" : "Cargando motor…"}
              </button>
            </div>
          )}

          {reviewing && (
            <div className="review-note" role="status">
              Estás repasando la partida (jugada {reviewPly} de {activeHistory.length}).{" "}
              <button type="button" className="copy-btn" onClick={() => setReviewPly(null)}>
                [ VOLVER A LA PARTIDA ]
              </button>
            </div>
          )}

          {result && (
            <div className="game-over-banner" role="status">
              <div className="banner-title">[ PARTIDA FINALIZADA ]</div>
              <div className="banner-reason">{result.reason}</div>
              <button
                type="button"
                className="btn primary"
                style={{ marginTop: 12 }}
                onClick={isTabs ? leaveRoom : startGame}
              >
                {isTabs ? "VOLVER A LAS SALAS" : "NUEVA PARTIDA"}
              </button>
            </div>
          )}
        </div>

        <div className="play-telemetry-panel">
          {result && review && <GameMistakes review={review} onOpen={(ply) => goToPly(ply - 1)} />}
          {analysing && !correction && (
            <div className="live-correction-box" aria-live="polite">
              <span className="tag">[ ANALIZANDO TU JUGADA… ]</span>
            </div>
          )}
          {!isTabs && correction && (
            <div className={`live-correction-box ${correction.classification.toLowerCase()}`}>
              <div className="correction-header">
                <span className="tag">[ ANÁLISIS EN VIVO ]</span>
                <span className={`badge-class ${correction.classification.toLowerCase()}`}>
                  {CLASSIFICATION_LABEL[correction.classification]}
                </span>
              </div>
              <div className="correction-details">
                <div className="corr-stat">
                  <span>JUGADA:</span>
                  <strong>{correction.playedSan}</strong>
                </div>
                <div className="corr-stat">
                  <span>MEJOR:</span>
                  <strong>{correction.bestMove.san}</strong>
                </div>
                <div className="corr-stat">
                  <span>PÉRDIDA:</span>
                  <strong>{(correction.centipawnLoss / 100).toFixed(2)}</strong>
                </div>
              </div>
              <p className="corr-explanation">
                {correction.explanation}
                {bad && correction.reply && ` Ahora el rival puede contestar ${correction.reply}.`}
              </p>
              {canUndo && bad && (
                <button type="button" className="btn" style={{ marginTop: 12 }} onClick={undo}>
                  Deshacer y probar otra
                </button>
              )}
              <div style={{ marginTop: 12 }}>
                <StepByStep
                  explanation={explanation}
                  label={bad ? `POR QUÉ ERA MEJOR ${correction.bestMove.san}` : undefined}
                />
              </div>
            </div>
          )}

          <div className="move-history-card">
            <div className="section-subtitle">[ JUGADAS ]</div>
            <div className="move-history-scroll" ref={historyRef}>
              {activeHistory.length === 0 ? (
                <div className="history-empty">Todavía no hay jugadas.</div>
              ) : (
                <div className="history-grid">
                  {Array.from({ length: Math.ceil(activeHistory.length / 2) }).map((_, i) => (
                    <div key={i} className="history-row">
                      <span className="ply-number">{i + 1}.</span>
                      {[i * 2, i * 2 + 1].map((index) =>
                        activeHistory[index] ? (
                          <button
                            key={index}
                            type="button"
                            className={`ply-move ${currentPly === index + 1 ? "current" : ""}`}
                            aria-current={currentPly === index + 1}
                            onClick={() => goToPly(index + 1)}
                          >
                            {activeHistory[index]}
                          </button>
                        ) : (
                          <span key={index} className="ply-move" />
                        ),
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
            {activeHistory.length > 0 && (
              <div className="history-tools">
                <button
                  type="button"
                  className="btn"
                  aria-label="Jugada anterior"
                  title="Jugada anterior (←)"
                  disabled={currentPly === 0}
                  onClick={() => goToPly(currentPly - 1)}
                >
                  ◀
                </button>
                <button
                  type="button"
                  className="btn"
                  aria-label="Jugada siguiente"
                  title="Jugada siguiente (→)"
                  disabled={!reviewing}
                  onClick={() => goToPly(currentPly + 1)}
                >
                  ▶
                </button>
                {!isTabs && (
                  <button type="button" className="btn" disabled={!canUndo} onClick={undo}>
                    Deshacer jugada
                  </button>
                )}
                <button type="button" className="btn" onClick={copyPgn}>
                  {pgnState === "copied" ? "Copiada" : pgnState === "error" ? "No se pudo copiar" : "Copiar PGN"}
                </button>
              </div>
            )}
          </div>

          {!isTabs && (
            <div className="engine-stats-card">
              <div className="section-subtitle">[ MOTOR ]</div>
              <div className="telemetry-item">
                <span>{ENGINE_NAME.toUpperCase()}:</span>
                <strong className={engineReady ? "status-online" : undefined}>
                  {engineReady ? "LISTO" : engineStatus === "loading" ? "CARGANDO" : "NO DISPONIBLE"}
                </strong>
              </div>
              <div className="telemetry-item">
                <span>EVALUACIÓN TRAS TU JUGADA:</span>
                <strong>{correction ? formatScore(correction.evalAfter) : "—"}</strong>
              </div>
              <div className="telemetry-item">
                <span>NIVEL DEL RIVAL:</span>
                <strong>{opponentBot.elo} ELO</strong>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/** Errores de la partida que han pasado al repaso. Cada uno abre la posición en el tablero. */
function GameMistakes({ review, onOpen }: { review: GameReviewState; onOpen: (ply: number) => void }) {
  if (review.status === "working") {
    return (
      <div className="game-mistakes">
        <div className="section-subtitle">[ TUS ERRORES ]</div>
        <p>
          Buscando tus errores: jugada {review.done + 1} de {review.total}…
        </p>
      </div>
    );
  }
  if (review.status === "error") {
    return (
      <div className="game-mistakes" role="status">
        <div className="section-subtitle">[ TUS ERRORES ]</div>
        <p>El motor no ha podido revisar esta partida.</p>
      </div>
    );
  }
  const { mistakes } = review;
  return (
    <div className="game-mistakes" role="status">
      <div className="section-subtitle">[ TUS ERRORES ]</div>
      {mistakes.length === 0 ? (
        <p>Ningún error grave en esta partida.</p>
      ) : (
        <>
          <p>
            {mistakes.length === 1
              ? "He guardado un error como ejercicio. Ya está en tu repaso de hoy."
              : `He guardado ${mistakes.length} errores como ejercicios. Ya están en tu repaso de hoy.`}
          </p>
          <ul>
            {mistakes.map((mistake) => (
              <li key={mistake.ply}>
                <button type="button" onClick={() => onOpen(mistake.ply)}>
                  <strong>
                    {Math.ceil(mistake.ply / 2)}
                    {mistake.ply % 2 === 1 ? "." : "..."}
                    {mistake.played}
                  </strong>
                  <span>Mejor {mistake.answer}</span>
                </button>
              </li>
            ))}
          </ul>
          <a className="btn primary" href="#/train">
            Entrenarlos ahora
          </a>
        </>
      )}
    </div>
  );
}
