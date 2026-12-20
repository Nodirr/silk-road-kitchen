# Phase 3 — Table Booking & Availability Check: Validation

## Success Criteria
- [ ] User can select a date from the next 7 days (excluding past dates).
- [ ] User can select a time slot between 12:00 and 21:00.
- [ ] Guest count is restricted between 1 and 10 with large touch targets.
- [ ] The app correctly identifies the smallest suitable table.
- [ ] Alternative time slots are shown when a slot is full.
- [ ] `npx tsc --noEmit` passes.

## Test Scenarios

### Scenario 1: Successful Booking
1. Navigate to "Book a Table".
2. Select "Tomorrow", "18:00", and "2 guests".
3. Tap "Check availability".
4. **Expected**: "Table #1 (or #2) available!" appears. "Continue to Pre-order" button is enabled.

### Scenario 2: Busy Slot (Conflict)
1. Select the specific date/time pre-populated in mock data (e.g., Friday 19:00).
2. Select "4 guests".
3. Tap "Check availability".
4. **Expected**: "No table free" message appears. Alternative slots (e.g., 20:00, 21:00) are suggested.

### Scenario 3: Large Party
1. Select any available date/time.
2. Set guests to "10".
3. Tap "Check availability".
4. **Expected**: Table #6 (10-seater) is assigned.

### Scenario 4: UI Constraints
1. Verify all selection buttons and stepper buttons are at least 52px in height/width.
2. Verify text is legible (16pt+).
