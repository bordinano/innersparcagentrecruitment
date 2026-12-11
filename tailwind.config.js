/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { innersparc: { blue: "#222689", green: "#1C7D38", orange: "#FF9132" } }, fontFamily: { sans: ["var(--font-montserrat)", "Arial", "sans-serif"], decorative: ["var(--font-cinzel)", "serif"] } } },
  plugins: [],
};
