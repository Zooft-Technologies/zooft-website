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
  ArrowRight,
  ArrowUpRight,
  Send,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { companyInfo } from "@/data/content";

// ─── Custom icons ──────────────────────────────────────────────────────────────
const TikTokIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-.88-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z" />
  </svg>
);

const XIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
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
  { label: "Custom Software",    href: "/services" },
  { label: "Web Applications",   href: "/services" },
  { label: "Mobile Apps",        href: "/services" },
  { label: "Data & Analytics",   href: "/services" },
  { label: "IT Consultancy",     href: "/services" },
  { label: "Dev Training",       href: "/services" },
];

const socials = [
  { Icon: Youtube,    href: companyInfo.social.youtube,   label: "YouTube" },
  { Icon: TikTokIcon, href: companyInfo.social.tiktok,    label: "TikTok" },
  { Icon: XIcon,      href: companyInfo.social.twitter,   label: "X" },
  { Icon: Instagram,  href: companyInfo.social.instagram, label: "Instagram" },
  { Icon: Linkedin,   href: companyInfo.social.linkedin,  label: "LinkedIn" },
  { Icon: Facebook,   href: companyInfo.social.facebook,  label: "Facebook" },
];

// ─── Reusable animated column ──────────────────────────────────────────────────
const FadeCol = ({
  children,
  delay = 0,
  visible,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  visible: boolean;
  className?: string;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 28 }}
    animate={visible ? { opacity: 1, y: 0 } : {}}
    transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

// ─── Column heading ────────────────────────────────────────────────────────────
const ColHead = ({ children }: { children: React.ReactNode }) => (
  <div className="flex items-center gap-3 mb-6">
    <span className="h-px w-4 bg-green-700" />
    <h4
      className="text-[10px] font-bold text-green-700 uppercase"
      style={{ letterSpacing: "0.28em" }}
    >
      {children}
    </h4>
  </div>
);

// ─── Footer ────────────────────────────────────────────────────────────────────
const Footer = () => {
  const topRef    = useRef<HTMLDivElement>(null);
  const mainRef   = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  const topVisible    = useInView(topRef,    { once: true, amount: 0.3 });
  const mainVisible   = useInView(mainRef,   { once: true, amount: 0.1 });
  const bottomVisible = useInView(bottomRef, { once: true, amount: 0.5 });

  return (
    <footer
      role="contentinfo"
      className="relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #050c05 0%, #030803 100%)" }}
    >
      {/* ── Decorative background ─────────────────────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        {/* Faint dot grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "radial-gradient(circle, #4ade80 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        {/* Top-centre glow */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px]"
          style={{
            background: "radial-gradient(ellipse at top, rgba(22,163,74,0.07) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
      </div>

      {/* ══════════════════════════════════════════════════════════════════════
          ZONE 1 — CTA strip
      ══════════════════════════════════════════════════════════════════════ */}
      <div
        ref={topRef}
        className="relative z-10 border-b border-white/5"
      >
        <div className="container mx-auto px-4 sm:px-6 py-14">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">

            {/* Left: headline */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={topVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-lg"
            >
              <p
                className="text-[10px] font-bold text-green-700 uppercase mb-3"
                style={{ letterSpacing: "0.28em" }}
              >
                Ready to start?
              </p>
              <h2
                className="font-extrabold text-white leading-tight"
                style={{
                  fontSize: "clamp(1.6rem, 3.5vw, 2.6rem)",
                  letterSpacing: "-0.03em",
                }}
              >
                Have a project in mind?{" "}
                <span
                  className="text-transparent bg-clip-text"
                  style={{ backgroundImage: "linear-gradient(90deg, #4ade80, #16a34a)" }}
                >
                  Let&apos;s talk.
                </span>
              </h2>
            </motion.div>

            {/* Right: CTA button + contact line */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={topVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-4"
            >
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-3
                           px-8 py-4 rounded-xl font-bold text-sm text-white
                           shadow-lg shadow-green-950/60
                           hover:shadow-green-800/40 hover:scale-[1.02]
                           transition-all duration-300"
                style={{
                  background: "linear-gradient(135deg, #16a34a 0%, #15803d 100%)",
                  letterSpacing: "0.03em",
                }}
              >
                Start Your Project
                <ArrowRight
                  size={15}
                  className="group-hover:translate-x-1 transition-transform duration-300"
                />
              </Link>
              <a
                href="mailto:contact@zoofttechnologies.com"
                className="text-xs text-gray-500 hover:text-gray-300 text-center transition-colors duration-200"
                style={{ letterSpacing: "0.04em" }}
              >
                or email us directly →
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════════════
          ZONE 2 — Oversized brand watermark + main columns
      ══════════════════════════════════════════════════════════════════════ */}
      <div ref={mainRef} className="relative z-10">

        {/* Giant watermark text — decorative, behind content */}
        <div
          className="absolute bottom-0 left-0 right-0 flex items-end justify-center
                     pointer-events-none select-none overflow-hidden"
          aria-hidden
          style={{ height: "140px" }}
        >
          <span
            className="font-extrabold text-white/[0.03] leading-none whitespace-nowrap"
            style={{ fontSize: "clamp(5rem, 16vw, 14rem)", letterSpacing: "-0.04em" }}
          >
            ZOOFT
          </span>
        </div>

        <div className="container mx-auto px-4 sm:px-6 pt-14 pb-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">

            {/* Brand col — wider */}
            <FadeCol delay={0} visible={mainVisible} className="sm:col-span-2 lg:col-span-4">
              {/* Logo + name */}
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 border border-green-900/50"
                  style={{ background: "rgba(22,163,74,0.08)" }}
                >
                  <Image
                    src="/favicon.ico"
                    alt="Zooft Technologies"
                    width={26}
                    height={26}
                    className="object-contain"
                  />
                </div>
                <div>
                  <span
                    className="block font-extrabold text-white"
                    style={{ fontSize: "1.1rem", letterSpacing: "-0.02em" }}
                  >
                    Zooft Technologies
                  </span>
                  <span
                    className="text-[10px] italic text-green-700 font-semibold"
                    style={{ letterSpacing: "0.06em" }}
                  >
                    The better way to do it.
                  </span>
                </div>
              </div>

              <p
                className="text-gray-500 text-sm mb-7"
                style={{ lineHeight: 1.85, wordSpacing: "0.02em", maxWidth: 280 }}
              >
                Secure, AI-powered software built for businesses in Uganda and
                across East Africa. We engineer products that scale.
              </p>

              {/* Social icons */}
              <div className="flex flex-wrap gap-2">
                {socials.map(({ Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className="group relative w-8 h-8 rounded-lg flex items-center justify-center
                               text-gray-600 border border-white/6
                               hover:text-green-400 hover:border-green-800/50
                               hover:bg-green-500/8 transition-all duration-300"
                  >
                    <Icon />
                  </a>
                ))}
              </div>
            </FadeCol>

            {/* Navigate + Services — always side by side in a 2-col sub-grid */}
            <FadeCol delay={0.1} visible={mainVisible} className="sm:col-span-2 lg:col-span-5">
              <div className="grid grid-cols-2 gap-6">

                {/* Quick Links */}
                <div>
                  <ColHead>Navigate</ColHead>
                  <ul className="space-y-2">
                    {quickLinks.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className="group flex items-center gap-2 text-sm text-gray-500
                                     hover:text-white transition-colors duration-200"
                        >
                          <ArrowUpRight
                            size={11}
                            className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0
                                       text-green-600 transition-all duration-200"
                          />
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Services */}
                <div>
                  <ColHead>Services</ColHead>
                  <ul className="space-y-2">
                    {serviceLinks.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className="group flex items-center gap-2 text-sm text-gray-500
                                     hover:text-white transition-colors duration-200"
                        >
                          <ArrowUpRight
                            size={11}
                            className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0
                                       text-green-600 transition-all duration-200"
                          />
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            </FadeCol>

            {/* Contact */}
            <FadeCol delay={0.26} visible={mainVisible} className="sm:col-span-2 lg:col-span-3">
              <ColHead>Contact</ColHead>
              <ul className="space-y-4">

                {/* Phone */}
                <li>
                  <a
                    href="tel:+256773252651"
                    className="group flex items-start gap-3"
                  >
                    <div className="w-7 h-7 rounded-lg bg-white/3 border border-white/6
                                    flex items-center justify-center flex-shrink-0 mt-0.5
                                    group-hover:bg-green-500/10 group-hover:border-green-800/50
                                    transition-all duration-300">
                      <Phone size={11} className="text-gray-500 group-hover:text-green-500 transition-colors" strokeWidth={1.8} />
                    </div>
                    <div>
                      <span className="block text-xs text-gray-500 group-hover:text-gray-300 transition-colors" style={{ letterSpacing: "0.01em" }}>+256 773 252 651</span>
                      <span className="block text-xs text-gray-500 group-hover:text-gray-300 transition-colors" style={{ letterSpacing: "0.01em" }}>+256 709 105 749</span>
                    </div>
                  </a>
                </li>

                {/* WhatsApp */}
                <li>
                  <a
                    href={`https://wa.me/${companyInfo.contact.whatsapp?.replace(/[^0-9]/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3"
                  >
                    <div className="w-7 h-7 rounded-lg bg-white/3 border border-white/6
                                    flex items-center justify-center flex-shrink-0
                                    group-hover:bg-green-500/10 group-hover:border-green-800/50
                                    transition-all duration-300">
                      <MessageCircle size={11} className="text-gray-500 group-hover:text-green-500 transition-colors" strokeWidth={1.8} />
                    </div>
                    <span className="text-xs text-gray-500 group-hover:text-gray-300 transition-colors" style={{ letterSpacing: "0.01em" }}>+256 773 252 651</span>
                  </a>
                </li>

                {/* Email */}
                <li>
                  <a
                    href={`mailto:${companyInfo.contact.email}`}
                    className="group flex items-center gap-3"
                  >
                    <div className="w-7 h-7 rounded-lg bg-white/3 border border-white/6
                                    flex items-center justify-center flex-shrink-0
                                    group-hover:bg-green-500/10 group-hover:border-green-800/50
                                    transition-all duration-300">
                      <Mail size={11} className="text-gray-500 group-hover:text-green-500 transition-colors" strokeWidth={1.8} />
                    </div>
                    <span className="text-xs text-gray-500 group-hover:text-gray-300 transition-colors break-all" style={{ letterSpacing: "0.01em" }}>
                      {companyInfo.contact.email}
                    </span>
                  </a>
                </li>

                {/* Location */}
                <li className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-lg bg-white/3 border border-white/6
                                  flex items-center justify-center flex-shrink-0">
                    <MapPin size={11} className="text-gray-500" strokeWidth={1.8} />
                  </div>
                  <span className="text-xs text-gray-500" style={{ letterSpacing: "0.01em" }}>
                    {companyInfo.contact.address}
                  </span>
                </li>
              </ul>
            </FadeCol>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════════════
          ZONE 3 — Bottom seal
      ══════════════════════════════════════════════════════════════════════ */}
      <div
        ref={bottomRef}
        className="relative z-10 border-t border-white/5"
      >
        <div className="container mx-auto px-4 sm:px-6 py-5">
          <motion.div
            initial={{ opacity: 0 }}
            animate={bottomVisible ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center justify-between gap-4"
          >
            {/* Left: copyright */}
            <p
              className="text-[11px] text-gray-600"
              style={{ letterSpacing: "0.04em" }}
            >
              &copy; {new Date().getFullYear()} Zooft Technologies Ltd. All rights reserved.
            </p>

            {/* Centre: small country badge */}
            <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-white/5 bg-white/2">
              <span className="text-base leading-none">🇺🇬</span>
              <span
                className="text-[10px] text-gray-600 font-medium"
                style={{ letterSpacing: "0.1em" }}
              >
                Made in Uganda
              </span>
            </div>

            {/* Right: legal links */}
            <div className="flex items-center gap-5">
              {[
                { label: "Privacy Policy",   href: "/privacy" },
                { label: "Terms of Service", href: "/terms" },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-[11px] text-gray-600 hover:text-gray-300 transition-colors duration-200"
                  style={{ letterSpacing: "0.04em" }}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;