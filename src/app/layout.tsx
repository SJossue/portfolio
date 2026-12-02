import '@/styles/globals.css';

import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import type { Metadata, Viewport } from 'next';
import {
  Instrument_Serif,
  JetBrains_Mono,
  Montserrat,
  Quicksand,
  Source_Code_Pro,
  Space_Grotesk,
} from 'next/font/google';

import ChatLauncher from '@/components/features/chat/ChatLauncher';
import { JsonLd } from '@/components/features/JsonLd';
import LogRocketInit from '@/components/features/LogRocketInit';
import Lightbox from '@/components/features/shared/Lightbox';
import SiteFooter from '@/components/features/site/SiteFooter';
import SiteNav from '@/components/features/site/SiteNav';
import { siteConfig } from '@/lib/site';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

// Project pages: geometric headings, a light rounded body, and a code-style monospace.
const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['500', '600'],
  variable: '--font-heading',
  display: 'swap',
});

const quicksand = Quicksand({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-body',
  display: 'swap',
});

const sourceCodePro = Source_Code_Pro({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-code',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#ffffff',
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  // The browser tab always reads the name, whichever page is open.
  title: siteConfig.name,

  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.author, url: siteConfig.url }],
  creator: siteConfig.author,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
    creator: siteConfig.twitterHandle,
    site: siteConfig.twitterHandle,
  },
  alternates: {
    canonical: siteConfig.url,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} ${montserrat.variable} ${quicksand.variable} ${sourceCodePro.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{document.documentElement.dataset.intro=sessionStorage.getItem('intro-seen')?'seen':'play'}catch(e){}",
          }}
        />
        <noscript>
          <style>{'.intro-overlay{display:none}'}</style>
        </noscript>
      </head>
      <body className="bg-paper font-sans text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[999] focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:text-paper"
        >
          Skip to content
        </a>
        <JsonLd />
        <LogRocketInit />
        <SiteNav />
        {children}
        <SiteFooter />
        <Lightbox />
        <ChatLauncher />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
