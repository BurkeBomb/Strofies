import type { Config } from 'tailwindcss'
export default {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: {
    colors: {
      brand: {
        blue: "#1E66F5",
        orange: "#F97316",
        ink: "#0b0b0d",
        sand: "#f6efe6"
      }
    }
  }},
  plugins: [],
} satisfies Config
