/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "hsl(210 40% 98%)",
        accent: "hsl(240 5% 64.9%)",
        bg: "hsl(220 14% 96%)",
        surface: "hsl(0 0% 100%)",
        text: "hsl(222.2 84% 4.9%)",
        border: "hsl(214.3 31.8% 91.4%)",
        success: "hsl(142.1 76.2% 36.3%)",
        danger: "hsl(0 84.2% 60.2%)",
      },
    },
  },
  plugins: [],
}