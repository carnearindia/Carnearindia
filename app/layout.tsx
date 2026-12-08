import type { Metadata, Viewport } from 'next';
import '@/styles/globals.css';
import '@/styles/preloader.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { SmoothScroll } from '@/components/SmoothScroll';
import { Preloader } from '@/components/Preloader';
import { Navbar } from '@/components/Navbar';
import { WhatsAppWidget } from '@/components/WhatsAppWidget';

export const metadata: Metadata = {
  metadataBase: new URL('https://carnear.in'),
  title: {
    default: 'CARNEAR — Pure Automotive Aura',
    template: '%s | CARNEAR',
  },
  description:
    'Your automotive needs, brought together through one dependable service platform: Buy & Sell, Car Rentals, Driving School, and Roadside Assistance.',
  applicationName: 'CARNEAR',
  keywords: [
    'CARNEAR',
    'Carnear India',
    'used cars',
    'buy car',
    'sell car',
    'car rentals',
    'driving school',
    'roadside assistance',
    'automotive platform',
  ],
  authors: [{ name: 'CARNEAR' }],
  creator: 'CARNEAR',
  publisher: 'CARNEAR',
  icons: {
    icon: [
      { url: '/assets/brand/carnear_logo_dark.svg', type: 'image/svg+xml' },
      { url: '/assets/brand/carnear-logo-dark.png', sizes: '32x32', type: 'image/png' },
    ],
    shortcut: '/assets/brand/carnear_logo_dark.svg',
    apple: [
      { url: '/carnear-official-logo.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://carnear.in',
    siteName: 'CARNEAR',
    title: 'CARNEAR — Pure Automotive Aura',
    description:
      'Your automotive needs, brought together through one dependable service platform: Buy & Sell, Car Rentals, Driving School, and Roadside Assistance.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'CARNEAR Official Logo — Pure Automotive Aura',
        type: 'image/png',
      },
      {
        url: '/carnear-official-logo.png',
        width: 1254,
        height: 1254,
        alt: 'CARNEAR Official Logo',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CARNEAR — Pure Automotive Aura',
    description:
      'Your automotive needs, brought together through one dependable service platform: Buy & Sell, Car Rentals, Driving School, and Roadside Assistance.',
    images: ['/og-image.png'],
    creator: '@carnear_india',
  },
  alternates: {
    canonical: 'https://carnear.in',
  },
};

export const viewport: Viewport = {
  themeColor: '#000000',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <meta id="meta-theme-color" name="theme-color" content="#000000" />
        <meta httpEquiv="Content-Security-Policy" content="upgrade-insecure-requests" />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(typeof window!=='undefined'&&window.location.protocol==='http:'&&!['localhost','127.0.0.1'].includes(window.location.hostname)){window.location.replace('https://'+window.location.host+window.location.pathname+window.location.search+window.location.hash);}}catch(e){}})();`,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('carnear-theme')||'dark';document.documentElement.setAttribute('data-theme',t);var m=document.getElementById('meta-theme-color');if(m)m.setAttribute('content',t==='dark'?'#000000':'#FFFFFF');}catch(e){}})();`,
          }}
        />
      </head>
      <body>
        <ThemeProvider>
          <Preloader />
          <SmoothScroll />
          <Navbar />
          {children}
          <WhatsAppWidget />
        </ThemeProvider>
      </body>
    </html>
  );
}
