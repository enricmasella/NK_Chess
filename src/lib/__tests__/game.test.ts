import { expect, it } from "vitest";
import { formatClock, gameFromHistory, gameResult, positionAt, toPgn, undoLength } from "../game";

const result = (line: string) => gameResult(gameFromHistory(line.split(" ")));

it("detecta el jaque mate y quién gana", () => {
  expect(result("f3 e5 g4 Qh4#")).toMatchObject({ winner: "b" });
  expect(result("e4 e5 Bc4 Nc6 Qh5 Nf6 Qxf7#")).toMatchObject({ winner: "w" });
});

it("detecta la triple repetición", () => {
  expect(result("Nf3 Nf6 Ng1 Ng8 Nf3 Nf6 Ng1")).toBeNull();
  expect(result("Nf3 Nf6 Ng1 Ng8 Nf3 Nf6 Ng1 Ng8")).toEqual({
    winner: null,
    reason: "Tablas por triple repetición",
  });
});

it("no termina una partida en curso", () => {
  expect(result("e4 e5")).toBeNull();
});

it("formatea el reloj sin mostrar cero antes de tiempo", () => {
  expect(formatClock(600)).toBe("10:00");
  expect(formatClock(0.4)).toBe("00:01");
  expect(formatClock(-3)).toBe("00:00");
});

it("reconstruye una posición anterior y su última jugada", () => {
  const { chess, lastMove } = positionAt(["e4", "e5", "Nf3"], 2);
  expect(chess.history()).toEqual(["e4", "e5"]);
  expect(lastMove).toEqual({ from: "e7", to: "e5" });
  expect(positionAt(["e4"], 0).lastMove).toBeNull();
});

it("deshace hasta antes de la última jugada propia", () => {
  expect(undoLength(["e4", "e5", "Nf3", "Nc6"], "w")).toBe(2);
  expect(undoLength(["e4", "e5", "Nf3"], "w")).toBe(2);
  expect(undoLength(["e4", "e5", "Nf3"], "b")).toBe(1);
  expect(undoLength(["e4"], "b")).toBeNull();
  expect(undoLength([], "w")).toBeNull();
});

it("exporta la partida en PGN con su resultado", () => {
  const history = ["f3", "e5", "g4", "Qh4#"];
  const players = { white: "Tú", black: "Stockfish 400" };
  const pgn = toPgn(history, players, gameResult(gameFromHistory(history)), new Date(2026, 11, 22));
  expect(pgn).toContain('[White "Tú"]');
  expect(pgn).toContain('[Date "2026.12.22"]');
  expect(pgn).toContain('[Result "0-1"]');
  expect(pgn).toMatch(/1\. f3 e5 2\. g4 Qh4# 0-1$/);
  expect(toPgn(["e4"], players, null, new Date())).toMatch(/1\. e4 \*$/);
});
