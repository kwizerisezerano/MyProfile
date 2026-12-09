import { readFile } from 'fs/promises'
import path from 'path'
import { NextRequest, NextResponse } from 'next/server'

const DOCS_ROOT = path.join(process.cwd(), 'documents')

export async function GET(
  _req: NextRequest,
  { params }: { params: { path: string[] } }
) {
  const rel = params.path.join('/')

  if (!/^[\w\-/]+\.pdf$/i.test(rel)) {
    return new NextResponse('Not found', { status: 404 })
  }

  const filePath = path.join(DOCS_ROOT, rel)
  if (!filePath.startsWith(DOCS_ROOT + path.sep)) {
    return new NextResponse('Not found', { status: 404 })
  }

  try {
    const data = await readFile(filePath)
    return new NextResponse(new Uint8Array(data), {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'inline',
        'Cache-Control': 'private, max-age=3600',
        'X-Content-Type-Options': 'nosniff',
      },
    })
  } catch {
    return new NextResponse('Not found', { status: 404 })
  }
}
