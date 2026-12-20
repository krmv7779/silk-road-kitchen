# Requirements — Phase 1: Home screen

## Scope
- Remove the example code of the Expo template.
- Tab bar with three tabs: Home, Menu, My Bookings.
- Home screen as in `docs/wireframes/01-home.png`: restaurant name, a picture,
  opening hours (11:00–23:00), a short text, "Book a table" and "View menu" buttons.
- Menu and My Bookings tabs show a simple placeholder for now.

## Decisions
- Brand colours and sizes come from `specs/tech-stack.md`; they live in
  `src/constants/theme.ts`, so every screen uses the same values.
- One reusable `BigButton` component (at least 56 px high, 18 pt bold text),
  filled (main action) or outlined (second action).
- The picture is a drawing of plov (`assets/images/restaurant.png`) until the
  restaurant sends real photos.
- "View menu" opens the Menu tab. "Book a table" opens the Menu tab too for now;
  it will open the booking screen in Phase 3.
- Tab icons are emoji (🏠 🍽️ 📅): no new icon library.

## Context
Aziza wants big buttons and few steps; guests start from the Home screen.
