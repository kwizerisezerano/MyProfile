import type { Metadata } from 'next'
import Navigation from '../components/Navigation'
import About from '../components/About'
import Footer from '../components/Footer'

export const metadata: Metadata = {
  metadataBase: new URL('https://my-profile-sandy-ten.vercel.app'),
  title: 'About - KWIZERISEZERANO | Software Developer',
  description: 'Learn about KWIZERISEZERANO, a Software Developer specializing in Microservices and Backend Development with Go, Fiber, Python, Node.js, PHP, Java, Flutter and KrakenD at Qonics Inc.',
  keywords: ['About', 'KWIZERISEZERANO', 'Software Developer', 'Microservices', 'REST APIs', 'KrakenD', 'Qonics Inc', 'Rwanda Developer', 'Software Engineer'],
  authors: [{ name: 'KWIZERISEZERANO' }],
  alternates: { canonical: 'https://my-profile-sandy-ten.vercel.app/about' },
  openGraph: {
    title: 'About - KWIZERISEZERANO | Software Developer',
    description: 'Learn about KWIZERISEZERANO, a Software Developer specializing in Microservices and Backend Development.',
    url: 'https://my-profile-sandy-ten.vercel.app/about',
    type: 'profile',
    siteName: 'KWIZERISEZERANO Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About - KWIZERISEZERANO | Software Developer',
    description: 'Learn about KWIZERISEZERANO, a Software Developer specializing in Microservices and Backend Development.',
  },
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-dark-900">
      <Navigation />
      <About />
      <Footer />
    </main>
  )
}
