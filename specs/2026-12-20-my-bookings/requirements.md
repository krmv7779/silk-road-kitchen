# Requirements — Phase 5: My Bookings

## Scope
- My Bookings tab (`docs/wireframes/07-my-bookings.png`): one card per booking with
  date, time, guests, table, confirmation number, status and pre-order (dishes and total).
- "Cancel booking" on a confirmed booking: the status becomes "cancelled"
  (`Booking.cancel()` from the class diagram) and the table is free again.
- Empty state: "You have no bookings yet" and a "Book a table" button.

## Decisions
- Newest booking first.
- Before cancelling, ask "Cancel this booking?" with "Yes, cancel" and "No".
  The question is shown inside the card (works the same on phone and web).
- Status badge colours: confirmed green, requested blue, cancelled grey.
- Cancelled bookings stay in the list, greyed out, with no Cancel button.
- Only the guest's own bookings are shown, not the mock bookings of other guests.

## Not in this phase
- Editing a booking, saving bookings after the app is closed.
