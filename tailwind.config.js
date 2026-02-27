import daisyui from 'daisyui'

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [daisyui],
  daisyui: {
    themes: [
      {
        light: {
          ...require("daisyui/src/theming/themes")["light"],
          primary: "#4F46E5",        // Indigo
          secondary: "#EC4899",      // Pink
          accent: "#06B6D4",         // Cyan
          neutral: "#1F2937",        // Gray
          "base-100": "#FFFFFF",     // White background
          "base-200": "#F3F4F6",     // Light gray
          "base-300": "#E5E7EB",     // Medium gray
          info: "#3B82F6",           // Blue
          success: "#10B981",        // Green
          warning: "#F59E0B",        // Amber
          error: "#EF4444",          // Red
        },
      },
    ],
    darkTheme: false, // Disable dark theme
  },
}
