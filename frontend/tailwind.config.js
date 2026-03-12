/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        heading: ['"Sora"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif']
      },
      colors: {
        navy: {
          900: '#020617',
          800: '#0f172a',
          700: '#1e293b'
        },
        electric: '#3b82f6',
        success: '#22c55e'
      }
    }
  },
  plugins: []
};

