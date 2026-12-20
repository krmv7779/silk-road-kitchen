import { createContext, ReactNode, useContext, useState } from "react";

import { makeSampleBookings } from "@/data/sample-bookings";
import { Booking, cancel, Customer, MenuItem, OrderItem } from "@/models/types";
import { createBooking } from "@/services/booking-service";

// The slot the guest has chosen on the Book a table screen
export type Draft = {
  date: string;
  time: string;
  guests: number;
  customer: Customer;
  tableNumber: number;
};

type BookingState = {
  draft: Draft | null;
  setDraft: (draft: Draft | null) => void;
  cart: OrderItem[]; // dishes chosen for the pre-order
  addToCart: (menuItem: MenuItem, quantity: number) => void;
  changeQuantity: (menuItemId: string, change: number) => void;
  myBookings: Booking[];
  allBookings: Booking[]; // other guests' bookings and mine, used to check free tables
  confirmBooking: () => { booking: Booking } | { error: string };
  cancelBooking: (id: string) => void;
};

const MAX_QUANTITY = 20;

const BookingContext = createContext<BookingState | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<Draft | null>(null);
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [myBookings, setMyBookings] = useState<Booking[]>([]);
  const [otherBookings] = useState<Booking[]>(() => makeSampleBookings(new Date()));
  const [nextNumber, setNextNumber] = useState(1001);

  const allBookings = [...otherBookings, ...myBookings];

  function addToCart(menuItem: MenuItem, quantity: number) {
    setCart((old) => {
      const found = old.find((item) => item.menuItem.id === menuItem.id);
      if (found) {
        return old.map((item) =>
          item.menuItem.id === menuItem.id
            ? { ...item, quantity: Math.min(MAX_QUANTITY, item.quantity + quantity) }
            : item,
        );
      }
      return [...old, { menuItem, quantity: Math.min(MAX_QUANTITY, quantity) }];
    });
  }

  // change is +1 or -1; a dish with quantity 0 is removed
  function changeQuantity(menuItemId: string, change: number) {
    setCart((old) =>
      old
        .map((item) =>
          item.menuItem.id === menuItemId
            ? { ...item, quantity: Math.min(MAX_QUANTITY, item.quantity + change) }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  function confirmBooking() {
    if (!draft) {
      return { error: "Please choose a date and time first." };
    }
    const result = createBooking(draft, cart, nextNumber, allBookings, new Date());
    if ("booking" in result) {
      setMyBookings((old) => [result.booking, ...old]);
      setNextNumber((n) => n + 1);
      setCart([]);
      setDraft(null);
    }
    return result;
  }

  // Booking.cancel(): the table becomes free again
  function cancelBooking(id: string) {
    setMyBookings((old) => old.map((b) => (b.id === id ? cancel(b) : b)));
  }

  const value: BookingState = {
    draft,
    setDraft,
    cart,
    addToCart,
    changeQuantity,
    myBookings,
    allBookings,
    confirmBooking,
    cancelBooking,
  };

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBooking(): BookingState {
  const state = useContext(BookingContext);
  if (!state) {
    throw new Error("useBooking must be used inside BookingProvider");
  }
  return state;
}
