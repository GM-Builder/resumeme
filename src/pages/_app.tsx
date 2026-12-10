import '../styles/globals.css';
import type { AppProps } from 'next/app';
import { IBM_Plex_Mono, Instrument_Serif, Inter, Inter_Tight } from 'next/font/google';
import Layout from '../components/layout';

/* Kretya type recipe: Inter Tight for headings, Inter for body,
   Instrument Serif Italic as a rare accent. */
const display = Inter_Tight({
  subsets: ['latin'],
  weight: ['500', '600'],
  variable: '--font-display',
  display: 'swap',
});

const sans = Inter({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-sans',
  display: 'swap',
});

const accent = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['italic'],
  variable: '--font-accent',
  display: 'swap',
});

const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <div className={`font-scope ${display.variable} ${sans.variable} ${accent.variable} ${mono.variable}`}>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </div>
  );
}

export default MyApp;
