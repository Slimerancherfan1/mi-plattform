/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  safelist: [
    {
      pattern: /^(bg|text|border|from|to|ring)-(indigo|emerald|sky|amber|rose|purple|violet|orange|teal|slate|blue|red|cyan|lime|pink)-(50|100|200|300|400|500|600|700|800|900|950)$/
    },
    'sb-block',
    'sb-hat',
    'sb-event',
    'sb-motion',
    'sb-control',
    'sb-looks',
    'sb-var',
    'sb-pill',
    'sb-hex',
    'hotspot-pin'
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif']
      },
      boxShadow: {
        xs: '0 1px 2px 0 rgb(0 0 0 / 0.05)'
      }
    }
  },
  plugins: []
};
