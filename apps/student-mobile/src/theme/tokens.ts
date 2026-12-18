export const colors = {
  brand: {
    primary: '#1E1B7A',
    gradientStart: '#23167A',
    gradientMid: '#3C1B9E',
    gradientEnd: '#5B21D6',
    accentGold: '#F7C948',
    accentGoldDark: '#D99B00',
  },
  surface: {
    background: '#F8F7FC',
    card: '#FFFFFF',
    tint: '#EFEAFF',
    pillDark: 'rgba(255, 255, 255, 0.14)',
  },
  text: {
    primary: '#111827',
    secondary: '#6B7280',
    inverse: '#FFFFFF',
    inverseMuted: 'rgba(255, 255, 255, 0.8)',
  },
  border: {
    subtle: '#E5E7EB',
    brand: '#5B21D6',
    glass: 'rgba(255, 255, 255, 0.25)',
  },
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const radii = {
  sm: 8,
  md: 12,
  lg: 18,
  xl: 24,
  pill: 999,
} as const;
