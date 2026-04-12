import type { Metadata } from "next";
import AboutPageContent from "@/app/about/AboutPageContent";
import { absoluteUrl, buildOpenGraph } from "@/lib/site-metadata";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Zooft Technologies — our mission, vision, core values, and the passionate team building secure, AI-powered software solutions in Uganda and East Africa.",
  openGraph: buildOpenGraph({
    title: "About Us | Zooft Technologies",
    description:
      "Learn about Zooft Technologies — our mission, vision, core values, and the passionate team building secure, AI-powered software solutions in Uganda and East Africa.",
    path: "/about",
  }),
  alternates: {
    canonical: absoluteUrl("/about"),
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  mainEntity: {
    "@type": "Organization",
    name: "Zooft Technologies",
    url: "https://zoofttechnologies.com",
    foundingDate: "2025",
    description:
      "Zooft Technologies builds secure, AI-powered software solutions for businesses in Uganda and East Africa.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Nakawa",
      addressLocality: "Kampala",
      addressCountry: "UG",
    },
    numberOfEmployees: {
      "@type": "QuantitativeValue",
      value: 10,
    },
  },
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AboutPageContent />
    </>
  );
}