import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { name, phone, message, service } = await request.json()

    if (!name || !phone || !message) {
      return NextResponse.json({ error: 'Name, phone, and message are required' }, { status: 400 })
    }

    // Format WhatsApp message
    const whatsappMessage = `*Halo Decorly Studio! Saya tertarik dengan layanan Anda*

*Nama:* ${name}
*No. WhatsApp:* ${phone}
*Layanan:* ${service || 'Umum'}

*Pesan:*
${message}

*Saya ingin mendapatkan informasi lebih lanjut tentang jasa dekorasi Anda.*`

    // Create WhatsApp URL
    const whatsappUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(whatsappMessage)}`

    return NextResponse.json({ 
      success: true,
      whatsappUrl,
      message: 'Silakan klik link untuk melanjutkan ke WhatsApp'
    })

  } catch (error: any) {
    console.error('WhatsApp API Error:', error)
    return NextResponse.json({ 
      error: 'Failed to process WhatsApp message'
    }, { status: 500 })
  }
}