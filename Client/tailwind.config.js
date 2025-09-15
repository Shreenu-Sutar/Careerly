/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        neon: {
          pink: '#7091E6',
          purple: '#3D52A0',
          cyan: '#8697C4',
          magenta: '#ADBBDA',
          green: '#7091E6',
          blue: '#3D52A0',
        },
        careerly: {
          'dark-blue': '#3D52A0',
          'bright-blue': '#7091E6',
          'muted-blue': '#8697C4',
          'cool-gray': '#ADBBDA',
          'light-lavender': '#EDE8F5',
        },
        glass: {
          light: 'rgba(255, 255, 255, 0.1)',
          dark: 'rgba(0, 0, 0, 0.1)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite alternate',
        'gradient-shift': 'gradient-shift 3s ease infinite',
      },
      keyframes: {
        'glow-pulse': {
          '0%': { boxShadow: '0 0 20px rgba(255, 111, 216, 0.3)' },
          '100%': { boxShadow: '0 0 30px rgba(255, 111, 216, 0.6)' },
        },
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
    },
  },
  plugins: [],
};