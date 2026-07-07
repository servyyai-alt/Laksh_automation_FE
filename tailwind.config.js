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
          DEFAULT: "#0077FF",
          dark: "#0056b3",
          light: "#3392FF",
        },
        secondary: {
          DEFAULT: "#00B4D8",
          dark: "#0090ad",
          light: "#33c3e0",
        },
        accent: {
          DEFAULT: "#48CAE4",
          light: "#ade8f4",
          dark: "#0077b6",
        },
        waterBg: {
          DEFAULT: "#F4FBFF",
          dark: "#0a192f", // for dark sections
          card: "rgba(244, 251, 255, 0.7)"
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
      },
      animation: {
        'wave-slow': 'wave 15s linear infinite',
        'wave-fast': 'wave 8s linear infinite',
        'float-bubble-1': 'floatBubble 12s ease-in-out infinite',
        'float-bubble-2': 'floatBubble 18s ease-in-out infinite',
        'float-bubble-3': 'floatBubble 15s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
      },
      keyframes: {
        wave: {
          '0%': { transform: 'translateX(0)' },
          '50%': { transform: 'translateX(-25%)' },
          '100%': { transform: 'translateX(-50%)' }
        },
        floatBubble: {
          '0%': { transform: 'translateY(100vh) scale(0.6)', opacity: '0' },
          '10%': { opacity: '0.4' },
          '90%': { opacity: '0.4' },
          '100%': { transform: 'translateY(-10vh) scale(1.2)', opacity: '0' }
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 10px rgba(0, 180, 216, 0.4)' },
          '50%': { boxShadow: '0 0 25px rgba(0, 180, 216, 0.8)' }
        }
      }
    },
  },
  plugins: [],
}
