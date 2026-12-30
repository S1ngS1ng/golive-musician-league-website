import { type ReactNode } from 'react';
import type { Metadata } from 'next';
import '@mantine/core/styles.css';
import {
  MantineProvider,
  ColorSchemeScript,
  mantineHtmlProps,
} from '@mantine/core';
import { theme } from '../theme';
import { NavHeader } from '../components/nav-header/nav-header';
import { NavThemeToggle } from '../components/nav-theme-toggle/nav-theme-toggle';
import { Footer } from '../components/footer/footer';

export const metadata: Metadata = {
  title: {
    default: 'GoLive Musician’s League',
    template: '%s | GoLive Musician’s League',
  },
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode
}>) {
  return (
    <html lang="en" {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript />
        <link rel="shortcut icon" href="/favicon.ico" />
        <meta
          name="viewport"
          content="minimum-scale=1, initial-scale=1, width=device-width, user-scalable=no"
        />
      </head>
      <body>
        <MantineProvider theme={theme} defaultColorScheme="auto">
          <NavHeader>
            <NavThemeToggle />
          </NavHeader>
          <main>
            {children}
          </main>
          <Footer/>
        </MantineProvider>
      </body>
    </html>
  );
}
