import { createTheme } from '@mantine/core';

/**
 * A light "house style" so the app looks intentional out of the box.
 * Build your UI with Mantine components and these tokens.
 */
export const theme = createTheme({
  primaryColor: 'indigo',
  defaultRadius: 'md',
  fontFamily:
    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  headings: {
    fontWeight: '600',
  },
});
