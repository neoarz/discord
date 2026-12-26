import type { ReactNode } from 'react';
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router';
import { useKeyboardMode } from './keyboard-mode';
import regular from '#assets/fonts/gg-sans-500.woff2';
import semibold from '#assets/fonts/gg-sans-600.woff2';
import '../styles/fonts.css';
import './docs/fonts.css';
import './app.css';

/** On every page above the fold, so the text does not appear in another font first. */
const PRELOADED_FONTS = [regular, semibold, '/fonts/ginto-nord-800.woff2'];

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Discord UI</title>
        <link rel="icon" href="/images/docs/favicon.png" />
        {PRELOADED_FONTS.map((href) => <link key={href} rel="preload" as="font" type="font/woff2" crossOrigin="" href={href} />)}
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  useKeyboardMode();
  return <Outlet />;
}
