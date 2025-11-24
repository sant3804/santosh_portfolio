/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        terminal: {
          dark: '#0a0f0a',
          green: '#15ff77',
          blue: '#4afcff',
          purple: '#BC7CFF',
          yellow: '#ffd900',
          red: '#ff3e3e',
        }
      },
      fontFamily: {
        mono: ['Fira Code', 'JetBrains Mono', 'Source Code Pro', 'monospace'],
      },
      animation: {
        'blink': 'blink 1s step-end infinite',
        'typing': 'typing 2s steps(40, end)',
        'scan': 'scan 8s linear infinite',
        'flicker': 'flicker 0.15s infinite',
      },
      keyframes: {
        blink: {
          '0%, 50%': { opacity: '1' },
          '51%, 100%': { opacity: '0' },
        },
        typing: {
          'from': { width: '0' },
          'to': { width: '100%' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        flicker: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
      },
      boxShadow: {
        'neon-green': '0 0 5px theme(colors.terminal.green), 0 0 20px theme(colors.terminal.green)',
        'neon-blue': '0 0 5px theme(colors.terminal.blue), 0 0 20px theme(colors.terminal.blue)',
        'neon-purple': '0 0 5px theme(colors.terminal.purple), 0 0 20px theme(colors.terminal.purple)',
      }
    },
  },
  plugins: [],
}
