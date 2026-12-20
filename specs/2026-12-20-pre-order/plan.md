# Plan — Phase 4: Pre-order

## 1. Model
1.1 `OrderItem`, `PreOrder`, `subtotal`, `total`, `cookingStartTime` in `src/models/types.ts`.
1.2 `Booking.preOrder?: PreOrder`.

## 2. Service
2.1 `createBooking(draft, items, number, bookings, now)`: checks, creates booking + pre-order.
2.2 `sendPreOrderToKitchen(booking)`.

## 3. State
3.1 Cart (order items) with `addToCart`, `changeQuantity`.
3.2 `myBookings` and `confirmBooking()`, which clears the cart and the slot.

## 4. Screens
4.1 Menu: "+" on every row and the bottom bar.
4.2 Dish details: quantity − / + and "Add to pre-order".
4.3 Book a table: "Continue to pre-order" after the green box.
4.4 `src/app/(tabs)/pre-order.tsx`.
4.5 `src/app/(tabs)/confirmed.tsx` with "My bookings" and "Back to home".

## 5. Check
5.1 `npx tsc --noEmit` passes; walk through the user flow once.
