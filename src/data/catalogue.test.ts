import { Chess } from "chess.js";
import { describe, expect, it } from "vitest";
import { chapterDrills, parseLine } from "../lib/chess";
import { COURSES, getCourse, LEARNING_PATHS, searchCourses } from "./index";

const chapters = COURSES.flatMap((course) => course.chapters.map((chapter) => ({ course, chapter })));

it("no repite identificadores", () => {
  expect(new Set(COURSES.map((course) => course.id)).size).toBe(COURSES.length);
  expect(new Set(chapters.map(({ chapter }) => chapter.id)).size).toBe(chapters.length);
});

it("las rutas solo enlazan cursos que existen", () => {
  const missing = LEARNING_PATHS.flatMap((path) => path.courseIds.filter((id) => !getCourse(id)));
  expect(missing).toEqual([]);
});

it("todas las líneas y variantes son legales", () => {
  for (const { chapter } of chapters) {
    for (const line of [chapter.line, ...(chapter.alternatives ?? []).map((alt) => alt.line)]) {
      expect(() => parseLine(chapter.fen, line), `${chapter.id}: ${line}`).not.toThrow();
    }
  }
});

describe("ejercicios", () => {
  it("la respuesta es legal en su posición", () => {
    for (const { course, chapter } of chapters) {
      for (const drill of chapterDrills(course, chapter)) {
        expect(() => new Chess(drill.fen).move(drill.answer), chapter.id).not.toThrow();
      }
    }
  });

  it("el enunciado no revela la respuesta", () => {
    for (const { course, chapter } of chapters) {
      for (const drill of chapterDrills(course, chapter)) {
        expect(drill.label, chapter.id).toMatch(/^jugada \d+(\.\.\.)?$/);
      }
    }
  });

  it("entrenan siempre al bando del curso", () => {
    for (const { course, chapter } of chapters) {
      if (!course.side) continue;
      for (const drill of chapterDrills(course, chapter)) {
        expect(drill.fen.split(" ")[1], chapter.id).toBe(course.side === "white" ? "w" : "b");
      }
    }
  });
});

it("los diez mates terminan en mate", () => {
  const course = getCourse("common-checkmates")!;
  expect(course.chapters).toHaveLength(10);
  for (const chapter of course.chapters) {
    const last = parseLine(chapter.fen, chapter.line).at(-1)!;
    expect(new Chess(last.fen).isCheckmate(), chapter.title).toBe(true);
  }
});

it("busca sin tildes y con las palabras en cualquier orden", () => {
  const ids = (query: string) => searchCourses(query, "all").map((course) => course.id);
  expect(ids("dragon siciliana")).toContain("dragon");
  expect(ids("dragón")).toEqual(ids("dragon"));
  expect(ids("zzzz")).toEqual([]);
});
