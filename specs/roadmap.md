# Roadmap

Phases are small: each one is a slice of the app that can be built, checked
and merged on its own.

## Phase 1 — Home screen ✅
- [x] Remove the example code of the Expo template (`npm run reset-project`)
- [x] Tab bar with Home, Menu and My Bookings
- [x] Home screen as in `docs/wireframes/`: restaurant name, photo, opening
      hours, "Book a table" and "View menu" buttons

## Phase 2 — Menu ✅
- [x] Mock data for menu items, following the `MenuItem` class
- [x] Menu screen grouped by category, with photo, name and price in UZS
- [x] Dish details screen

## Phase 3 — Book a table ✅
- [x] Types `Customer`, `Table`, `Booking`, `BookingStatus` and mock tables
- [x] Book a table screen: date (next 7 days), time (12:00–21:00), guests (1–10),
      name and phone, as in `docs/wireframes/04-book-a-table.png`
- [x] `BookingService.findFreeTable` asks each table `isFree` (sequence diagram)
- [x] If no table is free: show a message and suggest the next free time

## Phase 4 — Pre-order ✅
- [x] Types `PreOrder` and `OrderItem` with `total`, `subtotal` and `cookingStartTime`
- [x] "+" on the Menu and "Add to pre-order" on Dish details add dishes to the pre-order
- [x] Pre-order screen: dishes, quantities (+ / −), total in UZS, kitchen start time
- [x] Pre-order only when the booking is at least 2 hours from now
- [x] "Confirm booking": create the booking and the pre-order, send the
      pre-order to the kitchen, show the Booking confirmed screen with a number

## Phase 5 — My Bookings ✅
- [x] My bookings screen: date, time, guests, table, number, status, pre-order total
- [x] Cancel a booking (status becomes "cancelled")
- [x] Empty state with a "Book a table" button

Later (not planned yet): saving bookings on the phone, online payment, reviews,
loyalty points, a kitchen screen.
