/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0d631b',
          container: '#2e7d32',
          fixed: '#a3f69c',
          'fixed-dim': '#88d982',
        },
        secondary: {
          DEFAULT: '#2a6b2c',
          container: '#acf4a4',
          fixed: '#acf4a4',
          'fixed-dim': '#91d78a',
        },
        tertiary: {
          DEFAULT: '#4d5950',
          container: '#657167',
          fixed: '#d9e6da',
          'fixed-dim': '#bdcabe',
        },
        surface: {
          DEFAULT: '#f9f9f9',
          dim: '#dadada',
          bright: '#f9f9f9',
          variant: '#e2e2e2',
          container: {
            lowest: '#ffffff',
            low: '#f3f3f3',
            DEFAULT: '#eeeeee',
            high: '#e8e8e8',
            highest: '#e2e2e2',
          }
        },
        'on-surface': '#1a1c1c',
        'on-surface-variant': '#40493d',
        'outline': '#707a6c',
        'outline-variant': '#bfcaba',
        'background': '#f9f9f9',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        'sm': '0.125rem',
        'DEFAULT': '0.25rem',
        'md': '0.375rem',
        'lg': '0.5rem',
        'xl': '0.75rem',
        'full': '9999px',
      },
      spacing: {
        'base': '4px',
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '40px',
      },
      maxWidth: {
        'container': '1200px',
      },
      boxShadow: {
        'low': '0px 2px 12px rgba(0,0,0,0.05)',
        'high': '0px 8px 24px rgba(0,0,0,0.08)',
      }
    },
  },
  plugins: [],
}
