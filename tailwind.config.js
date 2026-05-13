/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'SF Pro Display', 'Segoe UI', 'system-ui', 'sans-serif'],
      },
      colors: {
        shell: '#f4f6f8',
        ink: '#202a32',
        muted: '#7d8993',
        teal: '#37c8c5',
        cyan: '#65d7f4',
        coral: '#ff957d',
        peach: '#ffd1a7',
      },
      boxShadow: {
        soft: '0 24px 70px rgba(85, 101, 117, 0.16)',
        insetGlow: 'inset 0 1px 0 rgba(255,255,255,0.88), inset 0 -18px 50px rgba(151,169,190,0.12)',
      },
    },
  },
  plugins: [],
};
