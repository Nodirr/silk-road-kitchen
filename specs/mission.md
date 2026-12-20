# Mission

## Why
Silk Road Kitchen loses money every busy evening: some guests book and do not
come, and others wait too long for dishes that take an hour to cook.
The app allows guests to reserve a table and pre-order their main dishes at least
2 hours in advance, ensuring meals are ready as soon as guests arrive while
reducing empty tables caused by no-shows. Guests can cancel for free up to 2
hours before their booking time.

## What the app does
A mobile app where guests browse the menu, book a table, and pre-order their
dishes so the food is ready when they arrive.

## Who it serves
- **Guests** — Local families and visitors in Tashkent who want authentic Uzbek
  cuisine without long dining delays, a guaranteed table during peak hours, and
  a simple, accessible mobile interface with clear UZS pricing.
- **Kitchen staff (Head Chef Malika)** — Cooks who need structured pre-orders
  specifying dish names, quantities, and preparation start times at least 2
  hours ahead so slow-cooked dishes (like plov) are ready on schedule.
- **Restaurant Management (Owner Dilshod & Manager Aziza)** — Dilshod wants to
  minimize no-shows and optimize kitchen turnover. Aziza needs an app so
  straightforward that older family members can easily navigate it using large
  buttons and high-contrast typography.

## Scope of the first version (MVP)
- **Home screen**: Restaurant overview, photo, opening hours, address in
  Tashkent, and quick navigation buttons ("Book a table", "View menu").
- **Menu browsing**: Categorized menu (`All`, `Mains`, `Salads`, `Drinks`) with
  dish photos, preparation times, and prices in UZS.
- **Dish details**: Full dish description, photo, prep time, price, and
  quantity selector.
- **Table booking**: Date, time slot, and guest count selector with real-time
  table availability checks (`alt [table found]` / `[no free table]`).
- **Pre-order assembly**: Order summary displaying booking slot, dish list with
  quantity steppers, dish subtotals, order total in UZS, and kitchen prep start
  time calculation.
- **Booking confirmation**: Customer details form (name, phone) and booking
  confirmation screen with unique reference number (e.g., `#SRK-104`), table
  assignment, and order breakdown.
- **My Bookings**: Segmented list (`Upcoming` and `Past`) showing reservation
  cards with status badges (`Confirmed` / `Cancelled`) and free cancellation up
  to 2 hours before the booking.

## Not in the first version
- Online payment processing (all orders paid at the restaurant in UZS by cash
  or card)
- User authentication and persistent cloud accounts (bookings managed locally
  in the client app)
- Interactive visual floor-plan table picking (tables assigned automatically by
  party size and availability)
- Customer reviews, dish ratings, loyalty points, push notifications, and home
  delivery

## What success looks like
- Zero wait time for pre-ordered plov and slow-cooked dishes on busy Friday and
  Saturday evenings.
- 50% reduction in table no-shows through confirmed pre-orders.
