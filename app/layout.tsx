import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Inter } from 'next/font/google';
import CustomCursor from '@/components/CustomCursor';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Kola Noir — Darkness, Bottled. Small-Batch Craft Cola.',
  description:
    'Slow-brewed kola nut. Real spice. Nothing synthetic. Handcrafted small-batch craft cola.',
  openGraph: {
    images: ['/frames/frame_0001.webp'],
  },
};

export const viewport: Viewport = {
  themeColor: '#0A0503',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="page-fade-in">
        <svg className="grain-overlay" xmlns="http://www.w3.org/2000/svg">
          <filter id="grainFilter">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.85"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#grainFilter)" />
        </svg>
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
