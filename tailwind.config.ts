import type { Config } from 'tailwindcss';
import tailwindcssAnimate from 'tailwindcss-animate';

export default {
  darkMode: ['selector', '[data-theme="dark"]'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/organisms/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1344px',
      },
    },
    extend: {
      screens: {
        tablet: '721px',
        desktop: '961px',
      },
      fontFamily: {
        display: [
          'var(--font-archivo-black)',
          'Archivo Black',
          'Arial Black',
          'sans-serif',
        ],
        archivo: [
          'var(--font-archivo-face)',
          'Archivo',
          'Helvetica Neue',
          'sans-serif',
        ],
        primary: [
          'var(--font-inter)',
          'Inter',
          'system-ui',
          'sans-serif',
        ],
        sans: [
          'var(--font-inter)',
          'Inter',
          'system-ui',
          'sans-serif',
        ],
        mono: ['var(--font-jetbrains-mono)', 'JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'display-lg': ['3.25rem', { lineHeight: '1.08', letterSpacing: '-0.03em' }],
        'display-md': ['2.25rem', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
      },
      maxWidth: {
        grid: '1344px',
      },
      colors: {
        border: 'var(--grid-line)',
        input: 'var(--rule)',
        ring: 'var(--accent)',
        background: 'var(--surface)',
        foreground: 'var(--ink)',
        primary: {
          DEFAULT: 'var(--accent)',
          foreground: 'var(--accent-ink)',
        },
        secondary: {
          DEFAULT: 'var(--surface-elevated)',
          foreground: 'var(--ink)',
        },
        destructive: {
          DEFAULT: 'var(--accent)',
          foreground: 'var(--accent-ink)',
        },
        muted: {
          DEFAULT: 'var(--surface-elevated)',
          foreground: 'var(--ink-muted)',
        },
        accent: {
          DEFAULT: 'var(--accent)',
          foreground: 'var(--accent-ink)',
          display: 'var(--accent-display)',
          mark: 'var(--accent-mark)',
          ink: 'var(--accent-ink)',
        },
        popover: {
          DEFAULT: 'var(--surface)',
          foreground: 'var(--ink)',
        },
        card: {
          DEFAULT: 'var(--surface)',
          foreground: 'var(--ink)',
        },
        ink: {
          DEFAULT: 'var(--ink)',
          muted: 'var(--ink-muted)',
        },
        surface: {
          DEFAULT: 'var(--surface)',
          elevated: 'var(--surface-elevated)',
          vellum: 'var(--surface-vellum)',
        },
        rule: {
          DEFAULT: 'var(--rule)',
          subtle: 'var(--rule-subtle)',
        },
        grid: {
          DEFAULT: 'var(--grid-line)',
          soft: 'var(--grid-line-soft)',
        },
      },
      borderRadius: {
        none: '0px',
        sm: '0px',
        DEFAULT: '0px',
        md: '0px',
        lg: '0px',
        xl: '0px',
        '2xl': '0px',
        '3xl': '0px',
        full: '0px',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },
  plugins: [tailwindcssAnimate],
} satisfies Config;
