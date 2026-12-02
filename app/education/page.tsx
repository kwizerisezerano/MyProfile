import type { Metadata } from 'next'
import Navigation from '../components/Navigation'
import Education from '../components/Education'
import Footer from '../components/Footer'

export const metadata: Metadata = {
  metadataBase: new URL('https://my-profile-sandy-ten.vercel.app'),
  title: 'Education - KWIZERISEZERANO | Software Developer',
  description: 'Academic background of KWIZERISEZERANO: Bachelor of Science in Information Technology, Advanced Diploma in Information Technology, Diploma A2 in Software Development, and diplomas and transcript documents.',
  keywords: ['Education', 'Bachelor of Science in Information Technology', 'University of Kigali', 'Advanced Diploma in Information Technology', 'Diploma in Software Development', 'Diploma', 'Transcript', 'KWIZERISEZERANO'],
  authors: [{ name: 'KWIZERISEZERANO' }],
  alternates: { canonical: 'https://my-profile-sandy-ten.vercel.app/education' },
  openGraph: {
    title: 'Education - KWIZERISEZERANO | Software Developer',
    description: 'Academic qualifications: Bachelor of Science in IT, Advanced Diploma in IT, Diploma A2 in Software Development, and diplomas.',
    url: 'https://my-profile-sandy-ten.vercel.app/education',
    type: 'website',
    siteName: 'KWIZERISEZERANO Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Education - KWIZERISEZERANO | Software Developer',
    description: 'Academic qualifications: Bachelor of Science in IT, Advanced Diploma in IT, Diploma A2 in Software Development, and diplomas.',
  },
}

export default function EducationPage() {
  return (
    <main className="min-h-screen bg-dark-900">
      <Navigation />
      <Education />
      <Footer />
    </main>
  )
}
