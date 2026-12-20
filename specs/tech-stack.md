# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript | Types catch mistakes early, and the agent writes better code with them |
| Framework | React Native with **Expo** | One codebase for Android and iPhone (Aziza's requirement) |
| Navigation | Expo Router (file-based, tabs) | Comes with the default Expo template |
| Data | Mock data in TypeScript files (`src/data/menu.ts`, `src/data/tables.ts`) | Self-contained, realistic mock data for dishes, prep times, prices in UZS, and table seating capacity without server overhead |
| Saving bookings | In-memory state via React Context (`src/context/BookingContext.tsx`) | Keeps state management simple, reactive, and self-contained for the prototype without external native dependencies |
| Styling | React Native `StyleSheet` | Silk Road warm palette (#D97706 amber, #1E293B slate, #FFFDF7 cream), large touch targets (52px+), and accessible typography (16pt+ body text) for Aziza's parents |

## Data model
The data model directly implements the class diagram from `docs/uml/UML.jpg`:

- **`Customer`**:
  - `name: string`
  - `phone: string`
  - `makeBooking(details: BookingInput): Booking`

- **`Table`**:
  - `number: number`
  - `seats: number`
  - `isFree(date: string, time: string): boolean`

- **`MenuItem`**:
  - `id: string`
  - `name: string` (e.g., "Tashkent Plov", "Achichuk Salad")
  - `category: 'Mains' | 'Salads' | 'Drinks'`
  - `price: number` (in UZS, e.g., 45000)
  - `prepTime: number` (in minutes, e.g., 25 or 60)
  - `description: string`
  - `image: any`
  - `getDetails(): string`

- **`OrderItem`**:
  - `menuItem: MenuItem`
  - `quantity: number`
  - `subtotal(): number` (`menuItem.price * quantity`)

- **`PreOrder`**:
  - `items: OrderItem[]`
  - `total(): number` (sum of all item subtotals)
  - `kitchenStartTime(bookingTime: string): string` (calculates when cooking must start to be ready at booking time)

- **`Booking`**:
  - `id: string` (e.g., `"SRK-104"`)
  - `customer: Customer`
  - `table: Table`
  - `date: string` (e.g., `"2026-12-25"`)
  - `time: string` (e.g., `"19:00"`)
  - `guests: number`
  - `status: 'requested' | 'confirmed' | 'cancelled'`
  - `preOrder?: PreOrder`
  - `confirm(): void`
  - `cancel(): void`

- **`BookingService`**:
  - `findFreeTable(date: string, time: string, guests: number): Table | null`
  - `createBooking(input: CreateBookingInput): Booking`
  - `cancelBooking(bookingId: string): boolean`

## Running the app
- `npx expo start`, then scan the QR code with the Expo Go app,
  or press `w` to open the app in a web browser.

## What we are not using
- No backend server, cloud database, or REST/GraphQL API
- No external native persistent storage libraries (no `@react-native-async-storage/async-storage`)
- No third-party UI component libraries (pure React Native `StyleSheet`)
- No user authentication or identity provider SDKs
- No payment gateway integrations
