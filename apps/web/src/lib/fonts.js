import localFont from 'next/font/local';

/**
 * Geist, self-hosted. `display: 'optional'` renders the system fallback when the font isn't
 * ready within the short block period, so text never reflows after first paint (no layout shift).
 * Repeat visits use the cached font. The fallback is size-adjusted to Geist's metrics.
 */
export const geistSans = localFont({
  src: '../fonts/Geist-Variable.woff2',
  variable: '--font-geist-sans',
  weight: '100 900',
  display: 'optional',
  adjustFontFallback: 'Arial',
  fallback: ['system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
});

export const geistMono = localFont({
  src: '../fonts/GeistMono-Variable.woff2',
  variable: '--font-geist-mono',
  weight: '100 900',
  display: 'optional',
  adjustFontFallback: false,
  fallback: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
});
