module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#090d16',
          card: '#0e1422',
          panel: '#111827',
          border: '#1c2536',
          subtle: '#0c111d',
          hover: '#161f30'
        },
        primary: {
          DEFAULT: '#3b82f6',
          light: '#60a5fa',
          dark: '#2563eb'
        },
        warning: {
          DEFAULT: '#f59e0b',
          dark: '#d97706'
        },
        danger: {
          DEFAULT: '#ef4444',
          dark: '#dc2626'
        },
        accent: {
          green: '#10b981',
          emerald: '#34d399',
          purple: '#8b5cf6'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'Consolas', 'monospace'],
      }
    },
  },
  plugins: [],
};
