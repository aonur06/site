import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/context/language-context";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tekinmimarlik.com"),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "Tekin Mimarlık | Mimari Tasarım & Proje Ofisi — Çubuk / Ankara",
    template: "%s | Tekin Mimarlık",
  },
  description:
    "Cemal Tekin öncülüğünde 35 yılı aşkın tecrübeyle Ankara ve Çubuk'ta lüks villa, çok katlı konut, rezidans ve ticari yapı projeleri üreten köklü mimarlık ve inşaat ofisi.",
  keywords: [
    "Tekin Mimarlık",
    "Tekin Mimarlık Çubuk",
    "Tekin Mimarlık Ankara",
    "Tekin İnşaat",
    "Cemal Tekin",
    "Cemal Tekin Mimarlık",
    "Çubuk Mimarlık Ofisi",
    "Ankara Mimarlık Ofisi",
    "Esenboğa Mimarlık",
    "Mimari Tasarım",
    "Konut Projeleri",
    "Villa Tasarımı",
  ],
  authors: [{ name: "Tekin Mimarlık" }],
  creator: "Tekin Mimarlık",
  publisher: "Tekin Mimarlık",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://tekinmimarlik.com",
    title: "Tekin Mimarlık | Mimari Tasarım & Proje Ofisi",
    description:
      "Cemal Tekin öncülüğünde 35 yılı aşkın tecrübeyle Ankara ve Çubuk'ta lüks villa, çok katlı konut ve rezidans projeleri üreten köklü mimarlık ofisi.",
    siteName: "Tekin Mimarlık",
    images: [
      {
        url: "/renders/projeler/proje-tekin-ys/1.jpg",
        width: 1600,
        height: 1067,
        alt: "Tekin Mimarlık — TEKİN Prime Mimari Proje",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tekin Mimarlık | Mimari Tasarım & Proje Ofisi",
    description:
      "Cemal Tekin öncülüğünde 35 yılı aşkın tecrübeyle Ankara ve Çubuk'ta lüks villa, çok katlı konut ve rezidans projeleri üreten köklü mimarlık ofisi.",
    images: ["/renders/projeler/proje-tekin-ys/1.jpg"],
  },
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://tekinmimarlik.com/#website",
      url: "https://tekinmimarlik.com",
      name: "Tekin Mimarlık",
      alternateName: [
        "Tekin Mimarlık Çubuk",
        "Tekin Mimarlık Ankara",
        "Tekin İnşaat",
      ],
      description:
        "Cemal Tekin öncülüğünde 35 yıllık tecrübeyle lüks villa, çok katlı konut ve rezidans projeleri üreten mimarlık ofisi.",
      inLanguage: "tr-TR",
      publisher: {
        "@id": "https://tekinmimarlik.com/#organization",
      },
    },
    {
      "@type": ["LocalBusiness", "ProfessionalService"],
      "@id": "https://tekinmimarlik.com/#organization",
      name: "Tekin Mimarlık",
      alternateName: "Tekin Mimarlık & İnşaat",
      url: "https://tekinmimarlik.com",
      logo: {
        "@type": "ImageObject",
        url: "https://tekinmimarlik.com/logo.png",
      },
      image: "https://tekinmimarlik.com/renders/projeler/proje-tekin-ys/1.jpg",
      description:
        "Cemal Tekin öncülüğünde 35 yılı aşkın tecrübeyle Ankara Çubuk merkezli mimari tasarım, ruhsat projeleri, 3D görselleştirme ve müteahhitlik hizmetleri.",
      founder: {
        "@type": "Person",
        name: "Cemal Tekin",
      },
      telephone: "+90-531-816-79-09",
      email: "tekinmimarlik6@gmail.com",
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "Atatürk Mahallesi Leylak Sokak, Çubuk Ticaret Merkezi Kat:2 No:18",
        addressLocality: "Çubuk",
        addressRegion: "Ankara",
        addressCountry: "TR",
      },
      areaServed: [
        { "@type": "City", name: "Ankara" },
        { "@type": "AdministrativeArea", name: "Çubuk" },
        { "@type": "AdministrativeArea", name: "Esenboğa" },
        { "@type": "AdministrativeArea", name: "Akyurt" },
      ],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:00",
          closes: "18:30",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Saturday",
          opens: "09:00",
          closes: "18:00",
        },
      ],
      priceRange: "$$",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col font-sans`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <LanguageProvider>
            <Navbar />
            <main className="flex-grow">
              {children}
            </main>
            <Footer />
            <WhatsAppButton />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
