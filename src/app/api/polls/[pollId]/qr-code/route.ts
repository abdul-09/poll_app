import { NextResponse } from 'next/server'
import QRCode from 'qrcode'

export async function GET(
  request: Request,
  { params }: { params: { pollId: string } }
) {
  try {
    const url = `${request.headers.get('origin')}/polls/${params.pollId}`
    const qrBuffer = await QRCode.toBuffer(url)
    const blob = new Blob([qrBuffer], { type: 'image/png' })
    
    return new Response(blob, {
      headers: {
        'Content-Type': 'image/png',
        'Cache-Control': 'public, max-age=31536000, immutable'
      }
    })
  } catch (_error) {
    return NextResponse.json(
      { error: 'Failed to generate QR code' },
      { status: 500 }
    )
  }
}