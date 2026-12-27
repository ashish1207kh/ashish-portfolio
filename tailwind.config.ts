import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#FAFAFA',
        surface: '#FFFFFF',
        ink: '#101010',
        muted: '#777777',
        accent: '#0057FF',
        'accent-soft': '#EAF2FF',
        border: '#E5E7EB',
        footer: '#080808',
      },
      fontFamily: {
        sans: ['var(--font-geist)', 'var(--font-manrope)', 'sans-serif'],
        display: ['var(--font-inter-tight)', 'var(--font-geist)', 'sans-serif'],
        manrope: ['var(--font-manrope)', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'monospace'],
      },
    },
  },
  plugins: [],
};

export default config;
