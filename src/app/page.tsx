'use client'

import { useState, useEffect, useRef } from 'react'
import { Check, Star, Calendar, Users, Palette, Package, Clock, MapPin, Phone, Mail, ChevronRight, Sparkles, Heart, Award, TrendingUp, MessageCircle, ArrowRight, X, Menu, ChevronDown, Camera, Gift, Zap, Quote, Instagram, Facebook, Twitter, Linkedin, ArrowUpRight, Eye, Filter, Search } from 'lucide-react'

export default function Home() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [messages, setMessages] = useState([
    { role: 'assistant', content: '👋 Selamat datang di Decorly Studio! Saya siap membantu Anda menemukan dekorasi impian. Ada yang bisa saya bantu?' }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeTestimonial, setActiveTestimonial] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const chatEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const handleSendMessage = async () => {
    if (inputMessage.trim()) {
      await sendMessageText(inputMessage)
    }
  }

  // Shared send function used by input and quick questions
  const sendMessageText = async (text: string) => {
    const userMessage = text.trim()
    if (!userMessage || isLoading) return

    setMessages(prev => [...prev, { role: 'user', content: userMessage }])
    setInputMessage('')
    setIsLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: userMessage }),
      })

      const data = await response.json()

      if (data.response) {
        // Simulate typing effect for better UX
        setTimeout(() => {
          setMessages(prev => [...prev, { role: 'assistant', content: data.response }])
          setIsLoading(false)
        }, 300)
      } else {
        setMessages(prev => [...prev, { role: 'assistant', content: 'Maaf, terjadi kesalahan. Silakan coba lagi atau hubungi admin kami langsung.' }])
        setIsLoading(false)
      }
    } catch (error) {
      console.error('Chat error:', error)
      setMessages(prev => [...prev, { role: 'assistant', content: 'Maaf, terjadi kesalahan koneksi. Silakan coba lagi atau hubungi admin kami langsung.' }])
      setIsLoading(false)
    }
  }

  // Auto scroll to latest message
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const quickQuestions = [
    'Apa saja layanan yang tersedia?',
    'Berapa estimasi harga untuk pernikahan 100 tamu?',
    'Apakah kalian menyediakan tema custom?',
    'Apakah tersedia tanggal 24 Desember?',
    'Bagaimana sistem booking dan pembayaran?'
  ]

  const handleWhatsApp = async (service?: string) => {
    const message = service 
      ? `Halo Decorly Studio, saya tertarik dengan layanan ${service}. Mohon informasi lebih lanjut.`
      : 'Halo Decorly Studio, saya ingin berkonsultasi tentang dekorasi acara.'

    try {
      const response = await fetch('/api/whatsapp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          name: 'Pengunjung Website',
          phone: '6281234567890',
          message,
          service 
        }),
      })

      const data = await response.json()
      
      if (data.whatsappUrl) {
        window.open(data.whatsappUrl, '_blank')
      }
    } catch (error) {
      window.open(`https://wa.me/6281234567890?text=${encodeURIComponent(message)}`, '_blank')
    }
  }

  const services = [
    { 
      icon: Heart, 
      title: 'Wedding Decoration', 
      desc: 'Dekorasi pernikahan yang romantis dan elegan untuk hari spesial Anda',
      features: ['Backdrop Pernikahan', 'Bunga Segar', 'Lighting Romantis', 'Custom Theme'],
      color: 'from-rose-100 to-pink-100'
    },
    { 
      icon: Gift, 
      title: 'Engagement Party', 
      desc: 'Momen tunangan yang berkesan dengan dekorasi intimate dan personal',
      features: ['Mini Backdrop', 'Photo Booth', 'Flower Arrangement', 'Decorative Lighting'],
      color: 'from-purple-100 to-violet-100'
    },
    { 
      icon: Calendar, 
      title: 'Birthday Celebration', 
      desc: 'Pesta ulang tahun yang meriah dan tak terlupakan untuk semua usia',
      features: ['Theme Decoration', 'Balloon Setup', 'Cake Table', 'Party Props'],
      color: 'from-blue-100 to-cyan-100'
    },
    { 
      icon: Baby, 
      title: 'Baby Shower', 
      desc: 'Dekorasi manis dan lucu untuk menyambut kedatangan sang buah hati',
      features: ['Cute Theme', 'Baby Items', 'Pastel Colors', 'Sweet Setup'],
      color: 'from-yellow-100 to-amber-100'
    },
    { 
      icon: Building, 
      title: 'Corporate Event', 
      desc: 'Dekorasi profesional dan modern untuk acara bisnis Anda',
      features: ['Professional Setup', 'Brand Integration', 'Stage Design', 'Corporate Branding'],
      color: 'from-gray-100 to-slate-100'
    },
    { 
      icon: Camera, 
      title: 'Photo Booth', 
      desc: 'Photo booth Instagramable dengan prop dan latar menarik',
      features: ['Custom Backdrop', 'Fun Props', 'Lighting Setup', 'Instant Print'],
      color: 'from-green-100 to-emerald-100'
    }
  ]

  const themes = [
    { 
      name: 'Rustic Elegance', 
      category: 'wedding', 
      image: '/romantic-engagement.jpg',
      description: 'Kombinasi elemen alami dengan sentuhan modern yang hangat',
      price: 'Mulai 3.5jt'
    },
    { 
      name: 'Minimalist White', 
      category: 'wedding', 
      image: '/luxury-wedding.jpg',
      description: 'Simplicity meets sophistication dalam warna putih bersih',
      price: 'Mulai 2.5jt'
    },
    { 
      name: 'Bohemian Dream', 
      category: 'engagement', 
      image: '/romantic-engagement.jpg',
      description: 'Free-spirited decoration dengan macrame dan earthy tones',
      price: 'Mulai 2.8jt'
    },
    { 
      name: 'Luxury Gold', 
      category: 'wedding', 
      image: '/luxury-wedding.jpg',
      description: 'Kemewahan dan elegansi dengan aksen emas premium',
      price: 'Mulai 5jt'
    },
    { 
      name: 'Garden Party', 
      category: 'birthday', 
      image: '/garden-party-1.jpg',
      description: 'Segarnya taman dalam dekorasi pesta outdoor yang ceria',
      price: 'Mulai 2jt'
    },
    { 
      name: 'Modern Romantic', 
      category: 'engagement', 
      image: '/romantic-engagement.jpg',
      description: 'Romansa modern dengan sentuhan kontemporer',
      price: 'Mulai 3jt'
    }
  ]

  const packages = [
    {
      name: 'Essential',
      price: '1.5',
      period: 'juta',
      features: [
        'Dekorasi Standar',
        'Backdrop 2x3m',
        'Bunga Artificial',
        'Basic Lighting',
        'Durasi 6 Jam',
        'Setup Team'
      ],
      popular: false,
      color: 'border-gray-200'
    },
    {
      name: 'Premium',
      price: '3',
      period: 'juta',
      features: [
        'Dekorasi Lengkap',
        'Backdrop 3x4m',
        'Bunga Segar',
        'Premium Lighting',
        'Durasi 8 Jam',
        'Dedicated Team',
        'Free Consultation',
        'Transport Included'
      ],
      popular: true,
      color: 'border-primary'
    },
    {
      name: 'Luxury',
      price: '7',
      period: 'juta',
      features: [
        'Dekorasi Mewah',
        'Backdrop 4x6m',
        'Import Flowers',
        'Professional Lighting',
        'Durasi 12 Jam',
        'Exclusive Team',
        'Personal Consultant',
        'Free Transport',
        'On-site Coordinator',
        'Premium Materials'
      ],
      popular: false,
      color: 'border-gray-200'
    }
  ]

  const portfolioItems = [
    { 
      before: '/api/placeholder/400/300', 
      after: '/luxury-wedding.jpg', 
      category: 'wedding', 
      title: 'Pernikahan Adi & Sarah',
      location: 'The Majestic Hall',
      description: 'Transformasi ruangan biasa menjadi fairy tale wedding'
    },
    { 
      before: '/api/placeholder/400/300', 
      after: '/romantic-engagement.jpg', 
      category: 'engagement', 
      title: 'Tunangan Budi & Lisa',
      location: 'Rooftop Garden',
      description: 'Intimate engagement dengan sunset view'
    },
    { 
      before: '/api/placeholder/400/300', 
      after: '/fun-birthday.jpg', 
      category: 'birthday', 
      title: 'Sweet 17 - Jessica',
      location: 'Ballroom Hotel',
      description: 'Pink princess theme yang memukau'
    },
    { 
      before: '/api/placeholder/400/300', 
      after: '/modern-corporate.jpg', 
      category: 'corporate', 
      title: 'Annual Gala Dinner',
      location: 'Convention Center',
      description: 'Corporate event dengan brand integration sempurna'
    }
  ]

  const testimonials = [
    { 
      name: 'Sarah Putri', 
      event: 'Wedding', 
      rating: 5, 
      text: 'Decorly Studio mengubah mimpi pernikahan kami menjadi kenyataan! Detailnya sempurna, timnya profesional. Highly recommended!', 
      avatar: '/api/placeholder/60/60',
      date: '2 minggu lalu'
    },
    { 
      name: 'Rizky Ahmad', 
      event: 'Engagement', 
      rating: 5, 
      text: 'Hasil dekor melebihi ekspektasi. Worth every penny! Team sangat helpful dan creative.', 
      avatar: '/api/placeholder/60/60',
      date: '1 bulan lalu'
    },
    { 
      name: 'Maya Sari', 
      event: 'Birthday', 
      rating: 5, 
      text: 'Anak saya sangat suka dekor ultahnya. Temanya lucu dan Instagramable. Pasti akan order lagi!', 
      avatar: '/api/placeholder/60/60',
      date: '3 minggu lalu'
    }
  ]

  const faqs = [
    { 
      q: 'Berapa lama proses pemasangan dekorasi?', 
      a: 'Proses pemasangan dekorasi membutuhkan waktu 2-4 jam tergantung pada kompleksitas dekorasi yang dipilih. Tim kami akan datang lebih awal untuk memastikan semuanya sempurna sebelum acara dimulai.' 
    },
    { 
      q: 'Apakah bisa custom tema sesuai keinginan?', 
      a: 'Tentu saja! Kami menerima custom tema sesuai dengan keinginan dan budget Anda. Tim creative kami akan membantu mewujudkan tema impian Anda.' 
    },
    { 
      q: 'Bagaimana sistem pembayaran dan booking?', 
      a: 'Kami menerima DP 30% untuk booking, dan pelunasan 1 minggu sebelum acara. Pembayaran dapat dilakukan via transfer bank atau e-wallet.' 
    },
    { 
      q: 'Apakah ada garansi untuk hasil dekorasi?', 
      a: 'Kami memberikan garansi kepuasan 100%. Jika ada yang tidak sesuai dengan kesepakatan, kami akan memperbaikinya segera.' 
    },
    { 
      q: 'Apakah harga sudah termasuk transport dan setup?', 
      a: 'Untuk area Jabodetabek, harga sudah termasuk transport dan setup. Untuk luar kota ada biaya tambahan yang disesuaikan.' 
    }
  ]

  const processSteps = [
    { 
      icon: MessageCircle, 
      title: 'Konsultasi Awal', 
      desc: 'Diskusi mendalam tentang visi dan preferensi Anda',
      duration: '30-60 menit'
    },
    { 
      icon: Palette, 
      title: 'Desain & Konsep', 
      desc: 'Pembuatan mood board dan 3D visualization',
      duration: '2-3 hari'
    },
    { 
      icon: Calendar, 
      title: 'Booking & Konfirmasi', 
      desc: 'Pemesanan dan pembayaran DP untuk secure tanggal',
      duration: '1 hari'
    },
    { 
      icon: Zap, 
      title: 'Setup & Execution', 
      desc: 'Pemasangan dekorasi oleh tim profesional',
      duration: '2-4 jam'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-hero scroll-smooth">
      {/* Enhanced Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'glass shadow-lg py-3' : 'bg-transparent py-5'}`}>
        <div className="container-premium">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-gold rounded-xl flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold heading-premium">Decorly Studio</span>
            </div>
            
            <div className="hidden lg:flex items-center gap-8">
              <a href="#services" className="text-premium hover:text-primary transition-colors duration-300 font-medium">Layanan</a>
              <a href="#themes" className="text-premium hover:text-primary transition-colors duration-300 font-medium">Tema</a>
              <a href="#packages" className="text-premium hover:text-primary transition-colors duration-300 font-medium">Paket</a>
              <a href="#portfolio" className="text-premium hover:text-primary transition-colors duration-300 font-medium">Portfolio</a>
              <a href="#testimonials" className="text-premium hover:text-primary transition-colors duration-300 font-medium">Testimoni</a>
              <a href="#contact" className="text-premium hover:text-primary transition-colors duration-300 font-medium">Kontak</a>
            </div>
            
            <button 
              onClick={() => handleWhatsApp()}
              className="btn-premium flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              Konsultasi Gratis
            </button>
          </div>
        </div>
      </nav>

      {/* Enhanced Hero Section */}
      <section className="min-h-screen flex items-center section-spacing relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}></div>
        </div>
        
        <div className="container-premium relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-8 fade-in">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gold/10 rounded-full text-gold text-sm font-medium">
                <Sparkles className="w-4 h-4" />
                <span>Promo Spesial Bulan Ini - Diskon 20%</span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-bold heading-premium leading-tight">
                Transformasi <span className="text-gradient-gold">Momen Spesial</span> Anda Menjadi Tak Terlupakan
              </h1>
              
              <p className="text-xl text-muted-premium leading-relaxed max-w-lg">
                Dekorasi premium yang menghadirkan kemewahan dan elegansi untuk setiap acara istimewa Anda. Dari konsep hingga eksekusi, kami wujudkan mimpi Anda.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => handleWhatsApp()}
                  className="btn-premium flex items-center justify-center gap-3"
                >
                  <MessageCircle className="w-5 h-5" />
                  Mulai Konsultasi
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button className="btn-outline flex items-center justify-center gap-3">
                  <Eye className="w-5 h-5" />
                  Lihat Portfolio
                </button>
              </div>
              
              <div className="grid grid-cols-3 gap-6 pt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary heading-premium">500+</div>
                  <div className="text-sm text-muted-premium">Acara Sukses</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary heading-premium">50+</div>
                  <div className="text-sm text-muted-premium">Tema Dekorasi</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary heading-premium">98%</div>
                  <div className="text-sm text-muted-premium">Kepuasan Client</div>
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="relative slide-up">
              <div className="relative group">
                {/* Main Image */}
                <div className="relative overflow-hidden rounded-3xl shadow-floating">
                  <img 
                    src="/luxury-wedding.jpg" 
                    alt="Premium Decoration" 
                    className="w-full h-[600px] object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
                </div>
                
                {/* Floating Cards */}
                <div className="absolute -top-6 -right-6 glass-card rounded-2xl p-4 shadow-premium">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gold rounded-xl flex items-center justify-center">
                      <Award className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold heading-premium">Best Service</div>
                      <div className="text-sm text-muted-premium">Award Winner 2025</div>
                    </div>
                  </div>
                </div>
                
                <div className="absolute -bottom-6 -left-6 glass-card rounded-2xl p-4 shadow-premium">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                      <Star className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold heading-premium">5.0 Rating</div>
                      <div className="text-sm text-muted-premium">500+ Reviews</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="section-spacing bg-gradient-soft">
        <div className="container-premium">
          <div className="text-center mb-16 fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6">
              <Palette className="w-4 h-4" />
              <span>Layanan Kami</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold heading-premium mb-6">
              Solusi Dekorasi <span className="text-gradient-gold">Komprehensif</span>
            </h2>
            <p className="text-xl text-muted-premium max-w-3xl mx-auto">
              Dari intimate gathering hingga grand celebration, kami hadirkan dekorasi sempurna untuk setiap momen berharga Anda
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className={`group card-hover bg-white rounded-3xl p-8 shadow-card border border-gray-100 hover:border-primary/30 transition-all duration-500`}>
                <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold heading-premium mb-4">{service.title}</h3>
                <p className="text-muted-premium mb-6 leading-relaxed">{service.desc}</p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-sm text-premium">
                      <Check className="w-4 h-4 text-primary flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <button className="w-full py-3 border border-primary text-primary rounded-xl font-semibold hover:bg-primary hover:text-white transition-all duration-300">
                  Pelajari Lebih Lanjut
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Themes Gallery */}
      <section id="themes" className="section-spacing">
        <div className="container-premium">
          <div className="text-center mb-16 fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gold/10 rounded-full text-gold text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              <span>Theme Collection</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold heading-premium mb-6">
              Tema Dekorasi <span className="text-gradient-gold">Eksklusif</span>
            </h2>
            <p className="text-xl text-muted-premium max-w-3xl mx-auto">
              Pilih dari berbagai tema yang telah dirancang oleh tim creative kami atau custom sesuai keinginan Anda
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {themes.map((theme, index) => (
              <div key={index} className="group relative overflow-hidden rounded-3xl shadow-card card-hover">
                <div className="aspect-[4/5] overflow-hidden">
                  <img 
                    src={theme.image} 
                    alt={theme.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                      <h3 className="text-2xl font-bold mb-2">{theme.name}</h3>
                      <p className="text-white/90 mb-4">{theme.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-gold font-bold">{theme.price}</span>
                        <button className="bg-white text-primary px-6 py-2 rounded-xl font-semibold hover:bg-gold hover:text-white transition-all duration-300">
                          Detail Tema
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full">
                  <span className="text-sm font-medium text-primary capitalize">{theme.category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Packages */}
      <section id="packages" className="section-spacing bg-gradient-soft">
        <div className="container-premium">
          <div className="text-center mb-16 fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6">
              <Package className="w-4 h-4" />
              <span>Paket Harga</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold heading-premium mb-6">
              Pilih Paket <span className="text-gradient-gold">Terbaik</span> untuk Anda
            </h2>
            <p className="text-xl text-muted-premium max-w-3xl mx-auto">
              Fleksibel dan transparan. Dapatkan value terbaik untuk setiap budget
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <div key={index} className={`relative bg-white rounded-3xl p-8 shadow-card border-2 ${pkg.color} ${pkg.popular ? 'scale-105 shadow-floating' : ''} card-hover`}>
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-gold text-white px-6 py-2 rounded-full font-semibold shadow-lg">
                      <TrendingUp className="w-4 h-4 inline mr-2" />
                      Populer
                    </div>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold heading-premium mb-4">{pkg.name}</h3>
                  <div className="mb-2">
                    <span className="text-5xl font-bold text-primary">Rp {pkg.price}</span>
                    <span className="text-xl text-muted-premium">/{pkg.period}</span>
                  </div>
                  <p className="text-muted-premium">Solusi sempurna untuk kebutuhan Anda</p>
                </div>
                
                <div className="space-y-4 mb-8">
                  {pkg.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-premium">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <button className={`w-full py-4 rounded-xl font-semibold transition-all duration-300 ${
                  pkg.popular 
                    ? 'bg-gradient-gold text-white hover:shadow-lg hover:scale-105' 
                    : 'bg-primary text-white hover:bg-primary/90'
                }`}>
                  {pkg.popular ? 'Pilih Paket Ini' : 'Pelajari Lebih Lanjut'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Before-After */}
      <section id="portfolio" className="section-spacing">
        <div className="container-premium">
          <div className="text-center mb-16 fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gold/10 rounded-full text-gold text-sm font-medium mb-6">
              <Camera className="w-4 h-4" />
              <span>Portfolio</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold heading-premium mb-6">
              Transformasi <span className="text-gradient-gold">Ruang</span> Nyata
            </h2>
            <p className="text-xl text-muted-premium max-w-3xl mx-auto">
              Lihat bagaimana kami mengubah ruangan biasa menjadi setting yang luar biasa
            </p>
          </div>
          
          {/* Filter Buttons */}
          <div className="flex justify-center gap-4 mb-12">
            {['all', 'wedding', 'engagement', 'birthday', 'corporate'].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                  activeFilter === filter 
                    ? 'bg-primary text-white shadow-lg' 
                    : 'bg-white text-premium border border-gray-200 hover:border-primary'
                }`}
              >
                {filter.charAt(0).toUpperCase() + filter.slice(1)}
              </button>
            ))}
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {portfolioItems
              .filter(item => activeFilter === 'all' || item.category === activeFilter)
              .map((item, index) => (
                <div key={index} className="bg-white rounded-3xl shadow-card overflow-hidden card-hover">
                  <div className="grid grid-cols-2 gap-0">
                    <div className="relative group">
                      <img src={item.before} alt="Before" className="w-full h-64 object-cover" />
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <span className="text-white font-bold text-lg">Before</span>
                      </div>
                    </div>
                    <div className="relative group">
                      <img src={item.after} alt="After" className="w-full h-64 object-cover" />
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <span className="text-white font-bold text-lg">After</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-xl font-bold heading-premium">{item.title}</h3>
                        <p className="text-muted-premium text-sm">{item.location}</p>
                      </div>
                      <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium capitalize">
                        {item.category}
                      </span>
                    </div>
                    <p className="text-premium">{item.description}</p>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="section-spacing bg-gradient-soft">
        <div className="container-premium">
          <div className="text-center mb-16 fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gold/10 rounded-full text-gold text-sm font-medium mb-6">
              <Quote className="w-4 h-4" />
              <span>Testimoni Client</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold heading-premium mb-6">
              Apa Kata <span className="text-gradient-gold">Client Kami</span>
            </h2>
            <p className="text-xl text-muted-premium max-w-3xl mx-auto">
              Kepuasan client adalah prioritas utama kami. Lihat pengalaman mereka bekerja sama dengan Decorly Studio
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className={`bg-white rounded-3xl p-8 shadow-card card-hover transition-all duration-500 ${
                index === activeTestimonial ? 'ring-2 ring-primary shadow-floating' : ''
              }`}>
                <div className="flex items-center gap-4 mb-6">
                  <img src={testimonial.avatar} alt={testimonial.name} className="w-16 h-16 rounded-2xl object-cover" />
                  <div>
                    <h4 className="text-lg font-bold heading-premium">{testimonial.name}</h4>
                    <p className="text-muted-premium">{testimonial.event}</p>
                    <p className="text-sm text-muted-premium">{testimonial.date}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                  ))}
                </div>
                <p className="text-premium italic leading-relaxed">"{testimonial.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="section-spacing">
        <div className="container-premium">
          <div className="text-center mb-16 fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6">
              <Clock className="w-4 h-4" />
              <span>Proses Kerja</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold heading-premium mb-6">
              Proses <span className="text-gradient-gold">Kerja Kami</span>
            </h2>
            <p className="text-xl text-muted-premium max-w-3xl mx-auto">
              4 langkah sederhana untuk mewujudkan dekorasi impian Anda
            </p>
          </div>
          
          <div className="grid lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-8">
                  <div className="w-24 h-24 bg-gradient-to-br from-primary to-primary/80 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <step.icon className="w-12 h-12 text-white" />
                  </div>
                  {index < processSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-primary to-transparent transform -translate-y-1/2"></div>
                  )}
                  <div className="absolute -top-2 -right-2 bg-gold text-white w-8 h-8 rounded-full flex items-center justify-center font-bold shadow-lg">
                    {index + 1}
                  </div>
                </div>
                <h3 className="text-xl font-bold heading-premium mb-3">{step.title}</h3>
                <p className="text-muted-premium mb-3">{step.desc}</p>
                <p className="text-sm text-primary font-medium">{step.duration}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-spacing relative overflow-hidden">
        <div className="absolute inset-0">
          <img src="/garden-party-1.jpg" alt="Background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/80"></div>
        </div>
        <div className="container-premium relative z-10">
          <div className="text-center text-white max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium mb-8">
              <Gift className="w-4 h-4" />
              <span>Limited Time Offer</span>
            </div>
            <h2 className="text-4xl lg:text-6xl font-bold mb-8 leading-tight">
              Siap Mewujudkan <span className="text-gold">Momen Impian</span> Anda?
            </h2>
            <p className="text-xl mb-12 text-white/90 leading-relaxed">
              Konsultasikan kebutuhan dekorasi Anda dengan tim profesional kami dan dapatkan penawaran terbaik untuk acara spesial Anda
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button 
                onClick={() => handleWhatsApp()}
                className="btn-premium flex items-center justify-center gap-3 text-lg px-8 py-4"
              >
                <MessageCircle className="w-6 h-6" />
                Konsultasi Gratis Sekarang
                <ArrowRight className="w-6 h-6" />
              </button>
              <button className="btn-outline flex items-center justify-center gap-3 text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-primary">
                <Eye className="w-6 h-6" />
                Lihat Katalog Lengkap
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="section-spacing bg-gradient-soft">
        <div className="container-premium max-w-4xl">
          <div className="text-center mb-16 fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6">
              <MessageCircle className="w-4 h-4" />
              <span>FAQ</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold heading-premium mb-6">
              Pertanyaan yang <span className="text-gradient-gold">Sering Diajukan</span>
            </h2>
            <p className="text-xl text-muted-premium max-w-3xl mx-auto">
              Temukan jawaban untuk pertanyaan umum tentang layanan kami
            </p>
          </div>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-card overflow-hidden">
                <button
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  className="w-full px-8 py-6 text-left flex justify-between items-center hover:bg-gray-50 transition-colors duration-300"
                >
                  <span className="font-semibold text-premium text-lg">{faq.q}</span>
                  <ChevronDown className={`w-6 h-6 text-primary transition-transform duration-300 ${expandedFaq === index ? 'rotate-180' : ''}`} />
                </button>
                {expandedFaq === index && (
                  <div className="px-8 py-6 text-premium leading-relaxed border-t border-gray-100 bg-gray-50">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-primary text-white section-spacing">
        <div className="container-premium">
          <div className="grid lg:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gold rounded-xl flex items-center justify-center">
                  <Sparkles className="w-7 h-7 text-white" />
                </div>
                <span className="text-2xl font-bold">Decorly Studio</span>
              </div>
              <p className="text-white/80 leading-relaxed mb-6">
                Transformasi ruang menjadi momen tak terlupakan dengan dekorasi premium dan profesional.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center hover:bg-gold transition-colors duration-300">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center hover:bg-gold transition-colors duration-300">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center hover:bg-gold transition-colors duration-300">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center hover:bg-gold transition-colors duration-300">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="text-xl font-bold mb-6">Layanan Kami</h4>
              <ul className="space-y-3 text-white/80">
                <li><a href="#" className="hover:text-gold transition-colors duration-300">Dekorasi Pernikahan</a></li>
                <li><a href="#" className="hover:text-gold transition-colors duration-300">Dekorasi Tunangan</a></li>
                <li><a href="#" className="hover:text-gold transition-colors duration-300">Dekorasi Ulang Tahun</a></li>
                <li><a href="#" className="hover:text-gold transition-colors duration-300">Dekorasi Corporate</a></li>
                <li><a href="#" className="hover:text-gold transition-colors duration-300">Photo Booth</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-xl font-bold mb-6">Kontak</h4>
              <ul className="space-y-4 text-white/80">
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-gold" />
                  <span>+62 812-3456-7890</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-gold" />
                  <span>info@decorlystudio.com</span>
                </li>
                <li className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-gold" />
                  <span>Jakarta, Indonesia</span>
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-xl font-bold mb-6">Jam Operasional</h4>
              <ul className="space-y-3 text-white/80">
                <li className="flex justify-between">
                  <span>Senin - Jumat</span>
                  <span>09:00 - 18:00</span>
                </li>
                <li className="flex justify-between">
                  <span>Sabtu</span>
                  <span>09:00 - 15:00</span>
                </li>
                <li className="flex justify-between">
                  <span>Minggu</span>
                  <span>Tutup</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/20 pt-8 text-center">
            <p className="text-white/60">© 2025 Decorly Studio. Semua hak dilindungi. Dibuat oleh perusahaan Skytech.</p>
          </div>
        </div>
      </footer>

      {/* Enhanced AI Chat Assistant - Modern & Professional */}
      <div className={`fixed bottom-8 right-8 z-50 transition-all duration-500 ${isChatOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0 pointer-events-none'}`}>
        <div className="bg-white rounded-2xl shadow-2xl w-full md:w-[450px] h-[650px] flex flex-col overflow-hidden border border-gray-200">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary via-primary to-primary/80 text-white p-5 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-base">Decorly Assistant</h3>
                <p className="text-white/80 text-xs flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-300 rounded-full"></span>
                  Aktif 24/7
                </p>
              </div>
            </div>
            <button 
              onClick={() => setIsChatOpen(false)}
              className="hover:bg-white/20 rounded-lg p-2 transition-all duration-200 hover:scale-110"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          
          {/* Quick Questions - Hidden when messages exist */}
          {messages.length <= 1 && (
            <div className="px-4 py-3 bg-gradient-to-b from-primary/5 to-transparent border-b border-gray-100">
              <p className="text-xs text-gray-600 font-medium mb-2">💡 Pertanyaan populer:</p>
              <div className="flex flex-col gap-2">
                {quickQuestions.slice(0, 3).map((q) => (
                  <button
                    key={q}
                    onClick={() => sendMessageText(q)}
                    disabled={isLoading}
                    className="text-xs px-3 py-2 bg-white hover:bg-primary/10 border border-gray-200 rounded-lg text-gray-700 transition-all duration-200 hover:border-primary disabled:opacity-50"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
            {messages.map((message, index) => (
              <div key={index} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'} animate-fadeIn`}>
                <div className={`max-w-xs lg:max-w-sm px-4 py-3 rounded-lg ${
                  message.role === 'user' 
                    ? 'bg-primary text-white rounded-br-none shadow-md' 
                    : 'bg-white text-gray-800 rounded-bl-none shadow-sm border border-gray-100'
                }`}>
                  <p className="text-sm leading-relaxed">{message.content}</p>
                </div>
              </div>
            ))}
            
            {/* Loading Indicator */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white text-gray-800 px-4 py-3 rounded-lg rounded-bl-none shadow-sm border border-gray-100">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>
          
          {/* Input Area */}
          <div className="p-4 bg-white border-t border-gray-200">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && !isLoading && handleSendMessage()}
                placeholder="Tanyakan sesuatu..."
                disabled={isLoading}
                className="flex-1 px-4 py-2.5 bg-gray-100 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm placeholder-gray-500 disabled:opacity-50 transition-all duration-200"
              />
              <button
                onClick={handleSendMessage}
                disabled={isLoading || !inputMessage.trim()}
                className="bg-primary hover:bg-primary/90 text-white p-2.5 rounded-lg hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2 text-center">💬 Tekan Enter atau klik tombol untuk mengirim</p>
          </div>
        </div>
      </div>

      {/* Enhanced Floating Chat Button */}
      <button
        onClick={() => setIsChatOpen(!isChatOpen)}
        className={`fixed bottom-8 right-8 bg-gradient-gold text-white p-4 rounded-full shadow-floating hover:shadow-xl transition-all duration-300 z-40 ${
          isChatOpen ? 'scale-0 opacity-0 pointer-events-none' : 'scale-100 opacity-100 hover:scale-110'
        }`}
      >
        <MessageCircle className="w-6 h-6" />
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white"></div>
      </button>

      {/* Back to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-8 left-8 bg-white text-primary p-4 rounded-full shadow-card hover:shadow-lg transition-all duration-300 z-40 ${
          isScrolled ? 'scale-100 opacity-100' : 'scale-0 opacity-0 pointer-events-none'
        }`}
      >
        <ArrowUpRight className="w-6 h-6" />
      </button>
    </div>
  )
}

// Icon components
const Cake = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
  </svg>
)

const Baby = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
)

const Building = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
  </svg>
)