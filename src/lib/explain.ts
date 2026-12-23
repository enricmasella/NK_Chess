import { Chess, type Color, type Move, type PieceSymbol, type Square } from "chess.js";

/**
 * Explicación paso a paso de una jugada.
 *
 * El orden de los pasos es el protocolo de pensamiento de Adriaan de Groot
 * (Thought and Choice in Chess, 1946/1965): orientación, exploración,
 * investigación y verificación. Cada paso se deriva de hechos de la posición
 * calculados con chess.js, nunca de texto escrito a mano.
 */

export type StepPhase = "orientacion" | "exploracion" | "investigacion" | "verificacion";

export interface ExplainStep {
  phase: StepPhase;
  /** Etiqueta corta de la fase, en mayúsculas. */
  label: string;
  /** Hecho concreto de esta jugada en esta fase. */
  text: string;
}

export interface MoveExplanation {
  san: string;
  from: string;
  to: string;
  /** Quién jugó. */
  side: "blancas" | "negras";
  /** Propósito ajedrecístico comprensible. */
  purpose: string;
  /** Acción concisa en el tablero. */
  boardAction: string;
  /** Amenazas o consecuencias tácticas directas. */
  tactics: string[];
  /** Fases de de Groot para análisis técnico opcional. */
  steps: ExplainStep[];
}

const PIECE: Record<string, { name: string; art: string }> = {
  p: { name: "peón", art: "el peón" },
  n: { name: "caballo", art: "el caballo" },
  b: { name: "alfil", art: "el alfil" },
  r: { name: "torre", art: "la torre" },
  q: { name: "dama", art: "la dama" },
  k: { name: "rey", art: "el rey" },
};

const PHASE_LABEL: Record<StepPhase, string> = {
  orientacion: "01 ORIENTACIÓN",
  exploracion: "02 EXPLORACIÓN",
  investigacion: "03 INVESTIGACIÓN",
  verificacion: "04 VERIFICACIÓN",
};

function pieceName(type: string): string {
  return PIECE[type]?.name ?? "pieza";
}

function articledPiece(type: string): string {
  return PIECE[type]?.art ?? "la pieza";
}

const VALUE: Record<PieceSymbol, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 100 };
const CENTER: Square[] = ["d4", "e4", "d5", "e5"];

const rival = (color: Color): Color => (color === "w" ? "b" : "w");

const indefinite = (type: PieceSymbol) => (type === "q" || type === "r" ? "una " : "un ") + pieceName(type);

/** `artículo + pieza + casilla`: «el caballo de f6». */
const target = (type: PieceSymbol, square: Square) => `${articledPiece(type)} de ${square}`;

/** Une una enumeración: «a», «a y b», «a, b y c». */
const list = (items: string[]) =>
  items.length < 2 ? (items[0] ?? "") : `${items.slice(0, -1).join(", ")} y ${items.at(-1)}`;

const to = (what: string) => `a ${what}`.replace(/^a el /, "al ");

interface Attack {
  text: string;
  /** Gana material si el rival no hace nada: la pieza está sin defender o vale más. */
  winning: boolean;
}

/** Piezas del rival atacadas por la que acaba de mover, de la más valiosa a la menos. */
function attacks(after: Chess, move: Move): Attack[] {
  const enemy = rival(move.color);
  const own = VALUE[move.promotion ?? move.piece];
  return after
    .board()
    .flat()
    .filter((piece) => piece !== null)
    .filter(
      (piece) =>
        piece.color === enemy &&
        piece.type !== "k" &&
        after.attackers(piece.square, move.color).includes(move.to),
    )
    .sort((x, y) => VALUE[y.type] - VALUE[x.type])
    .map((piece) => ({
      text: target(piece.type, piece.square),
      winning: VALUE[piece.type] > own || after.attackers(piece.square, enemy).length === 0,
    }));
}

const DIRECTIONS: Partial<Record<PieceSymbol, Array<[number, number]>>> = {
  b: [[1, 1], [1, -1], [-1, 1], [-1, -1]],
  r: [[1, 0], [-1, 0], [0, 1], [0, -1]],
};

/** Clavada que crea un alfil o una torre: la pieza de delante tapa al rey o a la dama. */
function pin(after: Chess, move: Move): string | null {
  const enemy = rival(move.color);
  for (const [df, dr] of DIRECTIONS[move.promotion ?? move.piece] ?? []) {
    let front: { type: PieceSymbol; square: Square } | null = null;
    let file = move.to.charCodeAt(0) + df;
    let rank = Number(move.to[1]) + dr;
    for (; file >= 97 && file <= 104 && rank >= 1 && rank <= 8; file += df, rank += dr) {
      const square = `${String.fromCharCode(file)}${rank}` as Square;
      const piece = after.get(square);
      if (!piece) continue;
      if (piece.color !== enemy) break;
      if (front) {
        if (piece.type === "k" || (piece.type === "q" && front.type !== "p")) {
          return `Clava ${target(front.type, front.square)} contra ${articledPiece(piece.type)}`;
        }
        break;
      }
      if (piece.type === "k" || piece.type === "q") break;
      front = { type: piece.type, square };
    }
  }
  return null;
}

/** Quién puede capturar la pieza recién movida y si está defendida. */
function safety(after: Chess, move: Move): "libre" | "defendida" | "cambio" | "expuesta" {
  const takers = after.moves({ verbose: true }).filter((reply) => reply.to === move.to && reply.captured);
  if (takers.length === 0) return "libre";
  const own = VALUE[move.promotion ?? move.piece];
  if (after.attackers(move.to, move.color).length === 0) return "expuesta";
  return takers.some((reply) => VALUE[reply.piece] < own) ? "cambio" : "defendida";
}

function orientation(chess: Chess, move: Move): string {
  const side = move.color === "w" ? "blancas" : "negras";
  const art = articledPiece(move.piece);
  const facts: string[] = [`${side} juegan ${move.san}: ${art} pasa de ${move.from} a ${move.to}`];

  if (move.captured) {
    facts.push(`y captura ${articledPiece(move.captured)}`);
  }
  if (move.flags.includes("k") || move.flags.includes("q")) {
    facts.push("enrocando, con lo que el rey sale del centro y la torre entra en juego");
  }
  if (move.flags.includes("e")) {
    facts.push("al paso");
  }
  if (move.promotion) {
    facts.push(`y corona a ${pieceName(move.promotion)}`);
  }
  if (chess.isCheckmate()) {
    facts.push("dando jaque mate");
  } else if (chess.inCheck()) {
    facts.push("dando jaque al rey rival");
  }

  return `${facts.join(", ")}.`;
}

function exploration(before: Chess, move: Move): string {
  const legal = before.moves({ verbose: true });
  const fromSameSquare = legal.filter((candidate) => candidate.from === move.from);
  const captures = legal.filter((candidate) => candidate.captured);
  const checks = legal.filter((candidate) => candidate.san.includes("+") || candidate.san.includes("#"));

  const parts = [`Había ${legal.length} jugadas legales`];
  if (fromSameSquare.length > 1) {
    parts.push(`de las cuales ${fromSameSquare.length} salían de ${move.from}`);
  }
  if (captures.length > 0) {
    parts.push(`${captures.length} capturaban material`);
  }
  if (checks.length > 0) {
    parts.push(`${checks.length} daban jaque`);
  }
  return `${parts.join("; ")}. Se elige ${move.san} y se descartan las demás.`;
}

function investigation(chess: Chess, move: Move): string {
  if (chess.isCheckmate()) {
    return "La investigación termina aquí: el rey rival no tiene ninguna respuesta legal.";
  }
  if (chess.isStalemate()) {
    return "La posición queda en tablas por ahogado: el rival no está en jaque pero tampoco tiene jugada legal.";
  }

  const attacked = attacks(chess, move).slice(0, 3);
  const replyCount = chess.moves().length;
  const found =
    attacked.length > 0
      ? `desde ${move.to} ataca ${list(attacked.map((item) => to(item.text)))}`
      : `desde ${move.to} no ataca ninguna pieza`;
  return `${found}; el rival dispone de ${replyCount} ${replyCount === 1 ? "respuesta" : "respuestas"}.`;
}

function verification(chess: Chess, move: Move): string {
  if (chess.isCheckmate()) {
    return "Verificado: la jugada es terminal, no existe defensa.";
  }
  if (chess.isDraw() || chess.isStalemate()) {
    return "Verificado: la posición es de tablas, la partida no continúa.";
  }
  const check = chess.inCheck() ? " Es jaque: el rival tiene que responder a él antes que a nada." : "";
  switch (safety(chess, move)) {
    case "libre":
      return `Ninguna pieza rival puede capturar en ${move.to}.${check}`;
    case "defendida":
      return `El rival puede capturar en ${move.to}, pero la casilla está defendida y se recaptura.${check}`;
    case "cambio":
      return `Cuidado: en ${move.to} puede capturar una pieza de menos valor. Puede ser un cambio, una entrega o un despiste: compruébalo.${check}`;
    case "expuesta":
      return `Cuidado: el rival puede capturar en ${move.to} y la casilla no está defendida. Puede ser un cambio, una entrega o un despiste: compruébalo.${check}`;
  }
}

/**
 * Extrae una idea concreta para una jugada si el texto de la lección la menciona.
 */
export function extractMoveIdea(san: string, contextText?: string): string | null {
  if (!contextText) return null;
  const escaped = san.replace(/[+*]/g, "");
  const isPawnMove = /^[a-h][1-8]$/.test(escaped);

  // Para peones simples (ej. e4, d5), exigir número de jugada (1.e4, ...e5) para evitar confundir con casillas
  const regexStr = isPawnMove
    ? `(?:^|[\\s(\\[])(?:\\d+\\.{1,3}|\\.{3}|jugada\\s+)${escaped}(?=[.,;:\\s)\\]]|$)`
    : `(?:^|[\\s(\\[])(?:\\d+\\.{1,3})?(?:\\.{3})?${escaped}(?=[.,;:\\s)\\]]|$)`;

  const pattern = new RegExp(regexStr);
  const sentences = contextText.split(/(?<=[.;])\s+/);
  for (const s of sentences) {
    if (pattern.test(s)) {
      return s.trim();
    }
  }
  return null;
}

function inferMovePurpose(move: Move, chessAfter: Chess, contextNote?: string): string {
  const custom = extractMoveIdea(move.san, contextNote);
  if (custom) return custom;

  if (chessAfter.isCheckmate()) return "Jaque mate: el rey rival no tiene escapatoria.";
  if (move.flags.includes("k") || move.flags.includes("q")) {
    return "Pone el rey a resguardo y acerca la torre al centro.";
  }

  const attacked = attacks(chessAfter, move);
  const main = attacked.find((item) => item.winning) ?? attacked[0];
  const check = chessAfter.inCheck();
  const place = `en ${move.to}`;

  if (move.promotion) return `Corona el peón y lo cambia por ${indefinite(move.promotion)}.`;
  if (move.captured) {
    const recapture = chessAfter.moves({ verbose: true }).some((reply) => reply.to === move.to);
    const tail = check ? " con jaque" : recapture ? "; el rival puede recapturar" : " sin que el rival pueda recapturar";
    return `Captura ${articledPiece(move.captured)} ${place}${tail}.`;
  }
  if (check) {
    return main
      ? `Da jaque y ataca ${to(main.text)}.`
      : "Da jaque: el rival tiene que responder a él antes que a nada.";
  }

  const pinned = pin(chessAfter, move);
  if (pinned) return `${pinned}.`;
  const attack = main ? ` y ataca ${to(main.text)}` : "";
  const home = move.color === "w" ? "1" : "8";
  const fromHome = move.from[1] === home;

  switch (move.piece) {
    case "p":
      if (CENTER.includes(move.to)) return `Ocupa el centro con el peón de ${move.to}${attack}.`;
      if (attack) return `Avanza el peón a ${move.to}${attack}.`;
      if (/^[cde][36]$/.test(move.to)) return `Sostiene el centro con el peón de ${move.to}.`;
      return `Avanza el peón a ${move.to} y gana espacio.`;
    case "n": {
      if (CENTER.includes(move.to)) return `Centraliza el caballo en ${move.to}${attack}.`;
      const central = CENTER.filter((square) => chessAfter.attackers(square, move.color).includes(move.to));
      const control = central.length > 0 ? ` y controla ${list(central)}` : "";
      return `${fromHome ? "Desarrolla" : "Lleva"} el caballo a ${move.to}${attack || control}.`;
    }
    case "b":
      if (fromHome && /^[bg][27]$/.test(move.to)) {
        return `Desarrolla el alfil en fianchetto${attack || ", en la gran diagonal"}.`;
      }
      return `${fromHome ? "Desarrolla" : "Lleva"} el alfil a ${move.to}${attack}.`;
    case "r": {
      const pawns = chessAfter
        .board()
        .flat()
        .filter((piece) => piece?.type === "p" && piece.square[0] === move.to[0]);
      const column = `la columna ${move.to[0]}`;
      if (attack) return `Lleva la torre a ${move.to}${attack}.`;
      if (pawns.length === 0) return `Pone la torre en ${column}, que está abierta.`;
      if (pawns.every((pawn) => pawn?.color !== move.color)) {
        return `Pone la torre en ${column}, sin peones propios que la tapen.`;
      }
      return `Lleva la torre a ${move.to}.`;
    }
    case "q":
      return `Lleva la dama a ${move.to}${attack}.`;
    case "k":
      return `Mueve el rey a ${move.to}.`;
  }
}

function deriveBoardAction(move: Move): string {
  if (move.flags.includes("k")) return "Enroque corto (O-O): el rey pasa a la columna g y la torre a la f.";
  if (move.flags.includes("q")) return "Enroque largo (O-O-O): el rey pasa a la columna c y la torre a la d.";
  const art = articledPiece(move.piece);
  const cap = move.captured ? `, capturando ${articledPiece(move.captured)}` : "";
  return `${art.charAt(0).toUpperCase() + art.slice(1)} pasa de ${move.from} a ${move.to}${cap}.`;
}

/** Solo hechos comprobados en el tablero. Vacío si la jugada no crea nada directo. */
function deriveTactics(after: Chess, move: Move): string[] {
  if (after.isCheckmate()) return ["Es mate."];
  const points: string[] = [];
  if (after.inCheck()) points.push("Pone en jaque al rey contrario.");
  const pinned = pin(after, move);
  if (pinned) points.push(`${pinned}.`);
  for (const { text, winning } of attacks(after, move).slice(0, 3)) {
    points.push(
      winning
        ? `Amenaza con capturar ${text}.`
        : `Presiona ${text}, que está ${text.startsWith("la ") ? "defendida" : "defendido"}.`,
    );
  }
  const exposed = safety(after, move);
  if (exposed === "expuesta" || exposed === "cambio") {
    points.push(`Queda a tiro: el rival puede capturar en ${move.to}.`);
  }
  return points;
}

/**
 * Construye la explicación de una jugada a partir del FEN anterior.
 * Devuelve null si la jugada no es legal en esa posición.
 */
export function explainMove(beforeFen: string, san: string, contextNote?: string): MoveExplanation | null {
  const before = new Chess(beforeFen);
  let move: Move;
  try {
    move = before.move(san);
  } catch {
    return null;
  }
  const after = new Chess(before.fen());

  const steps: ExplainStep[] = [
    { phase: "orientacion", label: PHASE_LABEL.orientacion, text: orientation(after, move) },
    { phase: "exploracion", label: PHASE_LABEL.exploracion, text: exploration(new Chess(move.before), move) },
    { phase: "investigacion", label: PHASE_LABEL.investigacion, text: investigation(after, move) },
    { phase: "verificacion", label: PHASE_LABEL.verificacion, text: verification(after, move) },
  ];

  return {
    san: move.san,
    from: move.from,
    to: move.to,
    side: move.color === "w" ? "blancas" : "negras",
    purpose: inferMovePurpose(move, after, contextNote),
    boardAction: deriveBoardAction(move),
    tactics: deriveTactics(after, move),
    steps,
  };
}
