import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from './components/ThemeProvider'
import { LanguageProvider } from './components/LanguageProvider'
import { Analytics } from '@vercel/analytics/react'
import Script from 'next/script'
import VisitorTracker from './components/VisitorTracker'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://my-profile-sandy-ten.vercel.app'),
  title: {
    default: 'KWIZERISEZERANO - Software Developer',
    template: '%s | KWIZERISEZERANO',
  },
  description: 'Software Developer specializing in Backend Development with Golang, Python, Node.js, PHP, Docker, and cloud technologies. Based in Kigali, Rwanda.',
  keywords: ['Software Developer', 'Backend Developer', 'Golang', 'Python', 'PHP', 'Node.js', 'Docker', 'PostgreSQL', 'Redis', 'Kigali', 'Rwanda'],
  authors: [{ name: 'KWIZERISEZERANO', url: 'https://my-profile-sandy-ten.vercel.app' }],
  creator: 'KWIZERISEZERANO',
  alternates: { canonical: 'https://my-profile-sandy-ten.vercel.app' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  verification: { google: 'llu6iSyV2t715GLUL3_rV1ayr36rSdua8_v0Um_eMsI' },
  openGraph: {
    title: 'KWIZERISEZERANO - Software Developer',
    description: 'Software Developer specializing in Microservices and Backend Development with Go, Python, Node.js, PHP, Java, Flutter and KrakenD.',
    url: 'https://my-profile-sandy-ten.vercel.app',
    siteName: 'KWIZERISEZERANO Portfolio',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KWIZERISEZERANO - Software Developer',
    description: 'Software Developer specializing in Microservices and Backend Development with Go, Python, Node.js, PHP, Java, Flutter and KrakenD.',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth dark">
      <body className={inter.className}>
        <LanguageProvider>
          <ThemeProvider>{children}</ThemeProvider>
        </LanguageProvider>
        <Analytics />
        <VisitorTracker />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-50FSR30CCY"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-50FSR30CCY');
          `}
        </Script>
      </body>
    </html>
  )
}
