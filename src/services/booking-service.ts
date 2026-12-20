// BookingService from the sequence diagram (docs/uml/sequence-diagram.png)

import { TABLES } from "@/data/tables";
import { Booking, confirm, cookingStartTime, isFree, OrderItem, Table } from "@/models/types";
import type { Draft } from "@/state/booking-context";
import { isAtLeastTwoHoursAhead, TIMES } from "@/utils/dates";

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

// Messages 8-11: create the booking and its pre-order, then send the pre-order to the kitchen.
// Returns the new booking, or an error message.
export function createBooking(
  draft: Draft,
  items: OrderItem[],
  number: number,
  bookings: Booking[],
  now: Date,
): { booking: Booking } | { error: string } {
  const table = TABLES.find((t) => t.number === draft.tableNumber);
  if (!table || !isFree(table, draft.date, draft.time, bookings)) {
    return { error: "Sorry, this table was just taken. Please choose another time." };
  }
  if (items.length > 0 && !isAtLeastTwoHoursAhead(draft.date, draft.time, now)) {
    return { error: "A pre-order must be made at least 2 hours before the booking." };
  }

  let booking: Booking = {
    id: `SRK-${number}`,
    customer: draft.customer,
    tableNumber: draft.tableNumber,
    date: draft.date,
    time: draft.time,
    guests: draft.guests,
    status: "requested",
  };
  if (items.length > 0) {
    booking.preOrder = { items };
  }
  booking = confirm(booking);

  sendPreOrderToKitchen(booking);
  return { booking };
}

// Message 11: in the MVP the "kitchen" is the console
export function sendPreOrderToKitchen(booking: Booking): void {
  if (!booking.preOrder) return;
  const lines = booking.preOrder.items.map((item) => `  ${item.quantity} x ${item.menuItem.name}`);
  console.log(
    `[Kitchen] ${booking.id}: ${booking.date} ${booking.time}, table ${booking.tableNumber}\n` +
      lines.join("\n") +
      `\n  Start cooking at ${cookingStartTime(booking.preOrder, booking.time)}`,
  );
}
