import { expect, it } from "vitest";
import { accuracy, addDays, dayKey, INTERVALS, isDue, lapsed, reviewed, streak } from "../schedule";

const TODAY = "2026-12-22";

it("suma días cruzando meses, años y cambios de hora", () => {
  expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
  expect(addDays("2028-02-28", 1)).toBe("2028-02-29");
  expect(addDays("2026-03-28", 2)).toBe("2026-03-30");
  expect(addDays("2026-10-24", 2)).toBe("2026-10-26");
  expect(dayKey(new Date(2026, 0, 5, 23, 59))).toBe("2026-01-05");
});

it("espacia cada vez más lo que se acierta a la primera", () => {
  let card = reviewed(undefined, true, TODAY);
  const waits = [card.due];
  for (let i = 0; i < 6; i++) {
    card = reviewed(card, true, card.due);
    waits.push(card.due);
  }
  const gaps = waits.map((due, i) => (Date.parse(due) - Date.parse(waits[i - 1] ?? TODAY)) / 86_400_000);
  expect(gaps).toEqual([3, 7, 16, 35, 90, 90, 90]);
  expect(card.box).toBe(INTERVALS.length - 1);
});

it("no aleja un ejercicio por repetirlo antes de tiempo", () => {
  const card = reviewed(undefined, true, TODAY);
  expect(reviewed(card, true, TODAY)).toBe(card);
});

it("lo fallado vuelve hoy y, ya resuelto, mañana", () => {
  const failed = lapsed({ box: 4, due: TODAY, lapses: 1 }, TODAY);
  expect(failed).toEqual({ box: 0, due: TODAY, lapses: 2 });
  expect(isDue(failed, TODAY)).toBe(true);
  expect(reviewed(failed, false, TODAY)).toEqual({ box: 0, due: "2026-12-23", lapses: 2 });
});

it("la racha aguanta si hoy aún no se ha entrenado", () => {
  const log = { done: 1, clean: 1 };
  const days = { "2026-12-19": log, "2026-12-20": log, "2026-12-21": log, "2026-12-17": log };
  expect(streak(days, TODAY)).toBe(3);
  expect(streak({ ...days, [TODAY]: log }, TODAY)).toBe(4);
  expect(streak(days, "2026-12-23")).toBe(0);
});

it("mide el acierto solo en el periodo pedido", () => {
  const days = { [TODAY]: { done: 4, clean: 3 }, "2026-11-01": { done: 10, clean: 0 } };
  expect(accuracy(days, TODAY, 30)).toBe(75);
  expect(accuracy({}, TODAY, 30)).toBeNull();
});
