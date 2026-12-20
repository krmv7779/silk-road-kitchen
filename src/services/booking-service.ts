// BookingService from the sequence diagram (docs/uml/sequence-diagram.png)

import { TABLES } from "@/data/tables";
import { Booking, isFree, Table } from "@/models/types";
import { TIMES } from "@/utils/dates";

// Messages 2-3: ask every table with enough seats if it is free.
// The smallest free table is returned, or null if none is free.
export function findFreeTable(date: string, time: string, guests: number, bookings: Booking[]): Table | null {
  const bigEnough = TABLES.filter((t) => t.seats >= guests).sort((a, b) => a.seats - b.seats);
  for (const table of bigEnough) {
    if (isFree(table, date, time, bookings)) {
      return table;
    }
  }
  return null;
}

// Message 4b: up to 3 other times on the same day with a free table, nearest first.
export function suggestOtherTimes(
  date: string,
  time: string,
  guests: number,
  bookings: Booking[],
  allowed: (t: string) => boolean,
): string[] {
  const index = TIMES.indexOf(time);
  const others = TIMES.filter((t) => t !== time && allowed(t)).sort(
    (a, b) => Math.abs(TIMES.indexOf(a) - index) - Math.abs(TIMES.indexOf(b) - index),
  );
  return others.filter((t) => findFreeTable(date, t, guests, bookings) !== null).slice(0, 3);
}
