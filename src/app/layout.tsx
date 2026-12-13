import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Rakit Works — Software Studio & Digital Workshop',
  description:
    'Independent software studio in Indonesia led by engineers and business operators. Modular digital products, clear interfaces, and custom operational tools.',
  openGraph: {
    title: 'Rakit Works — Assembled to Work',
    description:
      'Independent software studio in Indonesia building modular digital products, interfaces, and custom tools for real-world operations.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${jetBrainsMono.variable} scroll-smooth`}>
      <body className="font-sans bg-[#FAFAFA] text-[#111111] antialiased">{children}</body>
    </html>
  );
}
