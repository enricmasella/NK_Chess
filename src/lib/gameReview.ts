/** Busca con el motor los errores de una partida terminada. */
import { Chess } from "chess.js";
import { analyzeMove, goodMoves, type LiveCorrectionResult } from "./chessEngine";
import { MAX_PER_GAME, type Mistake } from "./mistakes";

export interface FoundMistake extends Mistake {
  /** Jugadas de la partida hasta el error, incluido. */
  ply: number;
}

/**
 * `known` trae los análisis hechos durante la partida, por número de jugada, para no repetirlos.
 * Devuelve los errores más graves en el orden de la partida.
 */
export async function findMistakes(
  history: string[],
  side: "w" | "b",
  known: Map<number, LiveCorrectionResult>,
  game: { rival: string; date: string },
  onProgress: (done: number, total: number) => void,
): Promise<FoundMistake[]> {
  const moves = (() => {
    const chess = new Chess();
    for (const san of history) chess.move(san);
    return chess.history({ verbose: true });
  })();
  const own = moves.map((move, index) => ({ move, index })).filter(({ move }) => move.color === side);
  const wrong: Array<{ index: number; result: LiveCorrectionResult }> = [];
  for (const [done, { move, index }] of own.entries()) {
    onProgress(done, own.length);
    const saved = known.get(index);
    const result = saved?.playedSan === move.san ? saved : await analyzeMove(move.before, move.san);
    if (result.classification === "MISTAKE" || result.classification === "BLUNDER") wrong.push({ index, result });
  }
  const worst = wrong
    .sort((a, b) => b.result.centipawnLoss - a.result.centipawnLoss)
    .slice(0, MAX_PER_GAME)
    .sort((a, b) => a.index - b.index);

  const found: FoundMistake[] = [];
  for (const { index, result } of worst) {
    const move = moves[index];
    if (!move) continue;
    const before = moves[index - 1];
    const answer = result.bestMove.san;
    const good = await goodMoves(move.before);
    found.push({
      fen: move.before,
      played: move.san,
      answer,
      accepts: good.filter((san) => san !== answer && san !== move.san),
      previous: before ? { from: before.from, to: before.to, san: before.san } : null,
      ply: index + 1,
      ...game,
    });
  }
  return found;
}
