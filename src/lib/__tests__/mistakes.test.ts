import { Chess } from "chess.js";
import { expect, it } from "vitest";
import { parseInfo } from "../analysis";
import { dueDrills, drillKey, mistakeDrills, solves, todaySession } from "../drills";
import { MAX_MISTAKES, mistakeKey, parseMistake, type Mistake } from "../mistakes";
import { EMPTY, parseProgress, withFailed, withMistakes, withoutMistake, withSolved } from "../progress";

const TODAY = "2026-12-23";
const chess = new Chess();
chess.move("f3");
chess.move("e5");
const mistake: Mistake = {
  fen: chess.fen(),
  played: "g4",
  answer: "e4",
  accepts: ["d4"],
  previous: { from: "e7", to: "e5", san: "e5" },
  rival: "Novato",
  date: TODAY,
};
const key = mistakeKey(mistake);

it("un error pasa a ser un ejercicio que toca hoy, por delante de los demás", () => {
  const first = todaySession(EMPTY, TODAY)[0]!;
  const failed = withFailed(EMPTY, first.chapterId, drillKey(first), TODAY);
  const state = withMistakes(withFailed(failed, first.chapterId, drillKey(first), TODAY), [mistake], TODAY);
  const [drill, second] = dueDrills(state, TODAY);
  expect(drillKey(drill!)).toBe(key);
  expect(drill!.label).toBe("jugada 2");
  expect(drill!.note).toContain("jugaste g4");
  expect(second).toEqual(first);
});

it("acepta la mejor jugada y las que casi la igualan", () => {
  const [drill] = mistakeDrills(withMistakes(EMPTY, [mistake], TODAY));
  expect(["e4", "d4", "g4", "a3"].map((san) => solves(drill!, san))).toEqual([true, true, false, false]);
});

it("resolverlo lo aleja y quitarlo lo borra del todo", () => {
  const added = withMistakes(EMPTY, [mistake], TODAY);
  const [drill] = mistakeDrills(added);
  const solved = withSolved(added, drill!.chapterId, key, true, TODAY);
  expect(dueDrills(solved, TODAY)).toEqual([]);
  expect(dueDrills(solved, "2026-12-26")).toHaveLength(1);
  const removed = withoutMistake(solved, key);
  expect(removed.mistakes).toEqual({});
  expect(removed.cards[key]).toBeUndefined();
});

it("viaja en la copia de seguridad y descarta errores manipulados", () => {
  const state = withMistakes(EMPTY, [mistake], TODAY);
  expect(parseProgress(JSON.stringify(state), TODAY)).toEqual(state);
  expect(parseMistake({ ...mistake, answer: "Qh5" })).toBeNull();
  expect(parseMistake({ ...mistake, fen: "nada" })).toBeNull();
  expect(parseMistake(null)).toBeNull();
  expect(parseProgress('{"chapters":{}}', TODAY)?.mistakes).toEqual({});
});

it("al llegar al límite se quitan los más antiguos", () => {
  const many = Array.from({ length: MAX_MISTAKES + 2 }, (_, i) => ({ ...mistake, fen: `${i}` }));
  const state = withMistakes(EMPTY, many, TODAY);
  expect(Object.keys(state.mistakes)).toHaveLength(MAX_MISTAKES);
  expect(state.mistakes[mistakeKey({ fen: "0" })]).toBeUndefined();
  expect(state.cards[mistakeKey({ fen: "0" })]).toBeUndefined();
});

it("lee el puesto de cada jugada cuando el motor da varias", () => {
  expect(parseInfo("info depth 14 seldepth 20 multipv 3 score cp 12 nodes 5 pv e2e4 e7e5", "w")?.rank).toBe(3);
  expect(parseInfo("info depth 14 score cp 12 pv e2e4", "w")?.rank).toBe(1);
});
