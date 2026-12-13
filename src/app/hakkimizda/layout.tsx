import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hakkımızda & 35 Yıllık Tecrübe",
  description:
    "Cemal Tekin öncülüğünde 35 yılı aşkın mimari tasarım, ruhsat projeleri ve inşaat tecrübesiyle Ankara Çubuk merkezli Tekin Mimarlık hakkında.",
  alternates: {
    canonical: "/hakkimizda",
  },
  openGraph: {
    title: "Hakkımızda | Tekin Mimarlık",
    description:
      "Cemal Tekin öncülüğünde 35 yılı aşkın mimari tasarım ve proje tecrübesiyle Tekin Mimarlık.",
    url: "https://tekinmimarlik.com/hakkimizda",
  },
};

export default function HakkimizdaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
