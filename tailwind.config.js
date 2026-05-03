/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-main': '#FFFAF5',
        'bg-card': '#FFFFFF',
        'bg-input': '#FFF3EA',
        'bg-selected': '#FFF3EA',
        'bg-premium': '#FFF3EA',
        'primary': '#FF6B00',
        'primary-dk': '#CC5500',
        'primary-lt': '#FFD4A8',
        'color-black': '#1A1A1A',
        'color-dark': '#3D3D3D',
        'color-muted': '#888888',
        'color-border': '#F0E8DF',
        'color-filled': '#FFE8D4',
      },
      fontFamily: {
        lora: ['Lora', 'Georgia', 'serif'],
        inter: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '24px',
      },
    },
  },
  plugins: [],
}
