/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#0F2B5B',
        brandblue: '#1E5FD8',
        brandgreen: '#159A60',
        ink: '#172033',
        muted: '#667085',
        line: '#E4E7EC',
        surface: '#F5F7FA',
      },
      fontFamily: {
        sans: ['Pretendard', 'Noto Sans JP', 'Noto Sans SC', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
