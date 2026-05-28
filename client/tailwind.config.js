/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        background: '#F8FAFC',
        surface: '#FFFFFF',
        border: '#E2E8F0',
        'text-primary': '#0F172A',
        'text-secondary': '#475569',
        'text-tertiary': '#94A3B8',
        brand: {
          DEFAULT: '#4F46E5',
          hover: '#4338CA',
          active: '#3730A3',
          light: '#EEF2FF',
        },
        success: '#10B981',
        warning: '#F59E0B',
        danger: '#EF4444',
        dropped: '#64748B',
      },
      boxShadow: {
        sm: '0 1px 2px 0 rgba(79, 70, 229, 0.05)',
        md: '0 4px 6px -1px rgba(79, 70, 229, 0.07), 0 2px 4px -2px rgba(79, 70, 229, 0.04)',
        lg: '0 10px 15px -3px rgba(79, 70, 229, 0.08), 0 4px 6px -4px rgba(79, 70, 229, 0.03)',
      },
      borderRadius: {
        sm: '4px',
        md: '6px',
        lg: '8px',
        full: '999px',
      },
      transitionDuration: {
        150: '150ms',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}
