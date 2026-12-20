# Phase 3 — Table Booking & Availability Check: Implementation Plan

## Task Group 1: Data Model & Mock Data
1.1. Create `src/types/table.ts` defining `Table` and `Booking` types (matching UML).
1.2. Create `src/data/tables.ts` with 6 tables (2x2s, 2x4s, 1x6, 1x10).
1.3. Pre-populate `src/data/tables.ts` with 2-3 "occupied" mock bookings for testing (e.g., Friday 19:00).

## Task Group 2: Business Logic (BookingService)
2.1. Implement `src/services/BookingService.ts`.
2.2. Add `findFreeTable(date, time, guests)`:
    - Filter tables by capacity (`seats >= guests`).
    - Sort by capacity (ascending) to pick the smallest fit.
    - Check against mock bookings for conflicts.
2.3. Add `getAlternativeSlots(date, time, guests)`:
    - Check subsequent time slots to find the next 2 available options.

## Task Group 3: UI Components
3.1. Create `src/components/booking/DateSelector.tsx`: Horizontal scroll/pill list.
3.2. Create `src/components/booking/TimeSlotPicker.tsx`: Grid of time slot buttons.
3.3. Create `src/components/booking/GuestStepper.tsx`: Large `[-]` / `[+]` targets.

## Task Group 4: Booking Screen Implementation
4.1. Update `src/app/(tabs)/bookings.tsx` (or the linked "Book a Table" screen) to include the new components.
4.2. Implement state management for `selectedDate`, `selectedTime`, and `guestCount`.
4.3. Implement the "Check availability" trigger and result display:
    - `Table available` view with "Continue" button.
    - `No table` view with alternative slot suggestions.

## Task Group 5: Navigation & Verification
5.1. Wire up the "Continue to Pre-order" button to navigate to the Menu/Pre-order flow (passing params).
5.2. Run `npx tsc --noEmit` to ensure type safety.
