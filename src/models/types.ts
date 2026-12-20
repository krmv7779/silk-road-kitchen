// Types follow the class diagram in docs/uml/class-diagram.png

import { minusMinutes } from "@/utils/dates";

export type MenuItem = {
  id: string;
  name: string;
  category: string;
  price: number; // UZS
  prepTime: number; // minutes
  emoji: string; // stands in for a photo
  description: string;
};

export type Customer = {
  name: string;
  phone: string;
};

export type Table = {
  number: number;
  seats: number;
};

export type BookingStatus = "requested" | "confirmed" | "cancelled";

export type Booking = {
  id: string; // confirmation number, for example "SRK-1001"
  customer: Customer;
  tableNumber: number;
  date: string; // "YYYY-MM-DD"
  time: string; // "HH:MM"
  guests: number;
  status: BookingStatus;
  preOrder?: PreOrder; // at most one
};

// Table.isFree(date, time) from the class diagram
export function isFree(table: Table, date: string, time: string, bookings: Booking[]): boolean {
  return !bookings.some(
    (b) => b.tableNumber === table.number && b.date === date && b.time === time && b.status !== "cancelled",
  );
}

// Booking.confirm() and Booking.cancel() from the class diagram
export function confirm(booking: Booking): Booking {
  return { ...booking, status: "confirmed" };
}

export function cancel(booking: Booking): Booking {
  return { ...booking, status: "cancelled" };
}

export type OrderItem = {
  menuItem: MenuItem;
  quantity: number;
};

// A PreOrder belongs to one Booking (composition): it is stored inside the booking.
export type PreOrder = {
  items: OrderItem[]; // one or more
};

// OrderItem.subtotal()
export function subtotal(item: OrderItem): number {
  return item.menuItem.price * item.quantity;
}

// PreOrder.total()
export function total(preOrder: PreOrder): number {
  return preOrder.items.reduce((sum, item) => sum + subtotal(item), 0);
}

// PreOrder.cookingStartTime(): booking time minus the longest preparation time
export function cookingStartTime(preOrder: PreOrder, bookingTime: string): string {
  const longest = Math.max(0, ...preOrder.items.map((item) => item.menuItem.prepTime));
  return minusMinutes(bookingTime, longest);
}
