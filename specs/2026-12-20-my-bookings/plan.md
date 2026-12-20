# Plan — Phase 5: My Bookings

## 1. State
1.1 `cancelBooking(id)` in the booking context, using `cancel()` from `src/models/types.ts`.

## 2. Components
2.1 `src/components/booking-card.tsx`: card with the booking details, status badge,
    pre-order lines and the cancel question.

## 3. Screen
3.1 `src/app/(tabs)/bookings.tsx`: list of cards or the empty state.

## 4. Check
4.1 `npx tsc --noEmit` passes; walk the whole user flow from Home to My bookings.
