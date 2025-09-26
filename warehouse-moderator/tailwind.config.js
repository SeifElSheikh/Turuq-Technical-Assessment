/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class", // toggle by adding/removing `dark` on <html>
  content: [
    // With /src structure
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    // Also cover projects without /src
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
   // tailwind.config.js
extend: {
  boxShadow: {
    custom: "0 4px 20px var(--shadow-color)",
    customHover: "0 10px 36px -2px var(--shadow-color)", // stronger + spread
  },
}

  },
  plugins: [
    // add plugins here later if needed (forms, typography, etc.)
  ],
};
