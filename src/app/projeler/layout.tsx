import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mimari Vitrin & Projeler",
  description:
    "Tekin Mimarlık tarafından Ankara ve Çubuk'ta tasarlanan lüks villa, çok katlı konut, rezidans ve ticari yapı projeleri arşivi.",
  alternates: {
    canonical: "/projeler",
  },
  openGraph: {
    title: "Mimari Vitrin & Projeler | Tekin Mimarlık",
    description:
      "Tekin Mimarlık tarafından Ankara ve Çubuk'ta tasarlanan lüks villa, çok katlı konut ve rezidans projeleri.",
    url: "https://tekinmimarlik.com/projeler",
  },
};

export default function ProjelerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
