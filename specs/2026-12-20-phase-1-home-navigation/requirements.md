# Requirements — Phase 1: Home & Navigation

## Scope
- **Project Reset**: Clean up Expo boilerplate using `npm run reset-project`.
- **Tab Navigation**: Implement a 3-tab layout (Home, Menu, Bookings) using `expo-router`.
- **Branding & Theme**: Establish a centralized theme with the approved Silk Road palette and accessible typography.
- **Home Screen**: Build a branded landing page with restaurant info and quick-action buttons.

## User Context & Decisions
- **Target Audience**: Older family members (Aziza's parents) requiring large touch targets and high-contrast text.
- **Icons**: Use `@expo/vector-icons` (Ionicons) for reliable cross-platform compatibility (iOS, Android, Web).
- **Images**: Use local placeholders or existing assets from `assets/images/` to ensure offline stability.
- **Layout**: Use `ScrollView` on the Home screen to prevent content clipping on smaller mobile devices.
- **Navigation Behavior**: The "Book a Table" and "View Menu" buttons on the Home screen will navigate to their respective tabs.

## Design Constraints (from specs/tech-stack.md)
- **Palette**: Amber/Terracotta `#D97706`, Deep Slate `#1E293B`, Warm Cream `#FFFDF7`.
- **Touch Targets**: Minimum 52px height for primary buttons.
- **Typography**: Minimum 16pt for body text.
- **Header**: Large, clear "Silk Road Kitchen" branding.
