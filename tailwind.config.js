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
        // Alta Zenith brand tokens — change these to re-theme the whole site
        ink: '#0a0a0c', // page background
        surface: '#131317', // cards
        raised: '#1b1b21', // hover / inputs
        line: '#26262e', // borders
        muted: '#8b8b98', // secondary text
        accent: {
          DEFAULT: '#d4ff3a', // electric lime
          hover: '#c2ee22',
          soft: 'rgba(212,255,58,0.12)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
