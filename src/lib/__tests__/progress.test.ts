import { expect, test } from "vitest";
import { renameCourses } from "../progress";

test("el progreso de los cursos renombrados se conserva", () => {
  const saved = JSON.stringify({
    chapters: { "dutch-gotham-1": { solved: ["dutch-gotham-1-0"] }, "gotham-gambit-2": {}, "vienna-1": {} },
  });
  expect(JSON.parse(renameCourses(saved))).toEqual({
    chapters: {
      "dutch-ilyin-zhenevsky-1": { solved: ["dutch-ilyin-zhenevsky-1-0"] },
      "petroff-2": {},
      "vienna-1": {},
    },
  });
});
