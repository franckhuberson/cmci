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
                'ivory-orange': '#E67E22',
                'ivory-orange-dark': '#D35400',
                'ivory-green': '#27AE60',
                'ivory-green-dark': '#1E8449',
            }
        },
    },
    plugins: [],
}