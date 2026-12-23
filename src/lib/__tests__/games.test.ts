import { afterEach, expect, it, vi } from "vitest";
import { fetchGames, loadGames, MAX_GAMES, parsePgn, playersOf, sideOf, type ImportedGame } from "../games";
import { fullRepertoire, reviewGame } from "../repertoire";

const LICHESS = `[Event "Rated blitz game"]
[Site "https://lichess.org/abcdefgh"]
[Date "2026.12.01"]
[White "Ana"]
[Black "Beto"]
[Result "1-0"]
[UTCDate "2026.12.01"]
[Variant "Standard"]
[ECO "C50"]

1. e4 { [%eval 0.18] [%clk 0:03:00] } 1... e5 { [%clk 0:03:00] } 2. Nf3 Nc6 3. Bc4 Bc5 4. h4?! { (0.00) } (4. c3 Nf6) 4... Nf6 1-0


[Event "Casual Chess960 game"]
[Site "https://lichess.org/zzzzzzzz"]
[White "Ana"]
[Black "Carla"]
[Result "0-1"]
[Variant "Chess960"]
[SetUp "1"]
[FEN "bnrbkrqn/pppppppp/8/8/8/8/PPPPPPPP/BNRBKRQN w KQkq - 0 1"]

1. e4 e5 0-1`;

const CHESSCOM = `[Event "Live Chess"]
[Site "Chess.com"]
[Date "2026.12.02"]
[Round "-"]
[White "Dora"]
[Black "ana"]
[Result "1/2-1/2"]
[Link "https://www.chess.com/game/live/1"]

1. e4 {[%clk 0:09:59.9]} 1... c6 {[%clk 0:09:58]} 2. d4 {[%clk 0:09:55]} 2... d5 {[%clk 0:09:50]} 1/2-1/2`;

const game = (line: string): ImportedGame => ({
  white: "Ana",
  black: "Beto",
  result: "*",
  date: "",
  url: "",
  moves: line.split(" "),
});

const review = (line: string, side: "white" | "black") => reviewGame(game(line), side, fullRepertoire(side));

afterEach(() => vi.unstubAllGlobals());

it("lee varias partidas con relojes, comentarios y variantes, y aparta el ajedrez 960", () => {
  const { games, skipped } = parsePgn(`${LICHESS}\r\n\r\n${CHESSCOM}`);
  expect(skipped).toBe(1);
  expect(games).toHaveLength(2);
  expect(games[0]).toEqual({
    white: "Ana",
    black: "Beto",
    result: "1-0",
    date: "2026.12.01",
    url: "https://lichess.org/abcdefgh",
    moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "h4", "Nf6"],
  });
  expect(games[1]?.url).toBe("https://www.chess.com/game/live/1");
  expect(parsePgn("esto no es una partida").games).toEqual([]);
});

it("reconoce al jugador sin mirar mayúsculas", () => {
  const { games } = parsePgn(`${LICHESS}\n\n${CHESSCOM}`);
  expect(playersOf(games)).toHaveLength(4);
  expect(games.map((item) => sideOf(item, "ANA"))).toEqual(["white", "black"]);
  expect(sideOf(games[0]!, "Zoe")).toBeNull();
});

it("encuentra la jugada en la que te sales tú", () => {
  const result = review("e4 e5 Nf3 Nc6 Bc4 Bc5 h4 Nf6", "white");
  expect(result).toMatchObject({ outcome: "you", ply: 6, bookPlies: 6, played: "h4" });
  expect(result.expected.map((move) => move.san)).toContain("c3");
});

it("distingue cuando se sale el rival", () => {
  expect(review("e4 a5 d4", "white")).toMatchObject({ outcome: "rival", ply: 1, played: "a5" });
});

it("una transposición que vuelve al curso no cuenta como salida", () => {
  // La India de Rey con las negras moviendo primero ...g6 y luego ...Nf6.
  const direct = review("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5", "black");
  const other = review("d4 g6 c4 Bg7 Nc3 Nf6 e4 d6 Nf3 O-O Be2 e5", "black");
  expect(other.bookPlies).toBe(direct.bookPlies);
  expect(other.fen.split(" ").slice(0, 4)).toEqual(direct.fen.split(" ").slice(0, 4));
});

it("pide a Lichess solo ajedrez normal y codifica el usuario", async () => {
  const fetch = vi.fn(async () => new Response(LICHESS));
  vi.stubGlobal("fetch", fetch);
  expect(await fetchGames("lichess", " a/b ")).toBe(LICHESS);
  const [url] = fetch.mock.calls[0] as unknown as [string];
  expect(url).toContain("https://lichess.org/api/games/user/a%2Fb?max=50&perfType=");
});

it("de Chess.com toma los meses recientes y descarta otras modalidades", async () => {
  const answers: Record<string, unknown> = {
    "https://api.chess.com/pub/player/ana/games/archives": {
      archives: ["https://api.chess.com/pub/player/ana/games/2026/11", "https://api.chess.com/pub/player/ana/games/2026/12"],
    },
    "https://api.chess.com/pub/player/ana/games/2026/12": {
      games: [
        { pgn: "vieja", rules: "chess" },
        { pgn: "loca", rules: "crazyhouse" },
        { pgn: "nueva", rules: "chess" },
      ],
    },
    "https://api.chess.com/pub/player/ana/games/2026/11": { games: [{ pgn: "noviembre", rules: "chess" }] },
  };
  vi.stubGlobal("fetch", async (url: string) => new Response(JSON.stringify(answers[url])));
  expect(await fetchGames("chesscom", "Ana")).toBe("nueva\n\nvieja\n\nnoviembre");
});

it("explica los fallos de la descarga", async () => {
  vi.stubGlobal("fetch", async () => new Response("", { status: 404 }));
  await expect(fetchGames("lichess", "nadie")).rejects.toThrow("Comprueba el nombre");
  vi.stubGlobal("fetch", async () => {
    throw new TypeError("Failed to fetch");
  });
  await expect(fetchGames("chesscom", "ana")).rejects.toThrow("PGN");
});

it("deja de leer al llegar al límite y dice cuántas quedan", () => {
  const { games, left } = parsePgn(Array(MAX_GAMES + 3).fill('[Event "x"]\n\n1. e4 e5 *').join("\n\n"));
  expect(games).toHaveLength(MAX_GAMES);
  expect(left).toBe(3);
});

it("descarta partidas guardadas con enlaces o jugadas raras", () => {
  const good = { ...game("e4 e5"), url: "https://lichess.org/abcdefgh" };
  const stored = [good, { ...good, url: "javascript:alert(1)" }, { ...good, moves: [1] }];
  vi.stubGlobal("localStorage", { getItem: () => JSON.stringify({ player: "Ana", games: stored }) });
  expect(loadGames()?.games).toEqual([good]);
});
