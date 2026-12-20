import { TABLES } from "@/data/tables";
import { Booking } from "@/models/types";
import { nextWeekday } from "@/utils/dates";

// Bookings of other guests. On the coming Saturday at 20:00 every table with
// 3 or more seats is taken, so we can test the "no free table" case.
export function makeSampleBookings(now: Date): Booking[] {
  const saturday = nextWeekday(now, 6);
  return TABLES.filter((t) => t.seats >= 3).map((t, i) => ({
    id: `SRK-${900 + i}`,
    customer: { name: "Other guest", phone: "+998900000000" },
    tableNumber: t.number,
    date: saturday,
    time: "20:00",
    guests: t.seats,
    status: "confirmed",
  }));
}
