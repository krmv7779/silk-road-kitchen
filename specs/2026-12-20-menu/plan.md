# Plan — Phase 2: Menu

## 1. Data
1.1 `src/models/types.ts`: type `MenuItem`.
1.2 `src/data/menu.ts`: about 14 dishes in 5 categories, with `getMenuItem(id)` and `CATEGORIES`.
1.3 `src/utils/format.ts`: `formatUZS(price)`.

## 2. Components
2.1 `src/components/dish-picture.tsx`: emoji on a coloured tile, any size.

## 3. Menu screen
3.1 `src/app/(tabs)/menu.tsx`: `SectionList` by category; each row shows picture,
    name, price; tapping a row opens Dish details.

## 4. Dish details
4.1 `src/app/(tabs)/dish/[id].tsx`: picture, name, price, cooking time, description.
4.2 Hidden tab route with a back button.

## 5. Check
5.1 `npx tsc --noEmit` passes.
