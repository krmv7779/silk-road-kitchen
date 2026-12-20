# Plan — Phase 3: Book a table

## 1. Model and data
1.1 Add `Customer`, `Table`, `BookingStatus`, `Booking`, `isFree`, `confirm`, `cancel` to `src/models/types.ts`.
1.2 `src/data/tables.ts` and `src/data/sample-bookings.ts`.
1.3 `src/utils/dates.ts`: next 7 days, opening times, "at least 2 hours ahead".

## 2. Booking service
2.1 `src/services/booking-service.ts`: `findFreeTable(date, time, guests, bookings)`.
2.2 `suggestOtherTimes(date, time, guests, bookings)`.

## 3. State
3.1 `src/state/booking-context.tsx`: chosen slot (draft) and bookings list.
3.2 Wrap the app in the provider in `src/app/_layout.tsx`.

## 4. Book a table screen
4.1 `src/app/(tabs)/book.tsx`: date chips, time chips, guests − / +, name, phone.
4.2 "Check & continue": validate the form, call `findFreeTable`, show a green
    "Table N is free" box or a red "No free table" box with suggested times.
4.3 Hidden tab route with a back button; Home "Book a table" opens it.

## 5. Check
5.1 `npx tsc --noEmit` passes.
