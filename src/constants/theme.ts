export const COLORS = {
  amber: '#D97706',
  slate: '#1E293B',
  cream: '#FFFDF7',
  white: '#FFFFFF',
  gray: '#64748B',
  lightGray: '#E2E8F0',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const TYPOGRAPHY = {
  h1: {
    fontSize: 32,
    fontWeight: 'bold' as const,
    color: COLORS.slate,
  },
  h2: {
    fontSize: 24,
    fontWeight: 'bold' as const,
    color: COLORS.slate,
  },
  body: {
    fontSize: 16,
    color: COLORS.slate,
  },
  button: {
    fontSize: 18,
    fontWeight: '600' as const,
  },
};

/**
 * Formats a number as a UZS price string (e.g., 45000 -> "45 000 UZS")
 */
export const formatUZS = (price: number): string => {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " UZS";
};
