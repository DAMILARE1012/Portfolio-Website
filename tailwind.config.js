/** @type {import('tailwindcss').Config} */
const withAlpha = (variable) => `rgb(var(${variable}) / <alpha-value>)`

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: withAlpha('--color-base'),
          surface: withAlpha('--color-base-surface'),
          raised: withAlpha('--color-base-raised'),
        },
        line: 'var(--color-line)',
        ink: {
          DEFAULT: withAlpha('--color-ink'),
          muted: withAlpha('--color-ink-muted'),
          faint: withAlpha('--color-ink-faint'),
        },
        accent: {
          DEFAULT: withAlpha('--color-accent'),
          soft: withAlpha('--color-accent-soft'),
          dim: 'var(--color-accent-dim)',
          contrast: withAlpha('--color-accent-contrast'),
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      maxWidth: {
        content: '1160px',
      },
    },
  },
  plugins: [],
}
