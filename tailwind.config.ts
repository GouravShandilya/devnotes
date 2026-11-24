import type { Config } from 'tailwindcss'

export default {
  content: [],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter Variable', 'Inter Fallback', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
      colors: {
        ink: '#0f172a',
        muted: '#475569',
        brand: { DEFAULT: '#4338ca', dark: '#3730a3', soft: '#eef2ff' },
      },
      maxWidth: { prose: '68ch' },
    },
  },
} satisfies Config
