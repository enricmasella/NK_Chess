import { Chess, type Move } from "chess.js";
import {
  centipawnLoss,
  classifyLoss,
  explainVerdict,
  parseInfo,
  type EngineScore,
  type MoveClassification,
  type UciInfo,
} from "./analysis";

export type BotDifficulty = "Muy fácil" | "Fácil" | "Intermedio" | "Avanzado" | "Experto" | "Máximo";

export interface BotProfile {
  id: string;
  name: string;
  elo: number;
  difficulty: BotDifficulty;
  style: string;
  description: string;
  /** Probabilidad 0-1 de jugar al azar. Stockfish no baja de 1320 Elo por sí solo. */
  blunderRate: number;
}

export const BOTS: BotProfile[] = [
  {
    id: "bot-01",
    name: "01 — Novato",
    elo: 400,
    difficulty: "Muy fácil",
    style: "Caótico",
    description: "Juega al azar casi la mitad de las veces. Cuelga piezas con frecuencia.",
    blunderRate: 0.45,
  },
  {
    id: "bot-02",
    name: "02 — Principiante",
    elo: 600,
    difficulty: "Muy fácil",
    style: "Despistado",
    description: "Una de cada tres jugadas no tiene plan. Descuida su rey.",
    blunderRate: 0.32,
  },
  {
    id: "bot-03",
    name: "03 — Aficionado",
    elo: 800,
    difficulty: "Fácil",
    style: "Irregular",
    description: "Alterna jugadas razonables con errores de una jugada.",
    blunderRate: 0.22,
  },
  {
    id: "bot-04",
    name: "04 — Aprendiz",
    elo: 1000,
    difficulty: "Fácil",
    style: "Básico",
    description: "Captura lo que dejas suelto, pero todavía regala alguna pieza.",
    blunderRate: 0.14,
  },
  {
    id: "bot-05",
    name: "05 — Club",
    elo: 1200,
    difficulty: "Intermedio",
    style: "Equilibrado",
    description: "Se desarrolla bien y rara vez regala material.",
    blunderRate: 0.06,
  },
  {
    id: "bot-06",
    name: "06 — Estratega",
    elo: 1400,
    difficulty: "Intermedio",
    style: "Sólido",
    description: "No regala piezas. Hay que ganarle con un plan.",
    blunderRate: 0,
  },
  {
    id: "bot-07",
    name: "07 — Táctico",
    elo: 1600,
    difficulty: "Avanzado",
    style: "Táctico",
    description: "Ve clavadas y horquillas sencillas. Castiga las piezas sueltas.",
    blunderRate: 0,
  },
  {
    id: "bot-08",
    name: "08 — Experto",
    elo: 1800,
    difficulty: "Avanzado",
    style: "Castigador",
    description: "Aprovecha los errores de apertura y convierte bien los finales.",
    blunderRate: 0,
  },
  {
    id: "bot-09",
    name: "09 — Maestro",
    elo: 2100,
    difficulty: "Experto",
    style: "Universal",
    description: "Calcula varias jugadas y casi no comete errores.",
    blunderRate: 0,
  },
  {
    id: "bot-10",
    name: "10 — Élite",
    elo: 2500,
    difficulty: "Máximo",
    style: "Implacable",
    description: "Nivel de gran maestro. Un solo error suele bastarle.",
    blunderRate: 0,
  },
];

export const ENGINE_NAME = "Stockfish 19";
const ANALYSIS_DEPTH = 14;
/** Mínimo que admite la opción UCI_Elo de Stockfish 19. */
const MIN_UCI_ELO = 1320;
const LOAD_TIMEOUT_MS = 30_000;
const SEARCH_TIMEOUT_MS = 20_000;

interface SearchResult {
  bestmove: string | null;
  score: EngineScore;
  /** Última línea de cada jugada pedida, de la mejor a la peor. */
  lines: UciInfo[];
}

/** Cliente UCI mínimo sobre un Web Worker. Atiende las búsquedas de una en una. */
class StockfishClient {
  private worker: Worker | null = null;
  private ready: Promise<void> | null = null;
  private queue: Promise<unknown> = Promise.resolve();
  private onLine: ((line: string) => void) | null = null;
  private onFail: ((error: Error) => void) | null = null;

  load(): Promise<void> {
    this.ready ??= this.start().catch((error: unknown) => {
      this.dispose();
      throw error;
    });
    return this.ready;
  }

  private async start() {
    const url = new URL(
      `${import.meta.env.BASE_URL}engine/stockfish-19-lite-single.js`,
      document.baseURI,
    );
    const worker = new Worker(url);
    this.worker = worker;
    worker.onmessage = (event: MessageEvent<unknown>) => {
      if (typeof event.data === "string") this.onLine?.(event.data);
    };
    worker.onerror = () => this.fail(new Error("El motor se ha detenido"));
    await this.exchange(["uci"], (line) => line === "uciok", LOAD_TIMEOUT_MS);
    await this.exchange(["isready"], (line) => line === "readyok", LOAD_TIMEOUT_MS);
  }

  private fail(error: Error) {
    const reject = this.onFail;
    this.dispose();
    reject?.(error);
  }

  private dispose() {
    this.worker?.terminate();
    this.worker = null;
    this.ready = null;
    this.onLine = null;
    this.onFail = null;
  }

  /** Envía comandos y espera hasta la línea que cumple `done`. */
  private exchange(commands: string[], done: (line: string) => boolean, timeoutMs: number) {
    return new Promise<void>((resolve, reject) => {
      const timer = setTimeout(() => this.fail(new Error("El motor no responde")), timeoutMs);
      this.onFail = (error) => {
        clearTimeout(timer);
        reject(error);
      };
      this.onLine = (line) => {
        if (!done(line)) return;
        clearTimeout(timer);
        this.onLine = null;
        this.onFail = null;
        resolve();
      };
      for (const command of commands) this.worker?.postMessage(command);
    });
  }

  search(fen: string, go: string, options: Record<string, string | number>): Promise<SearchResult> {
    const run = async (): Promise<SearchResult> => {
      await this.load();
      const turn = fen.split(" ")[1] === "b" ? "b" : "w";
      let bestmove: string | null = null;
      const lines: UciInfo[] = [];
      const setup = Object.entries({ MultiPV: 1, ...options }).map(([name, value]) => `setoption name ${name} value ${value}`);
      await this.exchange(
        [...setup, `position fen ${fen}`, `go ${go}`],
        (line) => {
          const info = parseInfo(line, turn);
          if (info) lines[info.rank - 1] = info;
          if (!line.startsWith("bestmove")) return false;
          const move = line.split(/\s+/)[1];
          bestmove = move && move !== "(none)" ? move : null;
          return true;
        },
        SEARCH_TIMEOUT_MS,
      );
      return { bestmove, score: lines[0]?.score ?? { cp: 0, mate: null }, lines };
    };
    const result = this.queue.then(run, run);
    this.queue = result.catch(() => undefined);
    return result;
  }
}

const engine = new StockfishClient();

/** Descarga y arranca el motor. Rechaza si el navegador no puede ejecutarlo. */
export function loadEngine(): Promise<void> {
  return engine.load();
}

const fromUci = (uci: string) => ({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });

/** Jugada del bot. Devuelve null si no hay jugadas legales. */
export async function getBotMove(fen: string, bot: BotProfile): Promise<Move | null> {
  const chess = new Chess(fen);
  const moves = chess.moves({ verbose: true });
  if (moves.length === 0) return null;
  if (Math.random() < bot.blunderRate) {
    return moves[Math.floor(Math.random() * moves.length)] ?? null;
  }
  const result = await engine.search(fen, "movetime 400", {
    UCI_LimitStrength: "true",
    UCI_Elo: Math.max(MIN_UCI_ELO, bot.elo),
  });
  return result.bestmove ? chess.move(fromUci(result.bestmove)) : null;
}

export interface LiveCorrectionResult {
  classification: MoveClassification;
  centipawnLoss: number;
  evalAfter: EngineScore;
  bestMove: { from: string; to: string; san: string };
  playedSan: string;
  /** Mejor respuesta del rival a la jugada, o `null` si la partida ha terminado. */
  reply: string | null;
  explanation: string;
}

function finalScore(chess: Chess): EngineScore | null {
  if (chess.isCheckmate()) {
    return chess.turn() === "w" ? { cp: -1000, mate: null } : { cp: 1000, mate: null };
  }
  return chess.isDraw() ? { cp: 0, mate: null } : null;
}

/** Compara la jugada del usuario con la mejor del motor, ambas a la misma profundidad. */
export async function analyzeMove(beforeFen: string, san: string): Promise<LiveCorrectionResult> {
  const full = { UCI_LimitStrength: "false" };
  const before = await engine.search(beforeFen, `depth ${ANALYSIS_DEPTH}`, full);
  const chess = new Chess(beforeFen);
  const mover = chess.turn();
  const played = chess.move(san);
  const best = before.bestmove ? new Chess(beforeFen).move(fromUci(before.bestmove)) : played;
  const final = finalScore(chess);
  const after = final ? null : await engine.search(chess.fen(), `depth ${ANALYSIS_DEPTH}`, full);
  const evalAfter = final ?? after?.score ?? before.score;
  const loss = centipawnLoss(before.score, evalAfter, mover);
  const classification = classifyLoss(loss, best.san === played.san);
  return {
    classification,
    centipawnLoss: classification === "BEST" ? 0 : loss,
    evalAfter,
    bestMove: { from: best.from, to: best.to, san: best.san },
    playedSan: played.san,
    reply: after?.bestmove ? chess.move(fromUci(after.bestmove)).san : null,
    explanation: explainVerdict(classification, best.san),
  };
}

/** Jugadas que se piden al buscar alternativas y pérdida máxima para dar una por buena. */
const ALTERNATIVES = 4;
const GOOD_LOSS = 30;

/** Jugadas que casi igualan a la mejor de una posición. */
export async function goodMoves(fen: string): Promise<string[]> {
  const { lines } = await engine.search(fen, `depth ${ANALYSIS_DEPTH}`, {
    UCI_LimitStrength: "false",
    MultiPV: ALTERNATIVES,
  });
  const best = lines[0];
  if (!best) return [];
  const turn = new Chess(fen).turn();
  return lines
    .filter((line) => line.depth === best.depth && centipawnLoss(best.score, line.score, turn) <= GOOD_LOSS)
    .flatMap((line) => (line.pv[0] ? [new Chess(fen).move(fromUci(line.pv[0])).san] : []));
}
