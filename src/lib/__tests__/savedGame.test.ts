import { expect, it } from "vitest";
import { parseGame } from "../savedGame";

const game = {
  mode: "bots",
  botId: "bot-01",
  side: "white",
  minutes: 10,
  history: ["e4", "e5"],
  clocks: { w: 590, b: 580 },
};
const parse = (changes: object) => parseGame(JSON.stringify({ ...game, ...changes }));

it("recupera una partida a medias", () => {
  expect(parse({})).toEqual(game);
});

it("no recupera una partida terminada, sin tiempo o con jugadas imposibles", () => {
  expect(parse({ history: ["f3", "e5", "g4", "Qh4#"] })).toBeNull();
  expect(parse({ clocks: { w: 0, b: 580 } })).toBeNull();
  expect(parse({ history: ["e4", "e4"] })).toBeNull();
  expect(parse({ history: [1] })).toBeNull();
});

it("ignora datos ausentes o corruptos", () => {
  expect(parseGame(null)).toBeNull();
  expect(parseGame("{")).toBeNull();
  expect(parse({ mode: "tabs" })).toBeNull();
  expect(parse({ clocks: null })).toBeNull();
});
