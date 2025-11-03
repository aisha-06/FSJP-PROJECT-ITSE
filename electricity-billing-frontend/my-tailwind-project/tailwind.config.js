/** @type {import('tailwindcss').Config} */
module.exports = {
  // Enable dark mode
  darkMode: 'class', // Use 'class' strategy; you can toggle dark mode by adding 'class="dark"' to body

  // Paths to all your template files
  content: [
    "./src/**/*.{js,ts,jsx,tsx,html}"
  ],

  theme: {
    extend: {
      colors: {
        primary: "#1D4ED8",    // blue
        secondary: "#9333EA",  // purple
        accent: "#FBBF24",     // yellow
        darkBg: "#1F2937",     // dark background
        lightBg: "#F3F4F6",    // light background
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        serif: ["Merriweather", "serif"],
        mono: ["Fira Code", "monospace"],
      },
      spacing: {
        128: "32rem",
        144: "36rem",
      },
      borderRadius: {
        xl: "1.5rem",
      },
      boxShadow: {
        'custom-light': '0 4px 6px rgba(0,0,0,0.05)',
        'custom-dark': '0 4px 6px rgba(0,0,0,0.5)',
      },
    },
  },

  plugins: [
    require("@tailwindcss/forms"),
    require("@tailwindcss/typography"),
  ],
};
