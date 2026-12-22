import { expect, it } from "vitest";
import { formatClock, gameFromHistory, gameResult } from "../game";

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
