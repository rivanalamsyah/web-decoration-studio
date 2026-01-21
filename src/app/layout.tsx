import type { Metadata } from "next";
import { Inter, Playfair_Display, Poppins, Montserrat } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: 'swap',
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  display: 'swap',
});

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  display: 'swap',
});

const montserrat = Montserrat({
  variable: "--font-montserrat", 
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Decorly Studio - Sewa Dekorasi Premium untuk Acara Spesial",
  description: "Transformasi ruang menjadi moment yang berkesan dengan dekorasi elegan & modern. Sewa dekorasi premium untuk pernikahan, tunangan, ulang tahun, dan corporate event.",
  keywords: ["Dekorasi", "Sewa Dekorasi", "Dekorasi Pernikahan", "Dekorasi Ultah", "Event Decoration", "Wedding Decor", "Party Decor", "Decorly Studio"],
  authors: [{ name: "Decorly Studio Team" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Decorly Studio - Sewa Dekorasi Premium",
    description: "Transformasi ruang menjadi moment yang berkesan dengan dekorasi elegan & modern",
    url: "https://decorlystudio.com",
    siteName: "Decorly Studio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Decorly Studio - Sewa Dekorasi Premium",
    description: "Transformasi ruang menjadi moment yang berkesan dengan dekorasi elegan & modern",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${playfair.variable} ${poppins.variable} ${montserrat.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
