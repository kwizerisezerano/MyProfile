'use client'

import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Eye } from 'lucide-react'

const watermarkSvg = encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='360' height='360'>` +
  `<text x='180' y='180' transform='rotate(-30 180 180)' font-family='sans-serif' font-size='15' font-weight='600' fill='rgba(148,163,184,0.10)' text-anchor='middle'>KWIZERISEZERANO · VIEW ONLY COPY</text>` +
  `</svg>`
)

export default function DocumentViewer({ params }: { params: { path: string[] } }) {
  const rel = params.path.join('/')

  if (!/^[\w\-/]+\.pdf$/i.test(rel)) {
    notFound()
  }

  const src = `/api/documents/${rel}#toolbar=0&navpanes=0`
  const fileName = rel.split('/').pop()!.replace(/\.pdf$/i, '').replace(/-/g, ' ')

  return (
    <main
      className="h-screen flex flex-col bg-dark-950"
      onContextMenu={(e) => e.preventDefault()}
    >
      <header className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-dark-700 bg-dark-900">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to portfolio
        </Link>
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <Eye className="w-4 h-4 text-primary-400" />
          <span className="truncate max-w-[50vw] sm:max-w-md">{fileName}</span>
        </div>
      </header>

      <div className="relative flex-1 min-h-0">
        <iframe src={src} title={fileName} className="w-full h-full border-0 bg-white" />
        <div
          className="absolute inset-0 pointer-events-none select-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,${watermarkSvg}")`,
            backgroundRepeat: 'repeat',
          }}
        />
      </div>
    </main>
  )
}
