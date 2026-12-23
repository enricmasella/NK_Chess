import { expect, it } from "vitest";
import { clocksAt, expire, join, newRoom, offerDraw, parseRoom, play, resign, turnOf, type Room } from "../multiplayer";

const start = (): Room => join(newRoom("NK-1234", "w", 5, 0), 0)!;

it("una sala solo admite un rival", () => {
  const room = start();
  expect(room.status).toBe("active");
  expect(join(room, 0)).toBeNull();
});

it("no se puede jugar antes de que entre el rival", () => {
  const room = newRoom("NK-1234", "w", 5, 0);
  expect(play(room, "w", "e4", 0).history).toEqual([]);
});

it("cada jugador mueve solo en su turno", () => {
  let room = play(start(), "b", "e4", 1000);
  expect(room.history).toEqual([]);
  room = play(room, "w", "e4", 1000);
  expect(room.history).toEqual(["e4"]);
  expect(play(room, "w", "d4", 2000).history).toEqual(["e4"]);
  room = play(room, "b", "e5", 2000);
  expect(room.history).toEqual(["e4", "e5"]);
  expect(turnOf(room)).toBe("w");
});

it("ignora jugadas ilegales", () => {
  expect(play(start(), "w", "Ke2", 0).history).toEqual([]);
});

it("descuenta tiempo solo a quien le toca", () => {
  const room = play(start(), "w", "e4", 10_000);
  expect(room.clocks).toEqual({ w: 290, b: 300 });
  expect(clocksAt(room, 25_000)).toEqual({ w: 290, b: 285 });
});

it("quien agota el tiempo pierde", () => {
  const room = expire(start(), 300_000);
  expect(room).toMatchObject({ status: "finished", winner: "b" });
  expect(play(start(), "w", "e4", 300_001)).toMatchObject({ status: "finished", winner: "b" });
});

it("termina con el jaque mate", () => {
  let room = start();
  for (const [side, san] of [["w", "f3"], ["b", "e5"], ["w", "g4"], ["b", "Qh4#"]] as const) {
    room = play(room, side, san, 0);
  }
  expect(room).toMatchObject({ status: "finished", winner: "b" });
});

it("las tablas necesitan el acuerdo de los dos", () => {
  const offered = offerDraw(start(), "w", 0);
  expect(offerDraw(offered, "w", 0).status).toBe("active");
  expect(offerDraw(offered, "b", 0)).toMatchObject({ status: "finished", winner: null });
});

it("mover rechaza la oferta del rival", () => {
  const offered = offerDraw(start(), "b", 0);
  expect(play(offered, "w", "e4", 0).drawOffer).toBeNull();
});

it("rendirse da la victoria al rival", () => {
  expect(resign(start(), "w", 0)).toMatchObject({ status: "finished", winner: "b" });
});

it("lee una sala guardada y descarta la que no cuadra", () => {
  const room = play(start(), "w", "e4", 1000);
  const read = (changes: object) => parseRoom(JSON.stringify({ ...room, ...changes }));
  expect(read({})).toEqual(room);
  expect(read({ lastMove: { from: "zz", to: 3 } })?.lastMove).toEqual({ from: "e2", to: "e4" });
  expect(read({ history: ["e5"] })).toBeNull();
  expect(read({ clocks: { w: "300", b: 300 } })).toBeNull();
  expect(read({ status: "otra" })).toBeNull();
  expect(parseRoom("null")).toBeNull();
});
