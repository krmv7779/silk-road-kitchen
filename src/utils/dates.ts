// Dates are kept as "YYYY-MM-DD" and times as "HH:MM".

export const TIMES = ["12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00"];

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function pad(n: number): string {
  return n < 10 ? "0" + n : String(n);
}

export function toDateString(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

// "2026-12-25" + "19:00" -> a Date object in local time
export function slotToDate(date: string, time: string): Date {
  const [y, m, d] = date.split("-").map(Number);
  const [h, min] = time.split(":").map(Number);
  return new Date(y, m - 1, d, h, min);
}

// The next 7 days, starting today
export function nextDays(now: Date, count = 7): string[] {
  const days: string[] = [];
  for (let i = 0; i < count; i++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
    days.push(toDateString(d));
  }
  return days;
}

// "Fri 25 Dec"
export function formatDay(date: string): string {
  const d = slotToDate(date, "00:00");
  return `${WEEKDAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}`;
}

// "Today", "Tomorrow" or "Fri 25 Dec"
export function dayLabel(date: string, now: Date): string {
  const today = toDateString(now);
  const tomorrow = toDateString(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1));
  if (date === today) return "Today";
  if (date === tomorrow) return "Tomorrow";
  return formatDay(date);
}

// Malika needs pre-orders at least 2 hours before the booking
export function isAtLeastTwoHoursAhead(date: string, time: string, now: Date): boolean {
  const twoHours = 2 * 60 * 60 * 1000;
  return slotToDate(date, time).getTime() - now.getTime() >= twoHours;
}

// "19:00" minus 60 minutes -> "18:00"
export function minusMinutes(time: string, minutes: number): string {
  const [h, m] = time.split(":").map(Number);
  let total = h * 60 + m - minutes;
  if (total < 0) total += 24 * 60;
  return `${pad(Math.floor(total / 60))}:${pad(total % 60)}`;
}

// The first of the next 7 days with this weekday (0 = Sunday, 6 = Saturday)
export function nextWeekday(now: Date, weekday: number): string {
  for (let i = 0; i < 7; i++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
    if (d.getDay() === weekday) return toDateString(d);
  }
  return toDateString(now);
}
