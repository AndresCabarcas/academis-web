/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#7C3AED', // Violet-600
                    light: '#8B5CF6',   // Violet-500
                    dark: '#5B21B6',    // Violet-800
                    foreground: '#FFFFFF'
                },
                secondary: {
                    DEFAULT: '#F59E0B', // Amber-500
                    light: '#FBBF24',   // Amber-400
                    dark: '#D97706',    // Amber-600
                    foreground: '#FFFFFF'
                },
                accent: {
                    DEFAULT: '#06B6D4', // Cyan-500
                    light: '#22D3EE',   // Cyan-400
                    dark: '#0891B2',    // Cyan-600
                },
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                heading: ['Outfit', 'Inter', 'sans-serif'],
            },
            animation: {
                'blob': "blob 7s infinite",
                'fade-in': 'fadeIn 0.5s ease-out',
                'slide-up': 'slideUp 0.8s ease-out',
                'float': 'float 6s ease-in-out infinite',
            },
            keyframes: {
                blob: {
                    "0%": { transform: "translate(0px, 0px) scale(1)" },
                    "33%": { transform: "translate(30px, -50px) scale(1.1)" },
                    "66%": { transform: "translate(-20px, 20px) scale(0.9)" },
                    "100%": { transform: "translate(0px, 0px) scale(1)" },
                },
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { transform: 'translateY(40px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-20px)' },
                }
            }
        },
    },
    plugins: [],
}
