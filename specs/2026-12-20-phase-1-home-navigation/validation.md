# Validation — Phase 1: Home & Navigation

## Technical Verification
- [ ] `npx tsc --noEmit` passes without errors.
- [ ] App starts and runs in Expo Go (or Web) without crashing.

## Functional Verification
- [ ] **Tab Navigation**: All three tabs (Home, Menu, Bookings) are visible and clickable.
- [ ] **Home Actions**: "View Menu" button successfully switches to the Menu tab.
- [ ] **Home Actions**: "Book a Table" button successfully switches to the Bookings tab.
- [ ] **Scrolling**: On smaller screens/simulators, the Home screen content scrolls vertically without clipping.

## Visual & Accessibility Audit
- [ ] **Colors**: Background is Warm Cream (`#FFFDF7`), Primary buttons use Amber (`#D97706`).
- [ ] **Targets**: Buttons are confirmed to have at least 52px height.
- [ ] **Text**: Body text is easily readable at 16pt+ size.
- [ ] **Branding**: Hero image and restaurant name are prominently displayed.
