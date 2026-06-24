/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        app: {
          bg: '#FFFFFF',
          fg: '#1E293B',
          accent: '#4F46E5',
          'accent-foreground': '#FFFFFF',
          disabled: '#E5E7EB',
          'disabled-foreground': '#9CA3AF',
          surface: '#F4F4F5',
          text: '#1E293B',
          muted: '#64748B',
          border: '#CBD5E1',
        },
      },
    },
  },
  plugins: [],
};
