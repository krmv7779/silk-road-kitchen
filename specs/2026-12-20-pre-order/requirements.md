# Requirements — Phase 4: Pre-order

## Scope
- Types `OrderItem` and `PreOrder` from the class diagram, with `subtotal`,
  `total` and `cookingStartTime`. A `Booking` has at most one `PreOrder`
  (field `preOrder?`), and a pre-order is created only together with its booking.
- Adding dishes: a "+" button on every row of the Menu, and a quantity selector
  with "Add to pre-order" on Dish details.
- A bar at the bottom of the Menu shows "Pre-order: N dishes · total" and opens
  the Pre-order screen.
- Pre-order screen (`docs/wireframes/05-pre-order.png`): the chosen slot, each
  dish with − / + and its subtotal, "+ Add dishes", the total in UZS, the time
  when the kitchen starts cooking, and "Confirm booking".
- "Confirm booking" does messages 7–12 of the sequence diagram: create the
  booking (status "confirmed") and the pre-order, send the pre-order to the
  kitchen, and open Booking confirmed with the confirmation number
  (`docs/wireframes/06-booking-confirmed.png`).

## Decisions
- Cooking start time = booking time minus the longest `prepTime` of the dishes
  (plov 60 min at 19:00 → kitchen starts at 18:00).
- The service refuses a pre-order less than 2 hours before the booking, and
  checks again that the table is still free.
- A guest may confirm without dishes: the button then says "Confirm without pre-order".
- If no time is chosen yet, the Pre-order screen shows "Choose a time first" with
  a button to Book a table. After a free table is found, Book a table shows
  "Continue to pre-order".
- Confirmation numbers: SRK-1001, SRK-1002, …
- "Sending to the kitchen" writes the dishes and the start time to the console
  (there is no kitchen screen in the MVP).
- Quantity per dish: 1 to 20. Setting it to 0 with "−" removes the dish.

## Context
Malika wants every dish and its quantity, at least 2 hours before the booking.
Dilshod wants main dishes ordered in advance.
