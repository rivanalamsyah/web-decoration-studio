import { NextRequest, NextResponse } from 'next/server'

// Knowledge base Decorly Studio
const knowledgeBase = {
  services: {
    wedding: 'Pernikahan - Dekorasi menawan untuk hari istimewa Anda dengan berbagai tema pilihan',
    engagement: 'Tunangan - Paket dekorasi eksklusif untuk momen pertunangan yang berkesan',
    birthday: 'Ulang Tahun - Dekorasi ceria & meriah untuk segala usia dengan tema favorit',
    babyshower: 'Baby Shower - Dekorasi lembut & cantik untuk perayaan kelahiran buah hati',
    corporate: 'Corporate Event - Dekorasi profesional untuk conference, seminar, & acara perusahaan',
    photobooth: 'Photo Booth - Booth foto interaktif untuk dokumentasi menyenangkan'
  },
  packages: {
    essential: { name: 'Essential', price: '1.5 juta', features: 'Dekorasi dasar, setup & cleanup, 4 jam layanan' },
    premium: { name: 'Premium', price: '3 juta', features: 'Dekorasi standard, tema pilihan, 8 jam layanan, konsultasi gratis' },
    luxury: { name: 'Luxury', price: '7 juta', features: 'Dekorasi premium, tema custom, 12 jam layanan, full consultation, dokumentasi profesional' }
  },
  themes: ['Rustic Elegance', 'Minimalist White', 'Bohemian', 'Luxury Gold', 'Garden Party', 'Modern Romantic', 'Tropical Paradise', 'Vintage Classic'],
  contact: {
    whatsapp: '+62 812-3456-7890',
    email: 'info@decorlystudio.com',
    area: 'Jabodetabek'
  },
  stats: {
    events: '500+ acara berhasil',
    satisfaction: '98% kepuasan klien',
    experience: '7+ tahun pengalaman'
  }
}

// Simple NLP pattern matching for responses
function generateResponse(userMessage: string): string {
  const message = userMessage.toLowerCase()

  // Layanan
  if (message.includes('layanan') || (message.includes('apa saja') && message.includes('yang tersedia'))) {
    return `📋 **Layanan Decorly Studio:**\n\n${Object.values(knowledgeBase.services).join('\n')}\n\nManakah yang Anda minati? Saya siap membantu! 💫`
  }

  if (message.includes('pernikahan') || message.includes('wedding')) {
    return `💍 **Layanan Pernikahan** kami menawarkan berbagai tema indah dari Rustic Elegance hingga Modern Romantic. Dengan 500+ pernikahan sukses, tim kami siap mewujudkan hari istimewa Anda!\n\n📦 Paket:\n- Essential: 1.5jt (4 jam)\n- Premium: 3jt (8 jam + konsultasi)\n- Luxury: 7jt (12 jam + custom theme)\n\n💬 Hubungi kami: ${knowledgeBase.contact.whatsapp}`
  }

  if (message.includes('engagement') || message.includes('tunangan')) {
    return `💝 **Layanan Tunangan** kami menciptakan momen romantis sempurna dengan dekorasi eksklusif!\n\nTema populer: Minimalist White, Gold Luxury, Bohemian\n\n📞 Konsultasi gratis: ${knowledgeBase.contact.whatsapp}`
  }

  if (message.includes('ulang tahun') || message.includes('birthday')) {
    return `🎂 **Ulang Tahun** yang meriah & penuh warna! Kami punya tema ceria untuk bayi hingga dewasa.\n\nTema tersedia: Garden Party, Tropical Paradise, Modern Fun\n\n💰 Mulai dari Essential 1.5jt\n\n📲 ${knowledgeBase.contact.whatsapp}`
  }

  if (message.includes('photo booth') || message.includes('fotobooth')) {
    return `📸 **Photo Booth** kami menambah keseruan acara Anda! Teknologi canggih + backdrop menarik\n\nTersedia untuk semua jenis acara\n\n💬 Pesan sekarang: ${knowledgeBase.contact.whatsapp}`
  }

  if (message.includes('corporate') || message.includes('perusahaan')) {
    return `🏢 **Corporate Event** profesional untuk conference, seminar, gathering perusahaan\n\nDekorasi disesuaikan brand identity Anda\n\n✨ Konsultasi: ${knowledgeBase.contact.whatsapp}`
  }

  // Harga
  if (message.includes('harga') || message.includes('estimasi') || message.includes('berapa')) {
    return `💰 **Paket Harga Decorly Studio:**\n\n📦 **Essential - 1.5 Juta**\n- Dekorasi dasar\n- Setup & cleanup\n- 4 jam layanan\n\n📦 **Premium - 3 Juta** ⭐ Pilihan Terpopuler\n- Dekorasi standar lebih detail\n- Tema pilihan Anda\n- 8 jam layanan\n- Konsultasi gratis\n\n📦 **Luxury - 7 Juta** ✨ Paket Lengkap\n- Dekorasi premium\n- Tema custom sesuai keinginan\n- 12 jam layanan\n- Full consultation & revisi\n- Dokumentasi profesional\n\n💡 *Harga dapat disesuaikan berdasarkan jumlah tamu & kompleksitas*\n\n📞 Diskusi detail: ${knowledgeBase.contact.whatsapp}`
  }

  // Tema
  if (message.includes('tema')) {
    return `🎨 **Tema Dekorasi Tersedia:**\n\n${knowledgeBase.themes.join(' • ')}\n\nTema custom juga tersedia sesuai keinginan Anda!\n\nMana tema favorit Anda? 💫`
  }

  // Ketersediaan tanggal
  if (message.includes('tanggal') || (message.includes('tersedia') && message.includes('tanggal'))) {
    return `📅 Kami melayani acara sepanjang tahun!\n\nUntuk mengecek ketersediaan tanggal spesifik Anda, silakan hubungi langsung:\n\n📱 WhatsApp: ${knowledgeBase.contact.whatsapp}\n📧 Email: ${knowledgeBase.contact.email}\n\nTim kami siap menjawab dalam waktu 2 jam 😊`
  }

  // Booking & Pembayaran
  if (message.includes('booking') || message.includes('pembayaran') || message.includes('sistem')) {
    return `📝 **Sistem Booking & Pembayaran:**\n\n1️⃣ **Hubungi kami** via WhatsApp atau Email\n2️⃣ **Konsultasi gratis** - diskusi tema & kebutuhan\n3️⃣ **Penawaran detail** - timeline & rincian harga\n4️⃣ **Booking** - DP 50% untuk mengamankan tanggal\n5️⃣ **Finalisasi** - pelunasan 1 minggu sebelum acara\n\n💳 Metode pembayaran: Transfer bank, e-wallet, cicilan\n\n✅ 100% aman & terpercaya\n\n📲 Hubungi: ${knowledgeBase.contact.whatsapp}`
  }

  // Area layanan
  if (message.includes('area') || message.includes('lokasi') || message.includes('jabodetabek')) {
    return `📍 **Area Layanan Decorly Studio:**\n\nUtamanya melayani: **Jabodetabek** (Jakarta, Bogor, Depok, Tangerang, Bekasi)\n\nUntuk area lain, hubungi kami untuk diskusi kemungkinan:\n📱 ${knowledgeBase.contact.whatsapp}`
  }

  // Testimoni & kepuasan
  if (message.includes('testimoni') || message.includes('kepuasan') || message.includes('review')) {
    return `⭐ **Kepuasan Klien Decorly Studio:**\n\n✅ 98% klien puas dengan layanan kami\n✅ 500+ acara berhasil dijalankan\n✅ 7+ tahun pengalaman di industri\n✅ Tim profesional & berpengalaman\n✅ Selalu on-time & detail-oriented\n\n💬 Banyak klien kami yang merekomendasikan Decorly Studio!\n\nIngin baca testimoni lengkap? Hubungi kami: ${knowledgeBase.contact.whatsapp}`
  }

  // Contact
  if (message.includes('hubungi') || message.includes('kontak') || message.includes('whatsapp')) {
    return `📞 **Hubungi Decorly Studio:**\n\n📱 **WhatsApp**: ${knowledgeBase.contact.whatsapp}\n📧 **Email**: ${knowledgeBase.contact.email}\n🏢 **Area**: ${knowledgeBase.contact.area}\n\n⏰ Respons cepat (jam kerja: 09.00-18.00 WIB)\n\nSiap membantu acara impian Anda! 💫`
  }

  // Default response for general questions
  return `👋 Terima kasih atas pertanyaan Anda!\n\nSaya adalah AI Assistant dari Decorly Studio yang siap membantu menjawab pertanyaan tentang:\n\n✨ **Layanan** - Wedding, Engagement, Birthday, Baby Shower, Corporate, Photo Booth\n💰 **Harga** - Paket Essential, Premium, Luxury\n🎨 **Tema** - Rustic, Minimalist, Bohemian, Gold, dan lainnya\n📅 **Ketersediaan** - Cek tanggal & booking\n📝 **Sistem Booking** - Proses & pembayaran\n📍 **Area** - Jabodetabek\n\nUntuk informasi lebih detail atau pertanyaan khusus, hubungi kami:\n📱 ${knowledgeBase.contact.whatsapp}\n📧 ${knowledgeBase.contact.email}`
}

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json()

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 })
    }

    const response = generateResponse(message)

    return NextResponse.json({ 
      response: response
    })
  } catch (error) {
    console.error('Chat Error:', error)
    return NextResponse.json(
      { error: 'Failed to process chat request' },
      { status: 500 }
    )
  }
}