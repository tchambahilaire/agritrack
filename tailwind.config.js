/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Couleurs personnalisées
        'agri-dark': '#1B4332',
        'agri-forest': '#2D6A4F',
        'agri-green': '#40916C',
        'agri-mint': '#52B788',
        'agri-cream': '#F8F9FA',
        'agri-ochre': '#D4A373',
        'agri-gold': '#E9C46A',
        'agri-earth': '#7F5539',
      },
    },
  },
  plugins: [],
}
