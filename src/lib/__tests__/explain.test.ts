import { Chess } from "chess.js";
import { expect, it } from "vitest";
import { explainMove } from "../explain";

/** Explica la última jugada de una línea. */
const explain = (line: string, fen?: string) => {
  const chess = new Chess(fen);
  const moves = line.split(" ");
  for (const san of moves.slice(0, -1)) chess.move(san);
  return explainMove(chess.fen(), moves.at(-1) as string)!;
};

it("dice qué pieza ataca la jugada", () => {
  const knight = explain("e4 e5 Nf3");
  expect(knight.purpose).toBe("Desarrolla el caballo a f3 y ataca al peón de e5.");
  expect(knight.tactics).toEqual(["Amenaza con capturar el peón de e5."]);
});

it("distingue una amenaza de una pieza defendida", () => {
  expect(explain("e4 e5 Nf3 Nc6 Bb5").tactics).toContain("Presiona el caballo de c6, que está defendido.");
});

it("solo habla de clavada cuando la hay", () => {
  expect(explain("d4 d5 c4 e6 Nc3 Nf6 Bg5").purpose).toBe("Clava el caballo de f6 contra la dama.");
  expect(explain("d4 d5 Bg5").purpose).not.toContain("Clava");
  expect(explain("e4 e5 Nf3 d6 Bb5+").purpose).toContain("Da jaque");
  expect(explain("e4 e5 Nf3 d6 d4 Nc6 Bb5").purpose).toBe("Clava el caballo de c6 contra el rey.");
});

it("avisa si la pieza queda a tiro", () => {
  const queen = explain("e4 d5 Qg4");
  expect(queen.tactics).toContain("Queda a tiro: el rival puede capturar en g4.");
});

it("no llama gambito a cualquier avance del peón f", () => {
  expect(explain("e4 e5 Nc3 Nf6 f4").purpose).toBe("Avanza el peón a f4 y ataca al peón de e5.");
  expect(explain("f4").purpose).toBe("Avanza el peón a f4 y gana espacio.");
});

it("explica capturas, enroque, coronación y mate", () => {
  expect(explain("e4 d5 exd5").purpose).toBe("Captura el peón en d5; el rival puede recapturar.");
  expect(explain("O-O", "4k3/8/8/8/8/8/8/4K2R w K - 0 1").purpose).toContain("Pone el rey a resguardo");
  expect(explain("a8=N", "8/P6k/8/8/8/8/8/4K3 w - - 0 1").purpose).toBe("Corona el peón y lo cambia por un caballo.");
  expect(explain("f3 e5 g4 Qh4#").purpose).toContain("Jaque mate");
});
