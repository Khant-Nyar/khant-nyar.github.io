/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{ts,tsx}"],
    theme: {
        extend: {
            colors: {
                accent: "#18d26e",
                accentDark: "#2c7a33",
                teal: "#15a3ba",
                dark: "#151515",
            },
            fontFamily: {
                sans: ["Raleway", "sans-serif"],
                display: ["Poppins", "sans-serif"],
            },
            keyframes: {
                "fade-up": { from: { opacity: "0", transform: "translateY(14px)" }, to: { opacity: "1", transform: "none" } },
                "slide-down": { from: { opacity: "0", transform: "translateY(-100%)" }, to: { opacity: "1", transform: "none" } },
                "fade-in": { from: { opacity: "0" }, to: { opacity: "1" } },
                "sheet-up": { from: { transform: "translateY(100%)" }, to: { transform: "none" } },
            },
            animation: {
                "fade-up": "fade-up .45s ease-out both",
                "slide-down": "slide-down .4s ease-out both",
                "fade-in": "fade-in .3s ease-out both",
                "sheet-up": "sheet-up .3s cubic-bezier(.2, .8, .2, 1) both",
            },
        },
    },
    plugins: [],
};
