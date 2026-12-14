import type { Metadata } from 'next';
import { Cal_Sans, Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const calSans = Cal_Sans({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-cal',
  display: 'swap',
  // Next.js has no fallback metrics for Cal Sans; skip the auto fallback to silence the warning.
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: 'Rakit Works | Tech, Brand & Business Studio',
  description:
    'Engineers and a business owner. We ship custom software and help shape your brand, marketing, and daily workflows.',
  openGraph: {
    title: 'Rakit Works | Tech, Brand & Business Studio',
    description: 'Tech, brand, and ops for growing businesses in Indonesia.',
    type: 'website',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${inter.variable} ${calSans.variable} scroll-smooth`}>
      <body className="selection:bg-cal-900 selection:text-white">
        {/* Without JavaScript, show content that would otherwise wait for the scroll reveal. */}
        <noscript>
          <style>{'[data-reveal]{opacity:1!important;transform:none!important}'}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
