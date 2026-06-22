/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    // Generous, intentional rhythm — overrides default container behaviour.
    container: {
      center: true,
      padding: { DEFAULT: '1.25rem', md: '2rem', lg: '3rem', xl: '4rem' },
      screens: { '2xl': '1320px' },
    },
    extend: {
      colors: {
        ivory: '#FAF7F0',
        beige: '#EFE7DA',
        charcoal: '#252525',
        taupe: '#6F665C',
        bronze: '#A67845',
        'bronze-dark': '#8A6234',
        sand: '#DDD0BF',
        'soft-white': '#FFFDF8',
      },
      fontFamily: {
        // Self-hosted, see styles/fonts.css
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        eyebrow: '0.22em',
        wide: '0.08em',
        tightish: '-0.01em',
      },
      fontSize: {
        // Editorial display scale
        'display-sm': ['clamp(2rem, 4vw, 2.75rem)', { lineHeight: '1.05', letterSpacing: '-0.01em' }],
        'display-md': ['clamp(2.75rem, 6vw, 4.25rem)', { lineHeight: '1.02', letterSpacing: '-0.015em' }],
        'display-lg': ['clamp(3.5rem, 9vw, 7rem)', { lineHeight: '0.98', letterSpacing: '-0.02em' }],
      },
      maxWidth: {
        prose: '62ch',
      },
      transitionTimingFunction: {
        'soft-out': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
