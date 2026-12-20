# Phase 5 Requirements — Customer Details & Booking Confirmation

## Scope
- Add customer detail fields (Name, Phone) to the Pre-Order screen.
- Implement `BookingContext` to manage the list of bookings in memory.
- Implement `BookingService.createBooking` to handle table assignment and booking generation.
- Build a "Booking Confirmed" screen that summarizes the reservation.
- Ensure the pre-order is cleared upon successful booking.

## Decisions
- **Form Logic**: Integrated directly into `src/app/pre-order.tsx` as an in-page section above the "Confirm" button.
- **Validation**: Name and Phone must be non-empty (minimum 7 characters/digits for phone). No strict regex. Placeholder: `+998 90 123 45 67`.
- **State Management**: Use `BookingContext` to store confirmed bookings. Clear `preOrderStore` after successful confirmation.
- **Persistence**: In-memory only.
- **Booking Code**: Format `SRK-` followed by 3-4 random digits (e.g., `SRK-104`).
- **Table Assignment**: Assigned immediately upon confirmation using `BookingService.findFreeTable`. Table number (e.g., `Table #3`) is displayed on success.
- **Navigation**: `router.replace('/booking-confirmed')` to prevent back-navigation to the form.
- **Design**: High-contrast checkmark, confirmation code, table number, booking summary, and kitchen prep note.

## Context
This phase completes the booking flow by collecting user identity and confirming the reservation with the restaurant's internal logic (table assignment).

## User Story
As a Guest, I want to provide my contact info and see a clear confirmation of my booking so that I am certain the restaurant is expecting me and my meal will be ready.
