/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx,html}',
    './app/**/*.{js,jsx,ts,tsx,html}',
  ],
  theme: {
    extend: {
      colors: {
        // map semantic names to CSS variables for runtime theming
        'brand-primary': 'var(--brand-primary)',
        'brand-secondary': 'var(--brand-secondary)',
        'brand-accent': 'var(--brand-accent)',
        'brand-cream': 'var(--brand-cream)',
        'churro-bg': 'var(--churro-bg)',
        // also provide a grouped namespace
        brand: {
          primary: 'var(--brand-primary)',
          secondary: 'var(--brand-secondary)',
          accent: 'var(--brand-accent)',
          cream: 'var(--brand-cream)',
        },
      },
    },
  },
  plugins: [],
};
