/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#F6F7FB',
        surface: '#FFFFFF',
        'surface-muted': '#EEF0F8',
        hairline: '#DFE3F0',
        ink: {
          DEFAULT: '#16142A',
          secondary: '#524F70',
          muted: '#767396',
        },
        royal: {
          DEFAULT: '#2D1B69',
          deep: '#1D1147',
          accent: '#4C1D95',
        },
        primary: {
          DEFAULT: '#C2410C',
          hover: '#9A3412',
          tint: '#FFF3EB',
        },
        sky: {
          data: '#0284C7',
          tint: '#E0F2FE',
        },
      },
      fontFamily: {
        sans: ['"Public Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['"Bricolage Grotesque"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"Public Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
