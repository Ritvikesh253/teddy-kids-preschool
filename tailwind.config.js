/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'sky-soft': '#E0F2FE',
                'sky-light': '#F0F9FF',
                honey: '#F59E0B',
                'honey-light': '#FCD34D',
                lavender: '#E9D5FF',
                'lavender-light': '#F3E8FF',
            },
            fontFamily: {
                display: ['Quicksand', 'ui-sans-serif', 'system-ui', 'sans-serif'],
                body: ['Nunito', 'ui-sans-serif', 'system-ui', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
