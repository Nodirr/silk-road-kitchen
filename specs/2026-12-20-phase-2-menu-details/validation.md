# Validation Plan — Phase 2: Menu & Dish Details

## Automated Checks
- [ ] `npx tsc --noEmit` passes with no errors.

## Manual Verification — Visual & Functional
1. **Home to Menu**:
   - Tap "View Menu" on the Home screen.
   - Verify navigation to the Menu tab.
2. **Menu Browsing**:
   - Verify category tabs: `All`, `Mains`, `Salads`, `Drinks` (and any others from mock data).
   - Tap through categories; verify list updates correctly.
   - Check price formatting: `45 000 UZS` (space separator).
3. **Dish Details**:
   - Tap a dish card.
   - Verify full-screen navigation to `dish/[id]`.
   - Check that description and prep time are visible.
4. **Quantity Logic**:
   - Increment quantity to 20; verify it stops there.
   - Decrement to 1; verify `-` button is disabled.
5. **Edge Cases**:
   - Navigate to an invalid URL (e.g., `/dish/unknown`). Verify "Dish not found" message and back button.
   - Select a category with no items (if applicable); verify empty state message.

## Merging Criteria
- All manual checks pass on web/simulator.
- Code follows `AGENTS.md` simplicity and accessibility rules.
