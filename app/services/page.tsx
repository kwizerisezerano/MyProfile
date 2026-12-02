import type { Metadata } from 'next'
import Navigation from '../components/Navigation'
import Services from '../components/Services'
import Footer from '../components/Footer'

export const metadata: Metadata = {
  metadataBase: new URL('https://my-profile-sandy-ten.vercel.app'),
  title: 'Services - KWIZERISEZERANO | Software Developer',
  description: 'Services offered by KWIZERISEZERANO: Microservices & REST APIs, API Gateway, Email, SMS, Payment & AI Integrations, Web Development, Backend Development, Mobile App Development and more.',
  keywords: ['Services', 'Microservices', 'REST APIs', 'KrakenD', 'API Gateway', 'Email Integration', 'SMS Integration', 'Payment Integration', 'AI Integration', 'Web Development', 'Backend Development', 'Mobile App', 'KWIZERISEZERANO'],
  authors: [{ name: 'KWIZERISEZERANO' }],
  alternates: { canonical: 'https://my-profile-sandy-ten.vercel.app/services' },
  openGraph: {
    title: 'Services - KWIZERISEZERANO | Software Developer',
    description: 'Microservices & REST APIs, API Gateway, Email, SMS, Payment & AI Integrations and more.',
    url: 'https://my-profile-sandy-ten.vercel.app/services',
    type: 'website',
    siteName: 'KWIZERISEZERANO Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Services - KWIZERISEZERANO | Software Developer',
    description: 'Microservices & REST APIs, API Gateway, Email, SMS, Payment & AI Integrations and more.',
  },
}

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-dark-900">
      <Navigation />
      <Services />
      <Footer />
    </main>
  )
}
