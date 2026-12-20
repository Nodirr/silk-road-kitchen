# Phase 4 — Pre-Order Assembly Validation

## Automated Tests
- [ ] Run `npx tsc --noEmit` to ensure type safety for new models and store.
- [ ] (Optional) Unit tests for `calculateKitchenStartTime` logic.

## Manual Verification (Happy Path)
1. **Initiate**: Go to "Book a Table", find an available slot, and tap "Continue to Pre-order".
2. **Menu Check**: Verify the "Active Booking" banner appears at the top of the Menu.
3. **Add Items**: Add 2 items from the Menu or Dish Details.
4. **Floating Bar**: Verify the bottom bar shows "2 items" and the correct total UZS.
5. **Summary**: Tap the bar to open the Pre-Order Summary.
6. **Quantities**: Increase/decrease quantities. Decrease an item to 0 and verify it disappears.
7. **Kitchen Logic**: Verify the "Kitchen should start at..." time correctly reflects `bookingTime - max(prepTime)`.

## Rule Verification (2-Hour Rule)
1. Pick a booking time exactly 1 hour from now.
2. Go to the Pre-Order Summary.
3. Verify the friendly warning banner ("Booking is within 2 hours...") is visible.
4. Pick a booking time tomorrow.
5. Verify the warning banner is NOT visible.

## Visual Standards
- [ ] Buttons are at least 52px high.
- [ ] Text is 16pt+ for body, larger for headers.
- [ ] Colors adhere to Silk Road palette (#D97706, #1E293B, #FFFDF7).
