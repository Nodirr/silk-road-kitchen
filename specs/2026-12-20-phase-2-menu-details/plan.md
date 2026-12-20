# Implementation Plan — Phase 2: Menu & Dish Details

## Task Group 1: Data & Types
1.1 Define `MenuItem` type in `src/types/menu.ts` (or within the data file if preferred).
1.2 Create `src/data/menu.ts` with mock data for the 7 identified dishes.
1.3 Ensure price formatting helper (e.g., `formatUZS(price: number)`) is available.

## Task Group 2: Shared Components
2.1 Create `src/components/menu/QuantitySelector.tsx` with min/max (1-20) logic.
2.2 Create `src/components/menu/DishCard.tsx` following the wireframe design (photo, name, price, badge).

## Task Group 3: Menu Screen Implementation
3.1 Update `src/app/(tabs)/menu.tsx`.
3.2 Implement dynamic category filtering logic.
3.3 Render the list of `DishCard` items.
3.4 Add an empty state message for filters with no results.

## Task Group 4: Dish Details Navigation
4.1 Create `src/app/dish/[id].tsx` for dynamic routing.
4.2 Implement layout: Back button, large image, info section, and quantity selector.
4.3 Add error handling for invalid `id` (Dish not found).

## Task Group 5: Refinement
5.1 Ensure all buttons meet the 52px+ height requirement.
5.2 Verify typography (16pt+ body text).
5.3 Run `npx tsc --noEmit` to check types.
