/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./hooks/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        base: "#09090B",
        surface: "#18181B",
        elevated: "#27272A",
        border: "#3F3F46",
        subtle: "#27272A",
        primary: "#FAFAFA",
        secondary: "#A1A1AA",
        tertiary: "#71717A",
        positive: "#22C55E",
        positiveMuted: "#166534",
        negative: "#EF4444",
        negativeMuted: "#991B1B",
        warning: "#F59E0B",
        info: "#0EA5E9",
        tonstakers: "#6366F1",
        stonfi: "#22D3EE",
        dedust: "#F97316",
      },
      boxShadow: {
        panel: "0 24px 60px rgba(0, 0, 0, 0.35)",
      },
      borderRadius: {
        lg2: "16px",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      transitionDuration: {
        200: "200ms",
      },
    },
  },
  plugins: [],
};
