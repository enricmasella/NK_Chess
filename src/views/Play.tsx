import { useEffect, useMemo, useRef, useState } from "react";
import { Board } from "../components/Board";
import { StepByStep } from "../components/StepByStep";
import type { Side } from "../data/types";
import { CLASSIFICATION_LABEL, formatScore } from "../lib/analysis";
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
import { formatClock, gameFromHistory, gameResult } from "../lib/game";
import {
  clocksAt,
  createRoom,
  expire,
  join,
  offerDraw,
  play,
  readRoom,
  resign,
  saveRoom,
  watchRoom,
  type Color,
  type Room,
} from "../lib/multiplayer";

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

export function PlayView() {
  const [mode, setMode] = useState<PlayMode>("bots");
  const [selectedBot, setSelectedBot] = useState<BotProfile>(BOTS[0]!);
  const [userSide, setUserSide] = useState<Side>("white");
  const [minutes, setMinutes] = useState(10);

  // Partida contra el motor
  const [phase, setPhase] = useState<Phase>("idle");
  const [history, setHistory] = useState<string[]>([]);
  const [lastMove, setLastMove] = useState<{ from: string; to: string } | null>(null);
  const [clocks, setClocks] = useState<Record<Color, number>>({ w: 600, b: 600 });
  const [overReason, setOverReason] = useState<string | null>(null);

  // Motor y entrenador
  const [engineStatus, setEngineStatus] = useState<EngineStatus>("loading");
  const [coachEnabled, setCoachEnabled] = useState(true);
  const [showArrow, setShowArrow] = useState(true);
  const [analysing, setAnalysing] = useState(false);
  const [correction, setCorrection] = useState<LiveCorrectionResult | null>(null);
  const [explanation, setExplanation] = useState<MoveExplanation | null>(null);

  // Sala entre pestañas
  const [room, setRoom] = useState<Room | null>(null);
  const [roomInput, setRoomInput] = useState("");
  const [roomError, setRoomError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [now, setNow] = useState(() => Date.now());

  // Cambia con cada partida: descarta respuestas del motor que lleguen tarde.
  const gameId = useRef(0);
  const boardRef = useRef<HTMLDivElement>(null);

  const isTabs = mode === "tabs";
  const activeHistory = isTabs ? (room?.history ?? []) : history;
  const chess = useMemo(() => gameFromHistory(activeHistory), [activeHistory]);
  const me = colorOf(userSide);
  const opponent: Color = me === "w" ? "b" : "w";
  const reason = isTabs ? (room?.reason ?? null) : overReason;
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
    setOverReason(`Tiempo agotado: ganan las ${turn === "w" ? "negras" : "blancas"}`);
    setPhase("over");
  }, [flagged, turn]);

  const commitMove = (move: { san: string; from: string; to: string }) => {
    const nextHistory = [...history, move.san];
    setHistory(nextHistory);
    setLastMove({ from: move.from, to: move.to });
    const result = gameResult(gameFromHistory(nextHistory));
    if (result) {
      setOverReason(result.reason);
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
    setOverReason(null);
    setCorrection(null);
    setExplanation(null);
    setAnalysing(false);
    setPhase("idle");
  };

  const leaveRoom = () => {
    if (room?.status === "active") saveRoom(resign(room, me, Date.now()));
    setRoom(null);
    setRoomError(null);
  };

  const changeMode = (next: PlayMode) => {
    if (next === mode) return;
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
    setAnalysing(true);
    analyzeMove(before, san).then(
      (result) => {
        if (game !== gameId.current) return;
        setCorrection(result);
        setExplanation(explainMove(before, san));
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

  return (
    <div className="play-container">
      <div className="play-header-terminal">
        <div className="play-header-brand">
          <span className="dot active" />
          <span className="terminal-tag">[ JUGAR ]</span>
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

      <div className="play-layout">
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
                    className="btn btn-primary"
                    style={{ width: "100%", marginBottom: 16 }}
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
                          onClick={() => updateRoom(resign(room, me, Date.now()))}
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
                className="btn btn-primary start-btn"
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
                  className="btn btn-primary start-btn"
                  disabled={phase === "paused" && !engineReady}
                  onClick={() => setPhase(phase === "paused" ? "playing" : "paused")}
                >
                  {phase === "paused" ? "REANUDAR" : "PAUSAR"}
                </button>
                <button type="button" className="btn start-btn" onClick={resetGame}>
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
        </div>

        <div className="play-board-area" ref={boardRef}>
          <div className="player-bar top">
            <div className="player-info">
              <span className="player-badge">{opponentLabel}</span>
            </div>
            <div className="player-clock">{formatClock(shownClocks[opponent])}</div>
          </div>

          <div className="board-wrapper-play">
            <Board
              fen={chess.fen()}
              orientation={userSide}
              interactive={myTurn}
              lastMove={isTabs ? (room?.lastMove ?? null) : lastMove}
              onMove={handleUserMove}
              recommendationArrow={
                !isTabs && showArrow && correction && correction.classification !== "BEST"
                  ? correction.bestMove
                  : null
              }
            />
          </div>

          <div className="player-bar bottom">
            <div className="player-info">
              <span className="player-badge">[ TÚ ] {SIDE_LABEL[userSide]}</span>
              {chess.inCheck() && <span className="check-alert">[ JAQUE ]</span>}
            </div>
            <div className="player-clock">{formatClock(shownClocks[me])}</div>
          </div>

          {reason && (
            <div className="game-over-banner" role="status">
              <div className="banner-title">[ PARTIDA FINALIZADA ]</div>
              <div className="banner-reason">{reason}</div>
              <button
                type="button"
                className="btn btn-primary"
                style={{ marginTop: 12 }}
                onClick={isTabs ? leaveRoom : startGame}
              >
                {isTabs ? "VOLVER A LAS SALAS" : "NUEVA PARTIDA"}
              </button>
            </div>
          )}
        </div>

        <div className="play-telemetry-panel">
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
              <p className="corr-explanation">{correction.explanation}</p>
              <div style={{ marginTop: 12 }}>
                <StepByStep explanation={explanation} />
              </div>
            </div>
          )}

          <div className="move-history-card">
            <div className="section-subtitle">[ JUGADAS ]</div>
            <div className="move-history-scroll">
              {activeHistory.length === 0 ? (
                <div className="history-empty">Todavía no hay jugadas.</div>
              ) : (
                <div className="history-grid">
                  {Array.from({ length: Math.ceil(activeHistory.length / 2) }).map((_, i) => (
                    <div key={i} className="history-row">
                      <span className="ply-number">{i + 1}.</span>
                      <span className="ply-move">{activeHistory[i * 2]}</span>
                      <span className="ply-move">{activeHistory[i * 2 + 1] ?? ""}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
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
