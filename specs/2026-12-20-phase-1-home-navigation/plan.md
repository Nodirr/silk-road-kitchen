# Plan — Phase 1: Home & Navigation

## Task Group 1: Cleanup & Foundation
- [ ] Run `npm run reset-project` to clear example code.
- [ ] Create `src/constants/theme.ts` with `COLORS`, `SPACING`, and `TYPOGRAPHY` constants.
- [ ] Create a reusable `Button` component in `src/components/ui/button.tsx` (52px height, Silk Road colors).

## Task Group 2: Routing Shell
- [ ] Configure `src/app/_layout.tsx` for the root stack.
- [ ] Implement `src/app/(tabs)/_layout.tsx` for the 3-tab navigation.
- [ ] Create entry points:
    - `src/app/(tabs)/index.tsx` (Home)
    - `src/app/(tabs)/menu.tsx` (Menu placeholder)
    - `src/app/(tabs)/bookings.tsx` (Bookings placeholder)
- [ ] Set tab icons (Home, Restaurant/Food, Book/Calendar) using Ionicons.

## Task Group 3: Home Screen UI
- [ ] Implement `ScrollView` wrapper in `index.tsx`.
- [ ] Add restaurant branding: Hero image (local asset), name, and opening hours.
- [ ] Add address details for the Tashkent location.
- [ ] Implement "Book a Table" button (navigates to Bookings tab).
- [ ] Implement "View Menu" button (navigates to Menu tab).
