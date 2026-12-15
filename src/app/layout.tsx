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

// Saved choice wins; otherwise follow the device. Static string, no user input.
const THEME_SCRIPT = `try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}`;

const DESCRIPTION = 'Dari aplikasi yang dipakai tim setiap hari, sampai brand yang diingat pelanggan.';

export const metadata: Metadata = {
  // Makes the share image URL absolute, which WhatsApp and others need.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://rakit.works'),
  title: 'Rakit Works | Tech, Brand & Business Studio',
  description: DESCRIPTION,
  openGraph: {
    title: 'Rakit Works | Tech, Brand & Business Studio',
    description: DESCRIPTION,
    url: '/',
    siteName: 'Rakit Works',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rakit Works | Tech, Brand & Business Studio',
    description: DESCRIPTION,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${inter.variable} ${calSans.variable} scroll-smooth`} suppressHydrationWarning>
      <head>
        {/* Set the theme before the first paint, so dark mode never flashes white. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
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
