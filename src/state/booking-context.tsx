import { createContext, ReactNode, useContext, useState } from "react";

import { makeSampleBookings } from "@/data/sample-bookings";
import { Booking, Customer } from "@/models/types";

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
  allBookings: Booking[]; // other guests' bookings and mine, used to check free tables
};

const BookingContext = createContext<BookingState | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<Draft | null>(null);
  const [otherBookings] = useState<Booking[]>(() => makeSampleBookings(new Date()));

  const value: BookingState = {
    draft,
    setDraft,
    allBookings: otherBookings,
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
