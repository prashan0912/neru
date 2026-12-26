/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        alabaster: '#F7F3EE',
        terracotta: '#DF5E34',
        sandalwood: '#EFE9E1',
        espresso: '#2C1A12',
        chicory: '#5C473C',
        coffee: '#3A2318',
        amberwarm: '#F3B773',
        sesame: '#E4DCD1',
        sienna: '#DF5E34',
        'sienna-dark': '#C34D26',
        charcoal: '#1C1917',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', '"Times New Roman"', 'serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', '"Segoe UI"', 'Roboto', 'sans-serif'],
        wordmark: ['"Comfortaa"', '"DM Sans"', 'sans-serif'],
      },
      boxShadow: {
        card: '0 8px 28px -14px rgba(44, 26, 18, 0.14)',
        'card-hover': '0 14px 36px -16px rgba(44, 26, 18, 0.2)',
        pill: '0 4px 16px -8px rgba(44, 26, 18, 0.18)',
      },
      letterSpacing: {
        eyebrow: '0.18em',
        wordmark: '0.14em',
      },
      maxWidth: {
        editorial: '78rem',
      },
    },
  },
  plugins: [],
};
