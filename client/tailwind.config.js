/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bone: '#E8E1CF',
        paper: '#F3EEDF',
        ink: '#0B0C0A',
        vermilion: '#FF4B14',
        ledger: '#12261D',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', 'Arial Narrow', 'Impact', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      transitionTimingFunction: { out: 'cubic-bezier(.16,1,.3,1)', io: 'cubic-bezier(.7,0,.2,1)' },
    },
  },
  plugins: [],
};
