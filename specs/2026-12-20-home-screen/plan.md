# Plan — Phase 1: Home screen

## 1. Clean the template
1.1 Run `npm run reset-project` and delete the example code.
1.2 Check that the app starts.

## 2. Theme and shared components
2.1 `src/constants/theme.ts`: colours, font sizes, spacing.
2.2 `src/components/big-button.tsx`: filled and outlined variants.

## 3. Tab bar
3.1 `src/app/_layout.tsx`: root Stack without header.
3.2 `src/app/(tabs)/_layout.tsx`: tabs Home, Menu, My Bookings with emoji icons.
3.3 Placeholder screens `menu.tsx` and `bookings.tsx`.

## 4. Home screen
4.1 `src/app/(tabs)/index.tsx`: name, picture, hours, text, two buttons.
4.2 Buttons navigate to the Menu tab.

## 5. Check
5.1 `npx tsc --noEmit` passes.
