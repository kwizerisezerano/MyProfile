import type { Metadata } from 'next'
import Navigation from '../components/Navigation'
import Certificates from '../components/Certificates'
import Footer from '../components/Footer'

export const metadata: Metadata = {
  metadataBase: new URL('https://my-profile-sandy-ten.vercel.app'),
  title: 'Certificates & Documents - KWIZERISEZERANO | Software Developer',
  description: 'Academic documents and certificates of KWIZERISEZERANO: Advanced Diploma in Information Technology, Diploma in Software Development, transcript and the EF SET English Certificate Level 16 – Upper Advanced.',
  keywords: ['Certificates', 'Documents', 'Diploma', 'Transcript', 'EF SET', 'English Certificate', 'EF Level 16', 'Upper Advanced', 'Advanced Diploma in Information Technology', 'Software Development', 'KWIZERISEZERANO'],
  authors: [{ name: 'KWIZERISEZERANO' }],
  alternates: { canonical: 'https://my-profile-sandy-ten.vercel.app/certificates' },
  openGraph: {
    title: 'Certificates & Documents - KWIZERISEZERANO | Software Developer',
    description: 'Academic documents and certificates, including the EF SET English Certificate Level 16 – Upper Advanced.',
    url: 'https://my-profile-sandy-ten.vercel.app/certificates',
    type: 'website',
    siteName: 'KWIZERISEZERANO Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Certificates & Documents - KWIZERISEZERANO | Software Developer',
    description: 'Academic documents and certificates, including the EF SET English Certificate Level 16 – Upper Advanced.',
  },
}

export default function CertificatesPage() {
  return (
    <main className="min-h-screen bg-dark-900">
      <Navigation />
      <Certificates />
      <Footer />
    </main>
  )
}
