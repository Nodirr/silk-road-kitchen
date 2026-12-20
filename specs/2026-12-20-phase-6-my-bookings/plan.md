# Phase 6 Plan — My Bookings & Cancellation

## 1. Research & Preparation
- [ ] Verify `BookingStatus` and `Booking` types in `src/types/booking.ts`.
- [ ] Check `BookingService.ts` for existing cancellation logic.

## 2. Service & Context Updates
- [ ] Update `BookingService.ts`:
    - Add `cancelBooking(id: string): boolean`.
    - Add logic to check if cancellation is allowed (2-hour rule).
- [ ] Update `BookingContext.tsx`:
    - Add `cancelBooking(id: string): void`.
    - (Optional) Implement `AsyncStorage` persistence.

## 3. UI Refactoring
- [ ] Create `src/app/book-table.tsx`:
    - Move content from `src/app/(tabs)/bookings.tsx` to this new file.
    - Adjust styles and imports.
- [ ] Update `src/app/(tabs)/index.tsx`:
    - Change navigation from `/bookings` to `/book-table`.
- [ ] Update `src/app/(tabs)/bookings.tsx`:
    - Implement the "My Bookings" list view.
    - Add `Upcoming` and `Past` filters.
    - Add empty state logic.
- [ ] Build `BookingCard` component in `src/components/booking/BookingCard.tsx`.

## 4. Cancellation Logic
- [ ] Add cancellation button to `BookingCard`.
- [ ] Implement confirmation alert.
- [ ] Handle 2-hour rule feedback (disable button or show alert if too late).

## 5. Validation
- [ ] Verify upcoming/past filtering.
- [ ] Verify cancellation updates the UI and `BookingService`.
- [ ] Verify 2-hour rule enforcement.
