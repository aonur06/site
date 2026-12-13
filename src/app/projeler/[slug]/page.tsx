import type { Metadata } from "next";
import { projectsData } from "@/data/projects";
import ProjectDetailView from "./project-detail-view";

export function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Proje Bulunamadı",
    };
  }

  const adaParselInfo =
    project.ada !== "—" && project.parsel !== "—"
      ? ` (${project.ada} Ada / ${project.parsel} Parsel)`
      : "";
  const description = `${project.title}${adaParselInfo} — ${project.area}, ${project.location}. ${project.concept}`;

  return {
    title: {
      absolute: `${project.title} | Tekin Mimarlık`,
    },
    description,
    alternates: {
      canonical: `/projeler/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | Tekin Mimarlık`,
      description,
      url: `https://tekinmimarlik.com/projeler/${project.slug}`,
      type: "article",
      images: [
        {
          url: project.coverImage,
          alt: `${project.title} — Tekin Mimarlık`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | Tekin Mimarlık`,
      description,
      images: [project.coverImage],
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ProjectDetailView slug={slug} />;
}
