import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "İletişim & Ofis Konumu",
  description:
    "Tekin Mimarlık Çubuk / Ankara ofis adresi, telefon (0531 816 79 09), WhatsApp hattı ve mimari proje teklif formu.",
  alternates: {
    canonical: "/iletisim",
  },
  openGraph: {
    title: "İletişim & Ofis Konumu | Tekin Mimarlık",
    description:
      "Atatürk Mah. Leylak Sok. Çubuk Ticaret Merkezi Kat:2 No:18 Çubuk / Ankara. Telefon: 0531 816 79 09.",
    url: "https://tekinmimarlik.com/iletisim",
  },
};

export default function IletisimLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
