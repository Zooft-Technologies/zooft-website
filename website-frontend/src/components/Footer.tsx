"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Facebook,
  Linkedin,
  Instagram,
  Youtube,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { companyInfo } from "@/data/content";

// ─── Custom icons ──────────────────────────────────────────────────────────────
const TikTokIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-.88-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z" />
  </svg>
);

const XIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

// ─── Data ──────────────────────────────────────────────────────────────────────
const quickLinks = [
  { label: "Home",       href: "/" },
  { label: "About Us",   href: "/about" },
  { label: "Services",   href: "/services" },
  { label: "Careers",    href: "/careers" },
  { label: "Contact Us", href: "/contact" },
];

const serviceLinks = [
  { label: "Custom Software Development",   href: "/services" },
  { label: "Web Application Development",   href: "/services" },
  { label: "Mobile App Development",        href: "/services" },
  { label: "Data Analytics & Insights",     href: "/services" },
  { label: "IT Consultancy",                href: "/services" },
  { label: "Software Development Training", href: "/services" },
];

const socialLinks = [
  { Icon: Youtube,    href: companyInfo.social.youtube,   label: "YouTube" },
  { Icon: TikTokIcon, href: companyInfo.social.tiktok,    label: "TikTok" },
  { Icon: XIcon,      href: companyInfo.social.twitter,   label: "X" },
  { Icon: Instagram,  href: companyInfo.social.instagram, label: "Instagram" },
  { Icon: Linkedin,   href: companyInfo.social.linkedin,  label: "LinkedIn" },
  { Icon: Facebook,   href: companyInfo.social.facebook,  label: "Facebook" },
];

const contactItems = [
  {
    Icon: Phone,
    href: "tel:+256773252651",
    lines: ["+256 773 252 651", "+256 709 105 749"],
  },
  {
    Icon: MessageCircle,
    href: `https://wa.me/${companyInfo.contact.whatsapp?.replace(/[^0-9]/g, "")}`,
    external: true,
    lines: ["+256 773 252 651"],
  },
  {
    Icon: Mail,
    href: `mailto:${companyInfo.contact.email}`,
    lines: [companyInfo.contact.email],
  },
  {
    Icon: MapPin,
    lines: [companyInfo.contact.address],
  },
];

// ─── Animation variants ────────────────────────────────────────────────────────
const colVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: "easeOut" as const },
  }),
};

// ─── Footer ────────────────────────────────────────────────────────────────────
const Footer = () => {
  const topRef = useRef<HTMLDivElement>(null);
  const topVisible = useInView(topRef, { once: true, amount: 0.2 });

  const colRef = useRef<HTMLDivElement>(null);
  const colVisible = useInView(colRef, { once: true, amount: 0.15 });

  return (
    <footer
      className="relative overflow-hidden"
      role="contentinfo"
      style={{
        background:
          "linear-gradient(180deg, #060d06 0%, #040a04 60%, #030703 100%)",
      }}
    >
      {/* ── Background decoration ──────────────────────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        {/* Large centre orb */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] rounded-full"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(22,163,74,0.07) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        {/* Dot grid — very faint */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #4ade80 1px, transparent 1px)",
            backgroundSize: "36px 36px",
          }}
        />
      </div>

      {/* ── Top brand statement ─────────────────────────────────────────────── */}
      <div
        ref={topRef}
        className="relative z-10 border-b border-white/5"
      >
        <div className="container mx-auto px-4 sm:px-6 py-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">

          {/* Logo + tagline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={topVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, ease: "easeOut" as const }}
            className="flex items-center gap-4"
          >
            <div className="w-11 h-11 rounded-xl border border-green-900/60 bg-green-500/8 flex items-center justify-center flex-shrink-0">
              <Image
                src="/favicon.ico"
                alt="Zooft Technologies"
                width={28}
                height={28}
                className="object-contain"
              />
            </div>
            <div>
              <span
                className="block font-extrabold text-white"
                style={{ fontSize: "1.25rem", letterSpacing: "-0.02em" }}
              >
                Zooft Technologies
              </span>
              <span
                className="text-xs font-medium italic text-green-600"
                style={{ letterSpacing: "0.06em" }}
              >
                The better way to do it.
              </span>
            </div>
          </motion.div>

          {/* Social icons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={topVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" as const }}
            className="flex items-center gap-2"
          >
            {socialLinks.map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="group w-9 h-9 rounded-xl border border-white/8 bg-white/3
                           flex items-center justify-center text-gray-500
                           hover:text-green-400 hover:border-green-800/60 hover:bg-green-500/10
                           transition-all duration-300"
              >
                <Icon />
              </a>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ── Main columns ────────────────────────────────────────────────────── */}
      <div
        ref={colRef}
        className="relative z-10 container mx-auto px-4 sm:px-6 py-14"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* Col 1 — About blurb */}
          <motion.div
            variants={colVariants}
            initial="hidden"
            animate={colVisible ? "visible" : "hidden"}
            custom={0}
          >
            <h4
              className="text-xs font-bold text-gray-400 uppercase mb-5"
              style={{ letterSpacing: "0.22em" }}
            >
              About
            </h4>
            <p
              className="text-gray-500 text-sm leading-relaxed mb-6"
              style={{ lineHeight: 1.85, wordSpacing: "0.03em" }}
            >
              We build secure, AI-powered software solutions that help
              businesses scale faster and operate smarter. Based in Kampala,
              serving Uganda and East Africa.
            </p>
            {/* Location pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/6 bg-white/3">
              <MapPin size={11} className="text-green-600" />
              <span
                className="text-xs text-gray-500"
                style={{ letterSpacing: "0.05em" }}
              >
                Kampala, Uganda
              </span>
            </div>
          </motion.div>

          {/* Col 2 — Quick Links */}
          <motion.nav
            aria-label="Quick links"
            variants={colVariants}
            initial="hidden"
            animate={colVisible ? "visible" : "hidden"}
            custom={1}
          >
            <h4
              className="text-xs font-bold text-gray-400 uppercase mb-5"
              style={{ letterSpacing: "0.22em" }}
            >
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 text-sm text-gray-500
                               hover:text-gray-200 transition-colors duration-200"
                  >
                    <span
                      className="w-3 h-px bg-gray-700 group-hover:w-4 group-hover:bg-green-600
                                 transition-all duration-300 flex-shrink-0"
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.nav>

          {/* Col 3 — Services */}
          <motion.nav
            aria-label="Our services"
            variants={colVariants}
            initial="hidden"
            animate={colVisible ? "visible" : "hidden"}
            custom={2}
          >
            <h4
              className="text-xs font-bold text-gray-400 uppercase mb-5"
              style={{ letterSpacing: "0.22em" }}
            >
              Services
            </h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 text-sm text-gray-500
                               hover:text-gray-200 transition-colors duration-200"
                  >
                    <span
                      className="w-3 h-px bg-gray-700 group-hover:w-4 group-hover:bg-green-600
                                 transition-all duration-300 flex-shrink-0"
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.nav>

          {/* Col 4 — Contact */}
          <motion.div
            variants={colVariants}
            initial="hidden"
            animate={colVisible ? "visible" : "hidden"}
            custom={3}
          >
            <h4
              className="text-xs font-bold text-gray-400 uppercase mb-5"
              style={{ letterSpacing: "0.22em" }}
            >
              Get In Touch
            </h4>
            <ul className="space-y-3">
              {contactItems.map(({ Icon, href, external, lines }, i) => {
                const inner = (
                  <div className="group flex items-start gap-3">
                    <div className="w-7 h-7 rounded-lg border border-white/6 bg-white/3
                                    flex items-center justify-center flex-shrink-0 mt-0.5
                                    group-hover:border-green-900/50 group-hover:bg-green-500/8
                                    transition-all duration-300">
                      <Icon size={12} className="text-gray-500 group-hover:text-green-500 transition-colors duration-300" strokeWidth={1.8} />
                    </div>
                    <div>
                      {lines.map((line, j) => (
                        <span
                          key={j}
                          className="block text-sm text-gray-500 group-hover:text-gray-300
                                     transition-colors duration-200"
                          style={{ letterSpacing: "0.01em" }}
                        >
                          {line}
                        </span>
                      ))}
                    </div>
                  </div>
                );

                return href ? (
                  <li key={i}>
                    <a
                      href={href}
                      {...(external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                    >
                      {inner}
                    </a>
                  </li>
                ) : (
                  <li key={i}>{inner}</li>
                );
              })}
            </ul>
          </motion.div>
        </div>
      </div>

      {/* ── Bottom bar ──────────────────────────────────────────────────────── */}
      <div
        className="relative z-10 border-t border-white/5"
      >
        <div className="container mx-auto px-4 sm:px-6 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">

            <p
              className="text-gray-600 text-xs"
              style={{ letterSpacing: "0.03em" }}
            >
              &copy; {new Date().getFullYear()} Zooft Technologies. All rights reserved.
            </p>

            <div className="flex items-center gap-6">
              {[
                { label: "Privacy Policy",  href: "/privacy" },
                { label: "Terms of Service", href: "/terms" },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="group inline-flex items-center gap-1 text-xs text-gray-600
                             hover:text-gray-300 transition-colors duration-200"
                  style={{ letterSpacing: "0.03em" }}
                >
                  {item.label}
                  <ArrowUpRight
                    size={10}
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;