import { expect, it } from "vitest";
import { COURSES, getCourse } from "../../data";
import { MAIN_LINE } from "../chess";
import {
  drillByKey,
  drillKey,
  drillsOf,
  dueDrills,
  failedDrills,
  filterDrills,
  newDrills,
  SESSION_SIZE,
  todaySession,
} from "../drills";
import { EMPTY, parseProgress, withFailed, withSolved, type ProgressState } from "../progress";

const TODAY = "2026-12-22";
const ALL = { category: "all", level: "all", courseId: null } as const;
const berlin = getCourse("ruy-lopez")!;
const drills = berlin.chapters.flatMap((chapter) => drillsOf(berlin, chapter));

it("entrena también las variantes que elige el rival, no las del propio alumno", () => {
  const names = new Set(drills.map((drill) => drill.lineName));
  expect(names.size).toBeGreaterThan(1);
  for (const course of COURSES) {
    for (const chapter of course.chapters) {
      const positions = drillsOf(course, chapter).map((drill) => drill.fen);
      expect(new Set(positions).size, chapter.id).toBe(positions.length);
    }
  }
  const london = getCourse("london")!;
  const second = drillsOf(london, london.chapters[1]!);
  // 5.Qc1 y 6.Qxb6 son opciones del blanco: se comentan, pero no se entrenan.
  expect(second.every((drill) => drill.lineName === MAIN_LINE)).toBe(true);
});

it("cada ejercicio se recupera por su clave", () => {
  for (const drill of drills) expect(drillByKey(drillKey(drill))).toBe(drill);
});

it("filtra por curso, tipo y nivel", () => {
  expect(filterDrills({ ...ALL, courseId: "ruy-lopez" }).every((d) => d.courseId === "ruy-lopez")).toBe(true);
  const black = filterDrills({ ...ALL, category: "black", level: "beginner" });
  expect(black.length).toBeGreaterThan(0);
  for (const drill of black) {
    const course = getCourse(drill.courseId)!;
    expect(course.category).toBe("black");
    expect(course.levels).toContain("beginner");
  }
});

it("sin progreso, la sesión propone la primera ruta", () => {
  const session = todaySession(EMPTY, TODAY);
  expect(session.length).toBeGreaterThan(0);
  expect(session.every((drill) => drill.courseId === "basics" || drill.courseId === "beginner-openings")).toBe(true);
});

it("la sesión pone primero lo pendiente y respeta el tamaño", () => {
  let state: ProgressState = EMPTY;
  for (const drill of drills.slice(0, 30)) state = withFailed(state, drill.chapterId, drillKey(drill), TODAY);
  expect(todaySession(state, TODAY)).toHaveLength(SESSION_SIZE);
  expect(dueDrills(state, TODAY)).toHaveLength(30);
  const first = drills[0]!;
  const solved = withSolved(state, first.chapterId, drillKey(first), true, TODAY);
  expect(failedDrills(solved)).toHaveLength(29);
});

it("lo resuelto sale de los nuevos y suma en el día", () => {
  const first = drills[0]!;
  const state = withSolved(EMPTY, first.chapterId, drillKey(first), true, TODAY);
  expect(state.days[TODAY]).toEqual({ done: 1, clean: 1 });
  expect(dueDrills(state, TODAY)).toHaveLength(0);
  expect(dueDrills(state, "2026-12-25")).toEqual([first]);
  const fresh = newDrills(state, 5);
  expect(fresh).toHaveLength(5);
  expect(fresh).not.toContain(first);
  expect(fresh.every((drill) => drill.courseId === "ruy-lopez")).toBe(true);
});

it("conserva el progreso anterior y lo pone a repasar", () => {
  const drill = drills[3]!;
  const old = {
    chapters: { [drill.chapterId]: { studied: true, solved: [drillKey(drill)] }, "gotham-gambit-1": { studied: true } },
  };
  const state = parseProgress(JSON.stringify(old), TODAY)!;
  expect(state.chapters["petroff-1"]?.studied).toBe(true);
  expect(state.chapters["gotham-gambit-1"]).toBeUndefined();
  expect(dueDrills(state, TODAY)).toEqual([drill]);
  expect(parseProgress(JSON.stringify(state), TODAY)).toEqual(state);
});

it("rechaza una copia que no es de progreso e ignora los datos dañados", () => {
  expect(parseProgress("hola", TODAY)).toBeNull();
  expect(parseProgress("[]", TODAY)).toBeNull();
  const damaged = {
    chapters: { a: null, b: { studied: "sí", solved: [1, "x"] } },
    cards: { x: { due: "mañana" } },
    days: { hoy: { done: 3 }, [TODAY]: { done: 2, clean: 9 } },
    goal: -4,
  };
  expect(parseProgress(JSON.stringify(damaged), TODAY)).toEqual({
    chapters: { b: { studied: false, solved: ["x"], failed: [] } },
    cards: { x: { box: 1, due: TODAY, lapses: 0 } },
    days: { [TODAY]: { done: 2, clean: 2 } },
    mistakes: {},
    goal: 10,
  });
});
