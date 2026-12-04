import type { Metadata, Viewport } from 'next';
import { Inter_Tight, Instrument_Serif } from 'next/font/google';
import 'lenis/dist/lenis.css';
import './globals.css';

const sans = Inter_Tight({ subsets: ['latin'], weight: ['300', '400', '500', '600'], variable: '--font-sans', display: 'swap' });
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-serif', display: 'swap' });

export const metadata: Metadata = {
  title: 'Naushad Virani Pictures | Desi Wedding Photographer',
  description: 'Naushad Virani Pictures: desi wedding photography for Nikah, Mehndi, Baraat, Walima and white weddings. Every story told like a film. Now booking 2027.',
  icons: { icon: '/favicon.svg' },
  openGraph: {
    title: 'Naushad Virani Pictures | Desi Wedding Photographer',
    description: 'Nikah · Mehndi · Baraat · Walima · White weddings. Now booking 2027.',
    images: ['/images/full/nvp-04.jpg'],
    type: 'website',
  },
};

export const viewport: Viewport = { themeColor: '#f1f0ec', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
