const siteUrl = "https://zoofttechnologies.com";

export const defaultSocialImage = {
  url: `${siteUrl}/images/business-meeting.jpg`,
  width: 1200,
  height: 630,
  alt: "Zooft Technologies building secure, AI-powered software solutions",
};

export function absoluteUrl(path: string) {
  return new URL(path, siteUrl).toString();
}

export function buildOpenGraph({
  title,
  description,
  path,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
}) {
  return {
    title,
    description,
    url: absoluteUrl(path),
    type,
    siteName: "Zooft Technologies",
    locale: "en_US",
    images: [defaultSocialImage],
  };
}