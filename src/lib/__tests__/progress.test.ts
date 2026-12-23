import { expect, test } from "vitest";
import { parseProgress } from "../progress";

test("el progreso de los cursos renombrados se conserva", () => {
  const saved = JSON.stringify({
    chapters: { "dutch-gotham-1": { solved: ["dutch-gotham-1-0"] }, "gotham-gambit-2": {}, "vienna-1": {} },
  });
  const chapters = parseProgress(saved, "2026-12-22")?.chapters ?? {};
  expect(Object.keys(chapters)).toEqual(["dutch-ilyin-zhenevsky-1", "petroff-2", "vienna-1"]);
  expect(chapters["dutch-ilyin-zhenevsky-1"]?.solved).toEqual(["dutch-ilyin-zhenevsky-1-0"]);
});

test("una copia manipulada no cambia el prototipo ni la meta", () => {
  const progress = parseProgress('{"chapters":{"__proto__":{"studied":true}},"cards":{},"goal":1e9}', "2026-12-22")!;
  expect(Object.getPrototypeOf(progress.chapters)).toBe(Object.prototype);
  expect(progress.goal).toBe(10);
});
