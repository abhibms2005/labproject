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
          bg: '#121722',
          card: '#181f2e',
          panel: '#1d2536',
          border: '#263044',
          subtle: '#151b28',
          hover: '#1f2738'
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
