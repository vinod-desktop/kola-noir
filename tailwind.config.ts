import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'bg-deep': 'var(--bg-deep)',
        'bg-section': 'var(--bg-section)',
        'bg-card': 'var(--bg-card)',
        caramel: 'var(--caramel)',
        'caramel-light': 'var(--caramel-light)',
        spice: 'var(--spice)',
        cream: 'var(--cream)',
        'cream-muted': 'var(--cream-muted)',
      },
      fontFamily: {
        serif: ['var(--font-cormorant)', 'serif'],
        sans: ['var(--font-inter)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
