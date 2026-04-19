/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#f2ebe0",      // paper-white for the academic side
        paper: "#0d0d0f",    // near-black for the production side
        rule: "#242427",     // subtle divider lines
        accent: "#ff6b35",   // alert orange (anomaly-detection nod)
        muted: "#787680",
        codegreen: "#50fa7b",
      },
      fontFamily: {
        serif: ['Georgia', 'Cambria', 'serif'],
        sans: ['ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'Consolas', 'monospace'],
      },
      animation: {
        blink: "blink 1.2s ease-in-out infinite",
        "scan-line": "scan 8s linear infinite",
        "fade-in-up": "fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
      },
      keyframes: {
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.25" },
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
