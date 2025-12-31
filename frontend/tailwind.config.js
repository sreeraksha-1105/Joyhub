/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                joy: {
                    blue: '#E0F7FA', // Light cyan/blue
                    green: '#E8F5E9', // Light green
                    lavender: '#F3E5F5', // Lavender
                    pink: '#FCE4EC', // Light pink
                    primary: '#4FC3F7', // Brighter blue for buttons
                    text: '#263238', // Dark grey for text
                    accent: '#FF4081', // Pink accent
                }
            }
        },
    },
    plugins: [],
}
