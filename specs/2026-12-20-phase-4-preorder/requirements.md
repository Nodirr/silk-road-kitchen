# Phase 4 — Pre-Order Assembly Requirements

## Scope
Implement the pre-order assembly flow, allowing guests to select dishes and quantities after finding an available table.

## User Stories
- **As a Guest**, I want to see a summary of my selected table booking while I browse the menu.
- **As a Guest**, I want to add dishes to my pre-order, adjust quantities, and see a running total in UZS.
- **As a Guest**, I want to know if my booking is too close (less than 2 hours) to ensure slow-cooked dishes are ready.
- **As Chef Malika**, I want the app to calculate when I need to start cooking so all pre-ordered dishes are ready at the booking time.

## Functional Requirements
- **Pre-Order Model**:
  - Store multiple `OrderItem` objects (MenuItem + quantity).
  - Calculate `subtotal()` per item and `total()` for the whole order in UZS.
  - Calculate `kitchenStartTime(bookingTime)` by subtracting the maximum `prepTime` of all items from the `bookingTime`.
- **2-Hour Advance Rule**:
  - Identify if the current time is less than 2 hours before the selected `bookingTime`.
  - Display a warning banner if the rule is violated, but do not block the order.
- **State Management**:
  - Implement a simple in-memory store to track the current pre-order across different screens (Menu, Dish Details, Pre-Order Summary).
- **UI Components**:
  - **Booking Banner**: Sticky banner on the Menu screen showing the active booking slot.
  - **Pre-Order Bar**: Floating bottom bar on the Menu screen showing item count and total UZS.
  - **Pre-Order Summary Screen**: Dedicated screen to review items, adjust quantities (remove if 0), see the total, and see the kitchen start time.

## Business Logic Decisions
- **Kitchen Start Time**: `bookingTime - max(prepTimes)`.
- **Cutoff**: 2-hour warning banner; no blocking.
- **Optionality**: Pre-orders are optional; guests can skip to confirmation with 0 items.

## Context & Constraints
- No persistent storage yet; state lives in memory for this phase.
- Use existing `MenuItem` and `Table` types.
- Follow Silk Road design theme (large buttons, high contrast).
