/** Repaso espaciado: cuándo vuelve a tocar cada ejercicio. Lógica pura, sin navegador. */

export interface ReviewCard {
  /** Escalón de repaso: cuanto más alto, más tarda en volver. */
  box: number;
  /** Día en que toca repasar, `AAAA-MM-DD`. */
  due: string;
  /** Veces que se ha fallado. */
  lapses: number;
}

export interface DayLog {
  /** Ejercicios contestados ese día. */
  done: number;
  /** De ellos, acertados a la primera y sin ayuda. */
  clean: number;
}

/** Días hasta el siguiente repaso en cada escalón. */
export const INTERVALS = [1, 3, 7, 16, 35, 90] as const;

export function dayKey(date: Date = new Date()): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

/** Suma días de calendario. A mediodía, para que el cambio de hora no salte de fecha. */
export function addDays(day: string, amount: number): string {
  const [year = 1970, month = 1, date = 1] = day.split("-").map(Number);
  return dayKey(new Date(year, month - 1, date + amount, 12));
}

export function isDue(card: ReviewCard | undefined, today: string): boolean {
  return card !== undefined && card.due <= today;
}

/** Tarjeta que resulta de resolver un ejercicio. `clean`: a la primera y sin ayuda. */
export function reviewed(card: ReviewCard | undefined, clean: boolean, today: string): ReviewCard {
  if (!clean) return { box: 0, due: addDays(today, INTERVALS[0]), lapses: card?.lapses ?? 0 };
  // Repetirlo antes de tiempo no lo aleja: solo cuenta el recuerdo tras la espera.
  if (card && !isDue(card, today)) return card;
  const box = card ? Math.min(card.box + 1, INTERVALS.length - 1) : 1;
  return { box, due: addDays(today, INTERVALS[box] ?? 1), lapses: card?.lapses ?? 0 };
}

/** Tarjeta que resulta de fallar o mirar la solución: vuelve a tocar hoy mismo. */
export function lapsed(card: ReviewCard | undefined, today: string): ReviewCard {
  return { box: 0, due: today, lapses: (card?.lapses ?? 0) + 1 };
}

/** Días seguidos entrenando. El de hoy todavía puede estar pendiente. */
export function streak(days: Record<string, DayLog>, today: string): number {
  let day = days[today]?.done ? today : addDays(today, -1);
  let count = 0;
  while (days[day]?.done) {
    count++;
    day = addDays(day, -1);
  }
  return count;
}

/** Porcentaje acertado a la primera en los últimos `span` días. Null si no hay datos. */
export function accuracy(days: Record<string, DayLog>, today: string, span: number): number | null {
  let done = 0;
  let clean = 0;
  for (let back = 0; back < span; back++) {
    const log = days[addDays(today, -back)];
    done += log?.done ?? 0;
    clean += log?.clean ?? 0;
  }
  return done === 0 ? null : Math.round((clean / done) * 100);
}
