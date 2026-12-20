# Phase 3 — Table Booking & Availability Check: Requirements

## Goal
Implement a high-contrast, accessible booking interface that allows guests to check table availability in real-time based on date, time slot, and guest count.

## User Stories
- **As a Guest**, I want to select a date and time slot so I can see if the restaurant has space for my party.
- **As a Guest**, I want to adjust the number of guests using large, easy-to-tap buttons.
- **As a Guest**, I want to see an immediate "Table available" confirmation or helpful alternatives if my preferred time is full.

## Functional Requirements

### 1. Date & Time Selection
- **Dates**: Horizontal selector for "Today", "Tomorrow", and the next 5 days.
- **Time Slots**: 1-hour intervals: `12:00, 13:00, 14:00, 15:00, 16:00, 17:00, 18:00, 19:00, 20:00, 21:00`.
- **Validation**: Cannot select past dates.

### 2. Guest Stepper
- **Range**: Minimum 1, Maximum 10 guests.
- **UI**: Large `[-]` and `[+]` buttons (52px+) for accessibility.

### 3. Availability Logic (`BookingService.findFreeTable`)
- **Matching**: Find the smallest available table where `seats >= guests`.
- **Conflicts**: A table is unavailable if a booking already exists for that specific `date` and `time`.
- **Mock Data**:
  - Table 1 & 2: 2 seats
  - Table 3 & 4: 4 seats
  - Table 5: 6 seats
  - Table 6: 10 seats

### 4. Feedback & Navigation
- **Success State**: Display "Table #[X] available!" and a primary "Continue to Pre-order" button.
- **Failure State**: Display "No table available for this time" and suggest the next two available time slots on the same date.

## Constraints & Design
- **Styling**: Pure React Native `StyleSheet` (no external UI libraries).
- **Theme**: Silk Road palette (#D97706 amber, #1E293B slate, #FFFDF7 cream).
- **Accessibility**: 52px+ touch targets, 16pt+ body text.
- **State**: In-memory mock data (no persistence for this phase).
