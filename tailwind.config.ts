import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        sage: 'rgb(var(--color-sage-rgb, 197 203 176) / <alpha-value>)',
        'sage-dark': 'rgb(var(--color-sage-dark-rgb, 156 164 133) / <alpha-value>)',
        'sage-deep': 'rgb(var(--color-sage-deep-rgb, 92 100 73) / <alpha-value>)',
        blush: 'rgb(var(--color-blush-rgb, 242 220 226) / <alpha-value>)',
        'soft-pink': 'rgb(var(--color-soft-pink-rgb, 248 233 237) / <alpha-value>)',
        ivory: 'rgb(var(--color-ivory-rgb, 250 247 240) / <alpha-value>)',
        gold: 'rgb(var(--color-gold-rgb, 201 170 121) / <alpha-value>)',
        'gold-light': 'rgb(var(--color-gold-light-rgb, 223 203 168) / <alpha-value>)',
        'gold-deep': 'rgb(var(--color-gold-deep-rgb, 142 111 62) / <alpha-value>)',
        ink: 'rgb(var(--color-text-rgb, 64 58 56) / <alpha-value>)',
        'ink-muted': 'rgb(var(--color-text-muted-rgb, 104 94 90) / <alpha-value>)',
      },
      fontFamily: {
        heading: ['"Cormorant Garamond"', '"Noto Serif Devanagari"', 'Georgia', 'serif'],
        display: ['"Playfair Display"', '"Cormorant Garamond"', '"Noto Serif Devanagari"', 'Georgia', 'serif'],
        script: ['"Great Vibes"', '"Cormorant Garamond"', 'Georgia', 'cursive'],
        body: ['"Lato"', '"Noto Serif Devanagari"', 'system-ui', 'sans-serif'],
        hindi: ['"Noto Serif Devanagari"', '"Cormorant Garamond"', 'serif'],
      },
      screens: {
        short: { raw: '(max-height: 500px)' },
      },
    },
  },
  plugins: [],
} satisfies Config;
