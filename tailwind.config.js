// tailwind.config.js

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{vue,js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'ivory-orange': '#FF8200',
                'ivory-green': '#009A44',
            }
        },
    },
    plugins: [],
};