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
                background: "var(--background)",
                foreground: "var(--foreground)",
                "cinema-black": "#050505",
                "sheen-gold": "#D4AF37",
                "action-red": "#E63946",
                "poster-white": "#F1F1F1",

                // Genre Colors
                "sci-fi-cyan": "#00f3ff",
                "neon-purple": "#bc13fe",
                "prime-blue": "#00A8E1",
                "hulu-green": "#1ce783",
                primary: "#C5A059",
                secondary: "#1A1A1A",
                accent: "#E63946",
            },

            fontFamily: {
                sans: ["var(--font-inter)"],
                mono: ["var(--font-jetbrains-mono)"],
            },
        },
    },
    plugins: [],
};
export default config;
