/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FFFAF5",
        primary: {
          DEFAULT: "#FF6B00",
          dk: "#CC5500",
          lt: "#FFD4A8",
        },
        ink: "#1A1A1A",
        sub: "#3D3D3D",
        muted: "#888888",
        border: "#F0E8DF",
        input: "#FFF3EA",
        filled: "#FFE8D4",
      },
      fontFamily: {
        lora: ["Lora", "Georgia", "serif"],
        inter: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        btn: "0 4px 20px rgba(255,107,0,0.30)",
      },
    },
  },
  plugins: [],
};
