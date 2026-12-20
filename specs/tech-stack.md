# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript | Types catch mistakes early, and the agent writes better code with them |
| Framework | React Native with **Expo** | One codebase for Android and iPhone (Aziza's requirement) |
| Navigation | Expo Router (file-based, tabs) | Comes with the default Expo template |
| Data | Mock data in TypeScript files, no server yet | Menu items in `src/data/menu.ts`, tables in `src/data/tables.ts`; easy to replace with a server later |
| Saving bookings | In memory (React Context) for the first version | No new library; bookings are lost when the app is closed. Saving on the phone (AsyncStorage) is planned later |
| Styling | React Native `StyleSheet` | Brand colours: deep blue `#1F4E79` (buttons, header) and saffron `#E8A33D` (accents) on a warm white `#FFF9F0` background. Text at least 18 pt, buttons at least 56 px high, for Aziza's parents |
| Pictures | Emoji on a coloured tile, one per dish | No real photos yet; the restaurant will send photos later |

## Data model
The data model follows the class diagram in `docs/uml/class-diagram.png`.
All types are in `src/models/types.ts`.

| Type | Fields | Functions |
|---|---|---|
| `Customer` | name, phone | |
| `Table` | number, seats | `isFree(table, date, time, bookings)` |
| `BookingStatus` | `"requested"`, `"confirmed"`, `"cancelled"` | |
| `Booking` | id, customer, tableNumber, date (`YYYY-MM-DD`), time (`HH:MM`), guests, status, preOrder? | `confirm`, `cancel` |
| `PreOrder` | items: OrderItem[] (one or more) | `total`, `cookingStartTime` |
| `OrderItem` | menuItem, quantity | `subtotal` |
| `MenuItem` | id, name, category, price (UZS), prepTime (minutes), emoji, description | |

The booking logic (find a free table, suggest another time, create a booking,
send the pre-order to the kitchen) is in `src/services/booking-service.ts`,
as in the sequence diagram.

## Rules from the stakeholders
- A pre-order is possible only if the booking is at least 2 hours from now (Malika).
- Cooking start time = booking time minus the longest preparation time of the dishes.
- Prices are whole numbers in UZS, shown as `65 000 UZS`.

## Running the app
- `npx expo start`, then scan the QR code with the Expo Go app,
  or press `w` to open the app in a web browser.
- `npx tsc --noEmit` must pass.

## What we are not using
- No backend server or database in the first version
- No state library (Redux etc.): React Context is enough
- No UI kit: plain React Native components
- No new npm packages beyond the Expo template without asking first
