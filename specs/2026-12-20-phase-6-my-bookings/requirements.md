# Phase 6 — My Bookings & Cancellation

## Goal
Implement a screen to view existing bookings (upcoming and past) and provide the ability to cancel upcoming bookings according to restaurant policy.

## Requirements

### 1. Booking State Management
- Extend `BookingContext` to handle cancellation.
- Ensure the `BookingService` and `BookingContext` stay in sync.
- (Optional) Persist bookings to `AsyncStorage` so they survive app restarts.

### 2. "My Bookings" Screen
- Tab: `My Bookings` (currently `src/app/(tabs)/bookings.tsx`).
- Segmented Control (Tabs): `Upcoming` and `Past`.
- Empty State: Show a friendly message and a "Book a Table" button if no bookings exist.
- Booking Card:
  - Reference number (e.g., `#SRK-104`).
  - Status badge: `Confirmed`, `Cancelled`, or `Completed`.
  - Date and Time.
  - Guest count.
  - Table number/info.
  - Pre-order summary (if any).
- Cancellation:
  - "Cancel Booking" button on upcoming bookings.
  - Confirmation dialog.
  - Enforcement: Only allow cancellation if it's more than 2 hours before the booking time.

### 3. Navigation Adjustments
- If `src/app/(tabs)/bookings.tsx` becomes the list screen, the current "Book a Table" form needs to move to its own screen (e.g., `src/app/book-table.tsx`).
- Update `HomeScreen` to navigate to the new `book-table` screen.
- Update `BookingConfirmation` screen to navigate to the "My Bookings" tab.
