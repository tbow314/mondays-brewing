const path = require('path')

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    path.join(__dirname, 'app/**/*.{ts,tsx}'),
    path.join(__dirname, 'components/**/*.{ts,tsx}'),
  ],
  theme: {
    extend: {
      colors: {
        'surface-tint': '#66d6e7',
        'surface-container-lowest': '#0e0e0e',
        'outline': '#879395',
        'surface-container-highest': '#353534',
        'outline-variant': '#3d494b',
        'inverse-surface': '#e5e2e1',
        'secondary': '#ffd88d',
        'background': '#131313',
        'surface': '#131313',
        'primary-fixed': '#97f0ff',
        'surface-container-low': '#1c1b1b',
        'primary-container': '#1b9faf',
        'on-primary-container': '#002f35',
        'surface-container-high': '#2a2a2a',
        'secondary-container': '#f7b600',
        'tertiary-container': '#00a1a1',
        'primary-fixed-dim': '#66d6e7',
        'surface-bright': '#393939',
        'surface-dim': '#131313',
        'error-container': '#93000a',
        'on-primary': '#00363d',
        'tertiary': '#48dada',
        'on-surface-variant': '#bcc9cb',
        'primary': '#66d6e7',
        'secondary-fixed': '#ffdea3',
        'on-tertiary-container': '#002f2f',
        'on-surface': '#e5e2e1',
        'error': '#ffb4ab',
        'on-background': '#e5e2e1',
        'surface-variant': '#353534',
        'surface-container': '#201f1f',
      },
      fontFamily: {
        headline: ['var(--font-newsreader)', 'serif'],
        body: ['var(--font-inter)', 'sans-serif'],
        label: ['var(--font-manrope)', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '0.125rem',
        lg: '0.25rem',
        xl: '0.5rem',
        full: '0.75rem',
      },
    },
  },
  plugins: [],
}
