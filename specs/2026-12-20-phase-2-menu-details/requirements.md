# Requirements — Phase 2: Menu & Dish Details

## Scope
This phase focuses on defining the food and drink catalog and building the browsing and detail views for the Silk Road Kitchen menu.

## Context & Decisions
- **Mock Data**: A static catalog in `src/data/menu.ts` will serve as the source of truth for the MVP.
- **Visuals**: Use local assets from `assets/images/` or styled placeholder views (no external URLs).
- **Navigation**: Full-screen stack navigation for dish details using dynamic Expo Router paths (`dish/[id]`).
- **UI/UX**: High-contrast, large touch targets (52px+) as per Aziza's requirements for accessibility.

## Functional Requirements
- **Menu Catalog**:
  - Implementation of `MenuItem` type.
  - Data for: Tashkent Plov, Achichuk Salad, Somsa, Green Tea, Shashlik, Lagman, and Non (Bread).
  - Each item must have: `id`, `name`, `category`, `price` (UZS), `prepTime` (min), `description`, and `image`.
- **Menu Screen**:
  - Dynamic category filter tabs: `All` + unique categories from the data.
  - List of `DishCard` components showing name, price, prep time badge, and photo.
- **Dish Details Screen**:
  - Large photo and full description.
  - Prep time and price in UZS (formatted as `XX XXX UZS`).
  - **Quantity Selector**:
    - Range: 1 to 20.
    - Disable `-` button when quantity is 1.
    - State should be local to the screen (not yet saved to a cart).
- **Fallback**: Graceful "Dish not found" state for invalid IDs.

## Constraints
- No external libraries for state or UI (pure React Native `StyleSheet`).
- Offline-first: no remote image URLs.
