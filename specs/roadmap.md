# Roadmap

Phases are small: each one is a slice of the app that can be built, checked
and merged on its own.

## Phase 1 — Project Reset & Tab Navigation Shell
- [x] Reset Expo template boilerplate (`npm run reset-project`)
- [x] Configure 3-tab navigation with file-based routing: Home (`index`), Menu (`menu`), and My Bookings (`bookings`)
- [x] Define Silk Road design theme constants (colors: `#D97706` amber, `#1E293B` slate, `#FFFDF7` cream; large 52px+ buttons, 16pt+ body text)
- [x] Build Home screen per wireframes: restaurant name ("Silk Road Kitchen"), hero photo, opening hours (11:00 – 23:00), Tashkent address, and quick navigation buttons ("Book a Table", "View Menu")

## Phase 2 — Menu & Dish Details
- [x] Define `MenuItem` type and mock catalog in `src/data/menu.ts` (Tashkent Plov, Achichuk Salad, Somsa, Green Tea, etc. with prices in UZS and prep times)
- [x] Build Menu screen with category filter tabs (`All`, `Mains`, `Salads`, `Drinks`)
- [x] Display dish cards featuring photos, names, prices in UZS, and preparation time badges
- [x] Build Dish Details screen/modal with back navigation, large photo, detailed description, prep time, price in UZS, and quantity selector `[-] 1 [+]`

## Phase 3 — Table Booking & Availability Check
- [x] Define `Table` type and mock tables in `src/data/tables.ts`
- [x] Implement `BookingService.findFreeTable(date, time, guests)` matching the UML sequence diagram
- [x] Build "Book a Table" screen per wireframes: Date picker, Time slot picker, Guest stepper `[-] 4 [+]`, and "Check availability" button
- [x] Implement availability feedback:
  - [x] Table available confirmation with party seating details
  - [x] No table available alert suggesting alternative dining times

## Phase 4 — Pre-Order Assembly
- [x] Implement `OrderItem` and `PreOrder` models with `subtotal()`, `total()`, and `kitchenStartTime()` calculation
- [x] Enforce the 2-hour advance cutoff rule for pre-orders
- [x] Build Pre-Order screen per wireframes showing booking slot summary (`Fri, 19:00, 4 guests`), item list with quantity steppers `[-] 1 [+]`, item prices, and item subtotals
- [x] Add "+ Add more dishes" navigation back to the menu
- [x] Display running total in UZS and estimated kitchen start time for Malika

## Phase 5 — Customer Details & Booking Confirmation
- [x] Build Customer details entry form (Guest name, Phone number)
- [x] Implement `Booking` model and `BookingService.createBooking(...)` generating unique booking codes (e.g., `#SRK-104`)
- [x] Build "Booking Confirmed" screen per wireframe: success checkmark icon `(✓)`, booking reference `#SRK-104`, confirmed date and time, guest count, assigned table number, and pre-ordered dishes summary
- [x] Provide quick navigation to view in "My Bookings" or return to Home

## Phase 6 — My Bookings & Cancellation
- [ ] Implement `BookingContext` providing in-memory booking history and active reservation management
- [ ] Build "My Bookings" screen with `[Upcoming]` and `[Past]` segment tabs
- [ ] Render booking cards with reference number, `Confirmed` status badge, date, time, guests, table number, and pre-order list
- [ ] Implement "Cancel booking" action updating status to `cancelled`, with free cancellation allowed up to 2 hours before booking time

---
*Later (not planned for MVP): online payments, customer reviews, loyalty points, push notifications.*
