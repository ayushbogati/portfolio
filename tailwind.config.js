const token = (name) => `rgb(var(--${name}) / <alpha-value>)`

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: token('bg'),
        bg2: token('bg2'),
        fg: token('fg'),
        muted: token('muted'),
        primary: token('primary'),
        accent: token('accent'),
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Figtree', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 10px 40px -12px rgb(0 0 0 / var(--shadow-strength))',
        glow: '0 0 0 1px rgb(var(--primary) / 0.35), 0 8px 40px -8px rgb(var(--primary) / 0.45)',
      },
    },
  },
  plugins: [],
}
