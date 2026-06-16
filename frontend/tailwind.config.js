/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        paper: "#F7F5F0",
        ink: "#161412",
        "ink-soft": "#4A4640",
        line: "#D8D2C5",
        accent: "#8A6F3F",
        white: "#FFFFFF",
        "wa-green": "#25D366"
      },
      fontFamily: {
        serif: ["Fraunces", "Georgia", "serif"],
        sans: ["\"Google Sans Flex\"", "Inter", "sans-serif"]
      },
      animation: {
        fadeInUp: "fadeInUp 0.8s ease-out forwards",
        slideInRight: "slideInRight 0.4s ease-out forwards",
        scalePulse: "scalePulse 2s ease-in-out infinite"
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(10px)" },
          "100%": { opacity: "1", transform: "translateX(0)" }
        },
        scalePulse: {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.02)" }
        }
      }
    }
  },
  plugins: []
};
