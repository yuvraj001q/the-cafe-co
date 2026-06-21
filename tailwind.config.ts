import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: "#FFFDF8",
          100: "#FFF9F3",
          200: "#FAF3E8",
          300: "#F5EBD8",
          400: "#EDE0C8",
        },
        coffee: {
          50: "#F5EDE6",
          100: "#E8D5C4",
          200: "#D4B89A",
          300: "#B8956F",
          400: "#8B6F52",
          500: "#6F4E37",
          600: "#5A3D2A",
          700: "#452E1F",
          800: "#301F14",
          900: "#1B110A",
        },
        amber: {
          50: "#FEF7EC",
          100: "#FDECD0",
          200: "#FBD9A1",
          300: "#F4C06A",
          400: "#E89F31",
          500: "#D48B1F",
          600: "#B07218",
          700: "#8C5A12",
          800: "#68430D",
          900: "#442C08",
        },
        terracotta: {
          50: "#FDF3ED",
          100: "#FAE3D4",
          200: "#F5C5A8",
          300: "#E9A07A",
          400: "#D97A4A",
          500: "#C4622F",
          600: "#A44E24",
          700: "#843C1B",
          800: "#632B13",
          900: "#431C0C",
        },
        olive: {
          50: "#F2F5EE",
          100: "#E4EBD9",
          200: "#C8D6B2",
          300: "#A7BD87",
          400: "#7A8B5A",
          500: "#657548",
          600: "#505E39",
          700: "#3C472B",
          800: "#28301E",
          900: "#141910",
        },
      },
      fontFamily: {
        heading: ["var(--font-playfair)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      borderRadius: {
        lg: "1rem",
        md: "0.75rem",
        sm: "0.5rem",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "slide-up": "slideUp 0.6s ease-out forwards",
        "slide-in-left": "slideInLeft 0.6s ease-out forwards",
        "scale-in": "scaleIn 0.4s ease-out forwards",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(30px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        slideInLeft: {
          "0%": { transform: "translateX(-30px)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" },
        },
        scaleIn: {
          "0%": { transform: "scale(0.95)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
