import { Stack } from "expo-router";

import { BookingProvider } from "@/state/booking-context";

export default function RootLayout() {
  return (
    <BookingProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </BookingProvider>
  );
}
