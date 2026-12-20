# Phase 5 Validation — Customer Details & Booking Confirmation

## Automated Checks
- [ ] `npx tsc --noEmit` passes without errors.

## Manual Verification
1. **Validation**:
   - Try clicking "Confirm" with empty Name or Phone. It should show an error/warning.
   - Enter invalid phone (too short). It should show an error/warning.
2. **Booking Flow**:
   - Add items to pre-order, enter details, and confirm.
   - Verify redirection to `/booking-confirmed`.
   - Verify the table number and confirmation code are shown.
3. **State Cleanup**:
   - After confirmation, go back to the menu. The pre-order badge/cart should be empty.
4. **Navigation**:
   - Pressing "Back" from the confirmation screen should not go back to the form (should go to Home or stay on confirmation if blocked).
   - "View My Bookings" should navigate to the Bookings tab.
