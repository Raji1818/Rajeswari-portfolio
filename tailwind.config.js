/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      boxShadow: {
        glow: '0 0 40px rgba(56, 189, 248, 0.18)',
        card: '0 24px 80px rgba(15, 23, 42, 0.5)',
      },
      backgroundImage: {
        'grid-fade':
          'radial-gradient(circle at top, rgba(59,130,246,0.16), transparent 30%), radial-gradient(circle at bottom, rgba(168,85,247,0.18), transparent 28%)',
      },
    },
  },
  plugins: [],
}
