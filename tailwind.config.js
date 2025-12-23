/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: '#0ea5e9',
        accent: '#6366f1',
        dark: '#0b1120',
        muted: '#94a3b8',
      },
      backgroundImage: {
        'hero-glow':
          'radial-gradient(circle at 20% 20%, rgba(99,102,241,0.15), transparent 35%), radial-gradient(circle at 80% 0%, rgba(14,165,233,0.2), transparent 25%), radial-gradient(circle at 50% 50%, rgba(14,165,233,0.08), transparent 40%)',
        'cta-gradient': 'linear-gradient(120deg, #0ea5e9 0%, #6366f1 100%)',
      },
      boxShadow: {
        'glow-primary': '0 10px 50px -10px rgba(14,165,233,0.5)',
        'glow-accent': '0 10px 40px -10px rgba(99,102,241,0.45)',
      },
    },
  },
  plugins: [],
}

