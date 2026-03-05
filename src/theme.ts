const theme = {
  palette: {
    primary: {
      main:         '#1E1B4B', // dark navy — buttons, key UI chrome
      dark:         '#150F3C',
      light:        '#D9D0F8', // soft purple — logo icon bg, default note accent
      accent:       '#7C3AED', // violet — SVG strokes, focus rings
      hover:        '#4C1D95', // violet-900 — hover state for primary buttons
      contrastText: '#ffffff',
    },
    background: {
      board:  '#F8F7FF', // full-board canvas
      paper:  '#ffffff',
      header: 'rgba(255,255,255,0.9)', // header pill (backdrop-blur)
    },
    text: {
      primary:   '#1F2937', // gray-800
      secondary: '#6B7280', // gray-500
      muted:     '#9CA3AF', // gray-400
      hint:      '#D1D5DB', // gray-300 — empty-board hint
      onDark:    '#ffffff',
    },
    divider: '#E5E7EB', // gray-200
    danger: {
      main:      '#EF4444', // red-500 — trash outline, error text
      dark:      '#DC2626', // red-600
      light:     '#F87171', // red-400
      bg:        '#FEF2F2', // red-50
      border:    '#FECACA', // red-200
    },
    note: {
      purple: '#D9D0F8',
      yellow: '#F5EABC',
      pink:   '#FCD6D5',
      green:  '#DFFFDE',
    },
  },
  borderRadius: {
    sm:   '8px',
    md:   '12px',
    lg:   '16px',
    xl:   '20px',
    full: '9999px',
  },
  fontFamily: {
    sans: '"Plus Jakarta Sans", sans-serif',
  },
} as const;

export default theme;
