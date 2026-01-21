import { NextRequest, NextResponse } from 'next/server'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ dimensions: string[] }> }
) {
  const resolvedParams = await params
  const dimensions = resolvedParams.dimensions || ['400', '300']
  const width = dimensions[0] || '400'
  const height = dimensions[1] || dimensions[0] || '300'
  
  // Generate a unique placeholder image
  const svg = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#FAFAFA"/>
      <rect width="100%" height="100%" fill="url(#gradient)" opacity="0.3"/>
      <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="14" fill="#8B7355" text-anchor="middle" dy=".3em">
        Decorly Studio
      </text>
      <defs>
        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#D4AF37;stop-opacity:0.3" />
          <stop offset="100%" style="stop-color:#8B7355;stop-opacity:0.3" />
        </linearGradient>
      </defs>
    </svg>
  `
  
  return new NextResponse(svg, {
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'public, max-age=86400', // Cache for 1 day
    },
  })
}