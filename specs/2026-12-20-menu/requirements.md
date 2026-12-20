# Requirements — Phase 2: Menu

## Scope
- Mock data for menu items, following the `MenuItem` class of the class diagram.
- Menu screen grouped by category, each dish with a picture, name and price in UZS
  (`docs/wireframes/02-menu.png`).
- Dish details screen: big picture, name, price, cooking time, description
  (`docs/wireframes/03-dish-details.png`).

## Decisions
- `MenuItem` fields: id, name, category, price (UZS, whole number), prepTime
  (minutes), emoji, description. `emoji` stands in for a photo.
- Categories, in this order: Main dishes, Soups, Salads, Bread and drinks, Desserts.
- Prices are shown as `65 000 UZS` (space between thousands) by one helper
  function `formatUZS` in `src/utils/format.ts`.
- Dish details is a hidden route inside the tabs (`/dish/[id]`), so the tab bar
  stays visible, with a "‹ Back" button in the header.
- The quantity selector and "Add to pre-order" button come in Phase 4.

## Context
Guests said: "I want to see the menu with photos and prices". Malika's preparation
times are needed later to compute when the kitchen must start cooking.
