/** Lógica pura del análisis de jugadas: sin navegador ni motor, para poder probarla. */

export interface EngineScore {
  /** Centipeones, desde el punto de vista de las blancas. */
  cp: number;
  /** Jugadas hasta el mate (positivo: gana el blanco). `null` si no hay mate a la vista. */
  mate: number | null;
}

export type MoveClassification = "BEST" | "EXCELLENT" | "GOOD" | "INACCURACY" | "MISTAKE" | "BLUNDER";

export const CLASSIFICATION_LABEL: Record<MoveClassification, string> = {
  BEST: "MEJOR JUGADA",
  EXCELLENT: "EXCELENTE",
  GOOD: "BUENA",
  INACCURACY: "IMPRECISIÓN",
  MISTAKE: "ERROR",
  BLUNDER: "ERROR GRAVE",
};

/** A partir de aquí la partida está decidida: más ventaja no cambia el veredicto. */
const DECISIVE_CP = 1000;

const clamp = (cp: number) => Math.max(-DECISIVE_CP, Math.min(DECISIVE_CP, cp));

export interface UciInfo {
  depth: number;
  /** Puesto de la jugada cuando se piden varias (MultiPV). */
  rank: number;
  score: EngineScore;
  pv: string[];
}

/** Lee una línea `info … score … pv …`. Devuelve null si no trae una evaluación exacta. */
export function parseInfo(line: string, turn: "w" | "b"): UciInfo | null {
  if (!line.startsWith("info ") || /\b(?:lowerbound|upperbound)\b/.test(line)) return null;
  const depth = /\bdepth (\d+)/.exec(line);
  const score = /\bscore (cp|mate) (-?\d+)/.exec(line);
  const pv = /\bpv (.+)$/.exec(line);
  if (!depth || !score || !pv) return null;
  // UCI puntúa desde el bando que mueve.
  const sign = turn === "w" ? 1 : -1;
  const value = Number(score[2]) * sign;
  return {
    depth: Number(depth[1]),
    rank: Number(/\bmultipv (\d+)/.exec(line)?.[1] ?? 1),
    score:
      score[1] === "mate"
        ? { cp: value > 0 ? DECISIVE_CP : -DECISIVE_CP, mate: value }
        : { cp: value, mate: null },
    pv: (pv[1] ?? "").trim().split(/\s+/),
  };
}

export function centipawnLoss(before: EngineScore, after: EngineScore, mover: "w" | "b"): number {
  const sign = mover === "w" ? 1 : -1;
  return Math.max(0, Math.round((clamp(before.cp) - clamp(after.cp)) * sign));
}

export function classifyLoss(loss: number, playedBest: boolean): MoveClassification {
  if (playedBest || loss <= 10) return "BEST";
  if (loss <= 30) return "EXCELLENT";
  if (loss <= 70) return "GOOD";
  if (loss <= 150) return "INACCURACY";
  if (loss <= 300) return "MISTAKE";
  return "BLUNDER";
}

export function explainVerdict(verdict: MoveClassification, bestSan: string): string {
  switch (verdict) {
    case "BEST":
      return "Es la jugada del motor o una igual de buena.";
    case "EXCELLENT":
      return `Muy sólida: apenas hay diferencia con ${bestSan}.`;
    case "GOOD":
      return `Jugada correcta. ${bestSan} era algo más precisa.`;
    case "INACCURACY":
      return `Imprecisión: cedes parte de la ventaja. Mejor ${bestSan}.`;
    case "MISTAKE":
      return `Error: la posición empeora de forma clara. Había que jugar ${bestSan}.`;
    case "BLUNDER":
      return `Error grave: pierdes material o la partida. Había que jugar ${bestSan}.`;
  }
}

export function formatScore(score: EngineScore): string {
  if (score.mate !== null) return `${score.mate > 0 ? "+" : "-"}M${Math.abs(score.mate)}`;
  const pawns = score.cp / 100;
  return `${pawns > 0 ? "+" : ""}${pawns.toFixed(2)}`;
}
