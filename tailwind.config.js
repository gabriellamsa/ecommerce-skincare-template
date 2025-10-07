/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        coral: {
          50: '#fef9f5',
          100: '#fdf2e9',
          200: '#fbe4d3',
          300: '#f8d6bd',
          400: '#f5c8a7',
          500: '#f2ba91',
          600: '#e8a87a',
          700: '#de9663',
          800: '#d4844c',
          900: '#ca7235',
        },
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'monospace'],
      },
    },
  },
  plugins: [],
}
