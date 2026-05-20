export const theme = {
  colors: {
    primary: '#FF8FAB', // Soft pink
    secondary: '#FFB3C6', // Lighter pink
    accent: '#8E94F2', // Soft purple/periwinkle
    background: '#FDFCFD', // Off-white cloud
    surface: 'rgba(255, 255, 255, 0.7)', // Glassmorphism surface
    text: {
      primary: '#2D3436',
      secondary: '#636E72',
      inverse: '#FFFFFF',
    },
    error: '#FF7675',
    success: '#55EFC4',
    border: 'rgba(255, 255, 255, 0.3)',
    shadow: 'rgba(142, 148, 242, 0.15)',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  borderRadius: {
    sm: 8,
    md: 12,
    lg: 20,
    xl: 30,
    full: 9999,
  },
  typography: {
    h1: {
      fontSize: 32,
      fontWeight: '700',
      letterSpacing: -0.5,
    },
    h2: {
      fontSize: 24,
      fontWeight: '600',
      letterSpacing: -0.3,
    },
    body: {
      fontSize: 16,
      fontWeight: '400',
    },
    caption: {
      fontSize: 14,
      fontWeight: '500',
      opacity: 0.8,
    },
  },
  glass: {
    backgroundColor: 'rgba(255, 255, 255, 0.65)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.4)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
  },
};

export type Theme = typeof theme;
