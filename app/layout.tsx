import type { Metadata, Viewport } from 'next';
import { Inter_Tight, Instrument_Serif } from 'next/font/google';
import 'lenis/dist/lenis.css';
import './globals.css';

const sans = Inter_Tight({ subsets: ['latin'], weight: ['300', '400', '500', '600'], variable: '--font-sans', display: 'swap' });
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-serif', display: 'swap' });

export const metadata: Metadata = {
  title: 'Naushad Virani Pictures | Wedding & Event Photographer',
  description: 'Naushad Virani Pictures: wedding and event photography for every culture. Nikah, Hindu, Sikh, Christian and civil weddings, Mehndi, Sangeet, baby showers, Eid, Diwali and more. Now booking 2027.',
  icons: { icon: '/favicon.svg' },
  openGraph: {
    title: 'Naushad Virani Pictures | Wedding & Event Photographer',
    description: 'Weddings and events of every culture. Now booking 2027.',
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
