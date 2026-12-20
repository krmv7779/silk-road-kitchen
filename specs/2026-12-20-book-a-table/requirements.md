# Requirements — Phase 3: Book a table

## Scope
- Types `Customer`, `Table`, `Booking`, `BookingStatus` from the class diagram,
  with `isFree`, `confirm` and `cancel`.
- Mock tables (8 tables, 2 to 8 seats) and a few mock bookings of other guests.
- Book a table screen (`docs/wireframes/04-book-a-table.png`): date, time,
  number of guests, name, phone, and a "Check & continue" button.
- `findFreeTable` in the booking service asks every table `isFree`, as in
  messages 2–3 of the sequence diagram.
- If no table is free (the decision in the user flow), show a message and up to
  three other free times on the same day; tapping one chooses it.

## Decisions
- Dates: the next 7 days, shown as "Today", "Tomorrow", then "Fri 25 Dec".
- Times: every hour from 12:00 to 21:00 (the restaurant closes at 23:00).
- A time less than 2 hours from now cannot be chosen (grey), because Malika needs
  pre-orders at least 2 hours before the booking.
- Guests: 1 to 10, with big − and + buttons.
- The smallest free table with enough seats is chosen.
- Name must not be empty; the phone must have at least 9 digits.
- The chosen slot is kept in a React Context (`src/state/booking-context.tsx`),
  which also keeps the bookings in memory.
- Mock bookings: on the coming Saturday at 20:00 every table with 3 or more seats
  is taken, to test the "no free table" case.
- "Book a table" on the Home screen opens this screen.

## Not in this phase
- The pre-order and the confirmation (Phase 4).
