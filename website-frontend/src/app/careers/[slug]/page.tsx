import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RoleDetailContent from "./RoleDetailContent";
import { roleSlugs } from "../roles-data";
import { absoluteUrl, buildOpenGraph } from "@/lib/site-metadata";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return roleSlugs.map((role) => ({ slug: role.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const role = roleSlugs.find((r) => r.slug === slug);
  if (!role) return {};

  return {
    title: `${role.title} | Careers | Zooft Technologies`,
    description: role.metaDescription,
    openGraph: buildOpenGraph({
      title: `${role.title} — Careers at Zooft Technologies`,
      description: role.metaDescription,
      path: `/careers/${role.slug}`,
    }),
    alternates: {
      canonical: absoluteUrl(`/careers/${role.slug}`),
    },
  };
}

export default async function RoleDetailPage({ params }: Props) {
  const { slug } = await params;
  const role = roleSlugs.find((r) => r.slug === slug);
  if (!role) notFound();

  return <RoleDetailContent slug={slug} />;
}
