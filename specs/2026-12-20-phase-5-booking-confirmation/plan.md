# Phase 5 Plan — Customer Details & Booking Confirmation

## Task Group 1: Data & Context Setup (COMPLETED)
- [x] Define `Booking` and `Customer` types in `src/types/booking.ts`.
- [x] Create `src/context/BookingContext.tsx` and wrap the app in `src/app/_layout.tsx`.
- [x] Update `BookingService.ts` with `createBooking`, `generateBookingId`, and active booking tracking.

## Task Group 2: UI - Customer Form
- [x] Implement `CustomerForm` section in `src/app/pre-order.tsx`.
- [x] Add state for `customerName` and `customerPhone`.
- [x] Implement validation (non-empty, min-length for phone).
- [x] Update "Confirm Booking" button logic:
  - [x] Call `addBooking` from `BookingContext`.
  - [x] Clear `preOrderStore`.
  - [x] Navigate to `/booking-confirmed` using `router.replace`.

## Task Group 3: UI - Confirmation Screen
- [x] Create `src/app/booking-confirmed.tsx`.
- [x] Retrieve the latest booking from `BookingContext`.
- [x] Design success view:
  - [x] Large checkmark icon.
  - [x] Confirmation code (e.g., `SRK-104`).
  - [x] Table number (e.g., `Table #3`).
  - [x] Summary of date, time, and guests.
  - [x] Summary of pre-ordered dishes (if any).
  - [x] Kitchen prep time notice.
- [x] Add "View My Bookings" button (navigates to `(tabs)/bookings`).

## Task Group 4: Finalization
- [x] Ensure all types are correct.
- [x] Run `npx tsc --noEmit`.
