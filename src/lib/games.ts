import { Chess } from "chess.js";
import type { Side } from "../data/types";

export interface ImportedGame {
  white: string;
  black: string;
  result: string;
  /** Fecha de la cabecera PGN, `AAAA.MM.DD`, o cadena vacía. */
  date: string;
  /** Enlace a la partida original, si la cabecera lo trae. */
  url: string;
  /** Primeras jugadas en notación SAN: las que hacen falta para comparar la apertura. */
  moves: string[];
}

/** Ninguna línea de los cursos es más larga. */
const MAX_PLIES = 60;
export const MAX_GAMES = 200;

const known = (value: string | undefined) => (value && !/^[?.]+$/.test(value) ? value : "");

/** Tamaño máximo de un archivo que se lee en el navegador. */
export const MAX_FILE_BYTES = 5_000_000;

/**
 * Lee un archivo PGN con una o varias partidas, hasta `MAX_GAMES`. Las que no se pueden leer, las de
 * otras modalidades y las que no empiezan en la posición inicial se cuentan en `skipped`; las que
 * quedan detrás del límite, en `left`.
 */
export function parsePgn(text: string): { games: ImportedGame[]; skipped: number; left: number } {
  const chunks = text
    .replace(/\r\n?/g, "\n")
    .split(/\n(?=\[Event\s)/)
    .map((chunk) => chunk.trim())
    .filter(Boolean);
  const games: ImportedGame[] = [];
  let skipped = 0;
  let read = 0;
  for (; read < chunks.length && games.length < MAX_GAMES; read++) {
    const game = readGame(chunks[read] as string);
    if (game) games.push(game);
    else skipped++;
  }
  return { games, skipped, left: chunks.length - read };
}

function readGame(pgn: string): ImportedGame | null {
  const chess = new Chess();
  try {
    chess.loadPgn(pgn);
  } catch {
    return null;
  }
  const headers = chess.getHeaders();
  const variant = headers.Variant ?? "Standard";
  if (headers.FEN || !/^(standard|chess)$/i.test(variant)) return null;
  const moves = chess.history().slice(0, MAX_PLIES);
  if (moves.length === 0) return null;
  const url = [headers.Link, headers.Site].find((value) => value && /^https:\/\//.test(value)) ?? "";
  return {
    white: known(headers.White ?? undefined),
    black: known(headers.Black ?? undefined),
    result: known(headers.Result ?? undefined) || "*",
    date: known(headers.UTCDate ?? undefined) || known(headers.Date ?? undefined),
    url,
    moves,
  };
}

const same = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();

/** Jugadores de las partidas, del que más aparece al que menos. */
export function playersOf(games: ImportedGame[]): string[] {
  const count = new Map<string, number>();
  for (const name of games.flatMap((game) => [game.white, game.black])) {
    if (name) count.set(name, (count.get(name) ?? 0) + 1);
  }
  return [...count].sort(([, a], [, b]) => b - a).map(([name]) => name);
}

export function sideOf(game: ImportedGame, player: string): Side | null {
  if (same(game.white, player)) return "white";
  return same(game.black, player) ? "black" : null;
}

export type GameSite = "lichess" | "chesscom";

/** Partidas que se piden al cargar por nombre de usuario. */
const FETCH_GAMES = 50;
/** Meses de Chess.com que se miran como mucho para reunirlas. */
const FETCH_MONTHS = 6;
const FETCH_TIMEOUT_MS = 30_000;

export class GameFetchError extends Error {}

async function request(url: string, accept: string): Promise<Response> {
  let response: Response;
  try {
    response = await fetch(url, {
      headers: { Accept: accept },
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
  } catch {
    throw new GameFetchError(
      "No se ha podido conectar. Prueba más tarde o descarga tus partidas en PGN y sube el archivo.",
    );
  }
  // Lichess contesta también 404 cuando toma al cliente por un rastreador.
  if (response.status === 404) {
    throw new GameFetchError(
      "Esa web no devuelve partidas de ese usuario. Comprueba el nombre; si está bien, descarga tu PGN y súbelo aquí.",
    );
  }
  if (response.status === 429) {
    throw new GameFetchError("La web pide esperar un minuto antes de volver a cargar partidas.");
  }
  if (!response.ok) throw new GameFetchError(`La web ha respondido con un error (${response.status}).`);
  return response;
}

/** Descarga en PGN las últimas partidas públicas de un usuario. */
export async function fetchGames(site: GameSite, username: string): Promise<string> {
  const user = encodeURIComponent(username.trim());
  if (site === "lichess") {
    const query = `max=${FETCH_GAMES}&perfType=ultraBullet,bullet,blitz,rapid,classical,correspondence`;
    const response = await request(
      `https://lichess.org/api/games/user/${user}?${query}`,
      "application/x-chess-pgn",
    );
    return response.text();
  }
  const base = `https://api.chess.com/pub/player/${user.toLowerCase()}/games`;
  const list = (await (await request(`${base}/archives`, "application/json")).json()) as {
    archives?: string[];
  };
  const months = (list.archives ?? []).slice(-FETCH_MONTHS).reverse();
  const pgns: string[] = [];
  // De uno en uno, como pide su documentación, y solo los meses que hagan falta.
  for (const month of months) {
    const [year, number] = month.split("/").slice(-2);
    const data = (await (await request(`${base}/${year}/${number}`, "application/json")).json()) as {
      games?: Array<{ pgn?: string; rules?: string }>;
    };
    for (const game of (data.games ?? []).reverse()) {
      if (game.pgn && game.rules === "chess") pgns.push(game.pgn);
    }
    if (pgns.length >= FETCH_GAMES) break;
  }
  return pgns.slice(0, FETCH_GAMES).join("\n\n");
}

const KEY = "nkchess.games.v1";

export interface SavedGames {
  player: string;
  games: ImportedGame[];
}

const isGame = (value: unknown): value is ImportedGame => {
  const game = value as ImportedGame | null;
  return (
    typeof game === "object" &&
    game !== null &&
    [game.white, game.black, game.result, game.date, game.url].every((text) => typeof text === "string") &&
    // Va a un enlace: solo direcciones web seguras.
    (game.url === "" || game.url.startsWith("https://")) &&
    Array.isArray(game.moves) &&
    game.moves.every((move) => typeof move === "string")
  );
};

export function loadGames(): SavedGames | null {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "null") as SavedGames | null;
    if (!saved || typeof saved.player !== "string" || !Array.isArray(saved.games)) return null;
    return { player: saved.player, games: saved.games.filter(isGame).slice(0, MAX_GAMES) };
  } catch {
    return null;
  }
}

export function saveGames(saved: SavedGames | null) {
  try {
    if (saved) localStorage.setItem(KEY, JSON.stringify(saved));
    else localStorage.removeItem(KEY);
  } catch {
    /* sin almacenamiento: las partidas se quedan en memoria */
  }
}
