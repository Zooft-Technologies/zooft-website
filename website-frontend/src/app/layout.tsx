import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Toaster } from "@/components/ui/toaster";
import { defaultSocialImage } from "@/lib/site-metadata";

export const metadata: Metadata = {
  metadataBase: new URL("https://zoofttechnologies.com"),
  title: {
    default: "Zooft Technologies | The Better Way to Do It",
    template: "%s | Zooft Technologies",
  },
  description:
    "Zooft Technologies builds secure, AI-powered software solutions — custom web and mobile apps, data analytics, IT consultancy, and developer training in Uganda and East Africa.",
  keywords: [
    "Zooft Technologies",
    "software development Uganda",
    "custom software Kampala",
    "web application development Uganda",
    "mobile app development Kampala",
    "IT consulting East Africa",
    "data analytics Uganda",
    "software development training Uganda",
    "AI-powered applications Kampala",
    "digital transformation Uganda",
  ],
  authors: [{ name: "Zooft Technologies" }],
  creator: "Zooft Technologies",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://zoofttechnologies.com",
    siteName: "Zooft Technologies",
    title: "Zooft Technologies | The Better Way to Do It",
    description:
      "Secure, AI-powered software solutions for modern businesses in Uganda and East Africa.",
    images: [defaultSocialImage],
  },
  twitter: {
    card: "summary_large_image",
    site: "@Zoofttech",
    title: "Zooft Technologies",
    description:
      "Secure, AI-powered software solutions for modern businesses in Uganda and East Africa.",
    images: [defaultSocialImage.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen">
          <Navbar />
          <main className="relative">{children}</main>
          <Footer />
        </div>
        <Toaster />
      </body>
    </html>
  );
}
