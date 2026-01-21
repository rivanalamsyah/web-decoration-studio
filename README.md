# Decorly Studio - Template Dekorasi Acara Premium

## Deskripsi Proyek

Decorly Studio adalah platform web modern yang dirancang khusus untuk bisnis jasa dekorasi acara. Sistem ini menyediakan solusi lengkap untuk mengelola dan memasarkan layanan dekorasi premium, mulai dari pernikahan hingga acara korporat. Dengan antarmuka yang elegan dan fitur-fitur canggih, platform ini membantu pelanggan menemukan dekorasi impian mereka dengan mudah.

## ✨ Fitur Utama

### 🎨 Layanan Dekorasi Komprehensif
- **Dekorasi Pernikahan**: Tema romantis dan elegan untuk hari istimewa
- **Dekorasi Tunangan**: Paket eksklusif untuk momen pertunangan
- **Dekorasi Ulang Tahun**: Tema ceria untuk segala usia
- **Dekorasi Baby Shower**: Dekorasi lembut dan cantik
- **Dekorasi Corporate**: Setup profesional untuk acara bisnis
- **Photo Booth**: Booth foto interaktif dengan backdrop menarik

### 📦 Sistem Paket Harga
- **Essential**: Paket dasar mulai Rp 1.5 juta
- **Premium**: Paket standar mulai Rp 3 juta (paling populer)
- **Luxury**: Paket premium mulai Rp 7 juta (terlengkap)

### 🎭 Koleksi Tema Eksklusif
- Rustic Elegance
- Minimalist White
- Bohemian Dream
- Luxury Gold
- Garden Party
- Modern Romantic
- Dan banyak lagi...

### 🤖 Asisten AI Chat
- Chatbot cerdas untuk konsultasi otomatis
- Jawaban instan tentang layanan, harga, dan ketersediaan
- Integrasi dengan WhatsApp untuk komunikasi langsung

### 📱 Integrasi WhatsApp
- Sistem booking melalui WhatsApp
- Notifikasi otomatis
- Komunikasi real-time dengan pelanggan

### 🖼️ Portfolio & Galeri
- Showcase proyek sebelum-sesudah
- Galeri tema dekorasi
- Testimoni pelanggan

### 📊 Dashboard Admin
- Manajemen pesanan
- Tracking status acara
- Laporan keuangan
- Manajemen konten

## 🛠️ Teknologi yang Digunakan

### Frontend
- **Next.js 15**: Framework React dengan App Router
- **TypeScript**: Type safety dan developer experience
- **Tailwind CSS**: Utility-first CSS framework
- **Shadcn/ui**: Komponen UI modern dan aksesibel
- **Framer Motion**: Animasi smooth dan interaktif
- **Lucide React**: Icon library yang konsisten

### Backend & Database
- **Next.js API Routes**: Serverless API endpoints
- **Prisma**: ORM untuk database management
- **SQLite**: Database lokal (dapat diubah ke PostgreSQL/MySQL)

### Integrasi & Tools
- **NextAuth.js**: Authentication system
- **Axios**: HTTP client untuk API calls
- **React Query**: Data fetching dan state management
- **React Hook Form**: Form handling dengan validasi
- **Zod**: Schema validation
- **Sharp**: Image processing
- **Caddy**: Web server untuk production

### Development Tools
- **ESLint**: Code linting
- **Prettier**: Code formatting
- **Husky**: Git hooks
- **Docker**: Containerization

## 🚀 Instalasi dan Setup

### Persyaratan Sistem
- Node.js 18+
- npm atau yarn
- Git

### Langkah Instalasi

1. **Clone Repository**
   ```bash
   git clone https://github.com/rivanalamsyah/decorly-studio.git
   cd decorly-studio
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Setup Database**
   ```bash
   # Generate Prisma client
   npm run db:generate

   # Push schema ke database
   npm run db:push

   # (Opsional) Seed database dengan data awal
   npm run db:seed
   ```

4. **Konfigurasi Environment**
   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local` dengan konfigurasi yang diperlukan:
   ```env
   DATABASE_URL="file:./db/custom.db"
   NEXTAUTH_SECRET="your-secret-key"
   NEXTAUTH_URL="http://localhost:3000"
   ```

5. **Jalankan Development Server**
   ```bash
   npm run dev
   ```

   Aplikasi akan berjalan di `http://localhost:3000`

## 📋 Struktur Proyek

```
decorly-studio/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/               # API Routes
│   │   │   ├── chat/          # AI Chat API
│   │   │   ├── whatsapp/      # WhatsApp Integration
│   │   │   └── placeholder/   # Image Placeholder API
│   │   ├── globals.css        # Global styles
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Homepage
│   ├── components/            # Reusable components
│   │   ├── ui/               # Shadcn/ui components
│   │   └── ...               # Custom components
│   ├── hooks/                # Custom React hooks
│   ├── lib/                  # Utility libraries
│   └── types/                # TypeScript type definitions
├── prisma/                    # Database schema
├── public/                    # Static assets
├── db/                        # Database files
└── ...config files
```

## 🔧 API Endpoints

### Chat API (`/api/chat`)
- **POST**: Mengirim pesan ke AI assistant
- **Body**: `{ "message": "string" }`
- **Response**: `{ "response": "string" }`

### WhatsApp API (`/api/whatsapp`)
- **POST**: Mengirim pesan WhatsApp
- **Body**: `{ "name": "string", "phone": "string", "message": "string", "service": "string" }`

### Placeholder API (`/api/placeholder/[...dimensions]`)
- **GET**: Generate placeholder images
- **Example**: `/api/placeholder/400/300`

## 🎨 Kustomisasi

### Mengubah Tema Warna
Edit file `tailwind.config.ts` untuk mengubah skema warna:

```typescript
// tailwind.config.ts
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#your-color',
        secondary: '#your-color',
        // ...
      }
    }
  }
}
```

### Menambah Layanan Baru
1. Tambahkan service di `src/app/page.tsx`
2. Update knowledge base di `src/app/api/chat/route.ts`
3. Tambahkan gambar di folder `public/`

### Mengubah Konten
- Edit teks dan gambar di `src/app/page.tsx`
- Update metadata di `src/app/layout.tsx`
- Sesuaikan API responses sesuai kebutuhan

## 🚀 Deployment

### Menggunakan Docker
```bash
# Build image
docker build -t decorly-studio .

# Run container
docker run -p 3000:3000 decorly-studio
```

### Menggunakan Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Production Build
```bash
# Build untuk production
npm run build

# Start production server
npm start
```

## 📊 Monitoring & Analytics

### Performance Monitoring
- Built-in Next.js analytics
- Core Web Vitals tracking
- Lighthouse performance scores

### Error Tracking
- Console logging untuk debugging
- Error boundaries untuk graceful error handling

## 🤝 Kontribusi

Kami menerima kontribusi untuk pengembangan platform ini. Silakan ikuti langkah berikut:

1. Fork repository
2. Buat branch fitur baru (`git checkout -b feature/AmazingFeature`)
3. Commit perubahan (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

## 📞 Kontak Developer

Untuk pertanyaan, dukungan teknis, atau kolaborasi:

- **Email**: alamsyahrivan14@gmail.com
- **GitHub**: [rivanalamsyah](https://github.com/rivanalamsyah)
- **WhatsApp**: 085591142923

## 📄 Lisensi

Proyek ini menggunakan lisensi MIT. Lihat file `LICENSE` untuk detail lebih lanjut.

## 🙏 Acknowledgments

- **Next.js Team** - Framework yang powerful
- **Vercel** - Platform deployment
- **Shadcn** - Komponen UI yang indah
- **Tailwind CSS** - Utility-first CSS framework
- **Prisma** - Database toolkit modern

---

**Decorly Studio** - Mewujudkan Momen Istimewa dengan Dekorasi Premium ✨
