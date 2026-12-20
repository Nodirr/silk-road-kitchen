# Phase 4 — Pre-Order Assembly Plan

## Task Group 1: Data Models & State (Logic)
1.1. Create `src/types/order.ts` defining `OrderItem` and `PreOrder` interfaces.
1.2. Implement `src/store/preOrderStore.ts` as a simple singleton/observable store.
    - Methods: `addItem(item, qty)`, `updateQuantity(itemId, qty)`, `removeItem(itemId)`, `clear()`.
    - Computed: `total`, `itemCount`, `maxPrepTime`.
1.3. Implement `calculateKitchenStartTime(bookingTime: string, maxPrepTime: number): string` utility.

## Task Group 2: Navigation & Flow Updates
2.1. Update `src/app/(tabs)/bookings.tsx` (or wherever Phase 3 ends) to navigate to the Menu with booking context.
2.2. Create `src/app/pre-order.tsx` route for the Pre-Order Summary.
2.3. Update `src/app/dish/[id].tsx` to allow adding to pre-order if a booking is active.

## Task Group 3: UI Components
3.1. Create `ActiveBookingBanner` component (Top of Menu screen).
3.2. Create `PreOrderStatusBar` component (Bottom of Menu screen, floating).
3.3. Build the `Pre-Order Summary` screen:
    - Booking slot summary header.
    - 2-hour warning banner (conditional).
    - List of `OrderItem` with quantity steppers.
    - Total UZS display.
    - "Kitchen start time" informative text.
    - "Add more dishes" (back to Menu) and "Confirm Booking" (to next phase placeholder) buttons.

## Task Group 4: 2-Hour Rule Implementation
4.1. Create a utility to check if a `(date, time)` is within 2 hours of `now`.
4.2. Connect this utility to the warning banner in the Pre-Order Summary.
