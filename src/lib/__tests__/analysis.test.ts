import { describe, expect, it } from "vitest";
import { centipawnLoss, classifyLoss, formatScore, parseInfo } from "../analysis";

describe("parseInfo", () => {
  it("pasa la puntuación al punto de vista de las blancas", () => {
    const line = "info depth 14 seldepth 20 multipv 1 score cp 35 nodes 1 pv e7e5 g1f3";
    expect(parseInfo(line, "w")?.score).toEqual({ cp: 35, mate: null });
    expect(parseInfo(line, "b")?.score).toEqual({ cp: -35, mate: null });
    expect(parseInfo(line, "b")?.pv[0]).toBe("e7e5");
  });

  it("entiende los mates", () => {
    expect(parseInfo("info depth 5 score mate 2 pv h5f7", "w")?.score.mate).toBe(2);
    expect(parseInfo("info depth 5 score mate -2 pv h5f7", "w")?.score.cp).toBeLessThan(0);
  });

  it("descarta cotas y líneas sin evaluación", () => {
    expect(parseInfo("info depth 5 score cp 10 lowerbound pv e2e4", "w")).toBeNull();
    expect(parseInfo("info string NNUE", "w")).toBeNull();
    expect(parseInfo("bestmove e2e4", "w")).toBeNull();
  });
});

describe("centipawnLoss", () => {
  const score = (cp: number) => ({ cp, mate: null });

  it("mide la pérdida desde el bando que ha movido", () => {
    expect(centipawnLoss(score(40), score(-860), "w")).toBe(900);
    expect(centipawnLoss(score(40), score(-860), "b")).toBe(0);
  });

  it("no penaliza seguir ganando por menos", () => {
    expect(centipawnLoss(score(3000), score(1500), "w")).toBe(0);
  });
});

describe("classifyLoss", () => {
  it("marca como error grave colgar una pieza", () => {
    expect(classifyLoss(900, false)).toBe("BLUNDER");
  });

  it("la jugada del motor siempre es la mejor", () => {
    expect(classifyLoss(40, true)).toBe("BEST");
  });
});

it("formatScore", () => {
  expect(formatScore({ cp: 63, mate: null })).toBe("+0.63");
  expect(formatScore({ cp: -13, mate: null })).toBe("-0.13");
  expect(formatScore({ cp: -1000, mate: -3 })).toBe("-M3");
});
