import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { services } from "@/data/content";
import ServiceDetailContent from "@/app/services/[slug]/ServiceDetailContent";
import { absoluteUrl, buildOpenGraph } from "@/lib/site-metadata";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return services.map((service) => ({ slug: service.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.id === slug);
  if (!service) return {};

  return {
    title: `${service.title} | Zooft Technologies`,
    description: service.longDescription.slice(0, 160),
    openGraph: buildOpenGraph({
      title: `${service.title} | Zooft Technologies`,
      description: service.description,
      path: `/services/${service.id}`,
    }),
    alternates: {
      canonical: absoluteUrl(`/services/${service.id}`),
    },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.id === slug);
  if (!service) notFound();

  return <ServiceDetailContent service={service} />;
}