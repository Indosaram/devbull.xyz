/* eslint-disable @typescript-eslint/no-require-imports */
// @ts-check
/** @type {import("tailwindcss").Config } */
module.exports = {
  theme: {
    extend: {
      typography: () => ({
        DEFAULT: {
          css: {
            color: 'var(--ink-secondary)',
            a: {
              color: 'var(--accent-primary)',
              '&:hover': {
                color: 'var(--accent-primary-hover)',
              },
              code: { color: 'var(--accent-primary)' },
            },
            'h1,h2,h3,h4': {
              color: 'var(--ink-primary)',
              fontWeight: '700',
              letterSpacing: '-0.025em',
            },
            blockquote: {
              borderLeftWidth: '1px',
              borderLeftColor: 'var(--border-strong)',
              fontStyle: 'normal',
              color: 'var(--ink-secondary)',
            },
            'code::before': {
              content: '""',
            },
            'code::after': {
              content: '""',
            },
            code: {
              color: 'var(--ink-primary)',
            },
          },
        },
        invert: {
          css: {
            color: 'var(--ink-secondary)',
            a: {
              color: 'var(--accent-primary)',
              '&:hover': {
                color: 'var(--accent-primary-hover)',
              },
              code: { color: 'var(--accent-primary)' },
            },
            'h1,h2,h3,h4,h5,h6': {
              color: 'var(--ink-primary)',
            },
            blockquote: {
              borderLeftWidth: '1px',
              borderLeftColor: 'var(--border-strong)',
              fontStyle: 'normal',
              color: 'var(--ink-secondary)',
            },
            'code::before': {
              content: '""',
            },
            'code::after': {
              content: '""',
            },
            code: {
              color: 'var(--ink-primary)',
            },
          },
        },
      }),
    },
  },
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/typography')],
}
