import type { Metadata, Viewport } from 'next';
import { Hind_Siliguri } from 'next/font/google';
import { AppProvider } from '@/components/AppProvider';
import './globals.css';

// Self-hosted at build time by next/font — no runtime request to Google.
const hind = Hind_Siliguri({
  subsets: ['bengali', 'latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-hind',
});

export const metadata: Metadata = {
  title: 'AquaPulse AI — আজ রাতের অক্সিজেন ঝুঁকি',
  description:
    'ভোরে মরা মাছ নয়, সন্ধ্যায় সতর্কবার্তা। Know tonight’s pond oxygen risk before you sleep.',
  manifest: '/manifest.webmanifest',
  applicationName: 'AquaPulse AI',
  appleWebApp: { capable: true, title: 'AquaPulse', statusBarStyle: 'default' },
  icons: {
    icon: [
      { url: '/icons/icon.svg', type: 'image/svg+xml' },
      { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/icons/apple-touch-icon.png', sizes: '180x180' }],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0E7490',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn" className={hind.variable}>
      <body>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
