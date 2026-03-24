"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Code, Globe, DatabaseZap, Smartphone, MessagesSquare,
  GraduationCap, Check, Star, ArrowRight, ArrowLeft,
  ArrowUpRight, Quote, ChevronDown, type LucideIcon,
} from "lucide-react";
import type { Service } from "@/types";
import { services } from "@/data/content";
import { fadeUp } from "@/lib/animations";

// ─── Icon map ─────────────────────────────────────────────────────────────────
const serviceIcons: Record<string, LucideIcon> = {
  "software-development": Code,
  "web-development":      Globe,
  "data-analytics":       DatabaseZap,
  "mobile-development":   Smartphone,
  "it-consultancy":       MessagesSquare,
  "dev-training":         GraduationCap,
};

// ─── Hero image map (/public/images/) ─────────────────────────────────────────
const serviceImages: Record<string, string> = {
  "software-development": "/images/custom software development.jpg",
  "web-development":      "/images/Web Application Development.jpg",
  "data-analytics":       "/images/Data Analytics & Insights.jpg",
  "mobile-development":   "/images/Mobile App Development.jpg",
  "it-consultancy":       "/images/IT Consultancy.jpg",
  "dev-training":         "/images/custom software development.jpg",
};

// ─── Shared decorations ───────────────────────────────────────────────────────
const DotGrid = () => (
  <div
    className="absolute inset-0 pointer-events-none opacity-[0.042]"
    style={{
      backgroundImage: "radial-gradient(circle, #4ade80 1px, transparent 1px)",
      backgroundSize: "34px 34px",
    }}
  />
);

const Eyebrow = ({ label }: { label: string }) => (
  <div className="inline-flex items-center gap-3 mb-7 px-5 py-2 rounded-full border border-green-500/25 bg-green-500/10">
    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
    <span className="text-xs font-semibold text-green-400 uppercase" style={{ letterSpacing: "0.24em" }}>
      {label}
    </span>
  </div>
);

// Word-by-word headline reveal (from About/Services hero)
const RevealHeadline = ({
  text, className = "", delay = 0, gradient = false,
}: {
  text: string; className?: string; delay?: number; gradient?: boolean;
}) => {
  const ref = useRef(null);
  const vis = useInView(ref, { once: true, amount: 0.6 });
  return (
    <span ref={ref} className={className} aria-label={text}>
      {text.split(" ").map((word, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.22em]">
          <motion.span
            className={`inline-block ${gradient ? "text-transparent bg-clip-text" : ""}`}
            style={gradient ? { backgroundImage: "linear-gradient(90deg, #4ade80, #16a34a)" } : {}}
            initial={{ y: "110%", opacity: 0 }}
            animate={vis ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.52, delay: delay + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
};

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function ServiceDetailContent({ service }: { service: Service }) {
  const Icon = serviceIcons[service.id] || Code;
  const heroImage = serviceImages[service.id] || serviceImages['software-development'];
  const currentIndex = services.findIndex((s) => s.id === service.id);
  const prevService  = currentIndex > 0 ? services[currentIndex - 1] : null;
  const nextService  = currentIndex < services.length - 1 ? services[currentIndex + 1] : null;

  const deliverRef = useRef<HTMLDivElement>(null);
  const deliverVis = useInView(deliverRef, { once: true, amount: 0.15 });
  const testRef    = useRef<HTMLDivElement>(null);
  const testVis    = useInView(testRef, { once: true, amount: 0.3 });

  // JSON-LD
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.longDescription,
    provider: { "@type": "Organization", name: "Zooft Technologies", url: "https://zoofttechnologies.com" },
    areaServed: { "@type": "Place", name: "Uganda, East Africa" },
    serviceType: service.title,
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* ════════════════════════════════════════════════════════════════════
          1. HERO — split layout: content left, image right
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden min-h-screen flex flex-col justify-center"
        style={{ background: "linear-gradient(160deg, #060d06 0%, #0b150b 55%, #0e1a0e 100%)" }}
      >
        <DotGrid />

        {/* Left-side orb */}
        <div className="absolute -top-48 -left-48 w-[560px] h-[560px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(22,163,74,0.11) 0%, transparent 60%)", filter: "blur(80px)" }} />

        {/* Animated scan line */}
        <motion.div
          className="absolute left-0 right-0 h-px pointer-events-none"
          style={{ background: "linear-gradient(to right, transparent, rgba(74,222,128,0.16), transparent)", top: "48%" }}
          animate={{ opacity: [0.2, 0.55, 0.2] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative z-10 container mx-auto px-4 sm:px-6 pt-28 pb-16 md:pt-36 md:pb-20">

          {/* Breadcrumb */}
          <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.45 }}>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-gray-500 hover:text-green-400 text-xs font-semibold uppercase mb-12 transition-colors duration-200 group"
              style={{ letterSpacing: "0.14em" }}
            >
              <ArrowLeft size={13} className="group-hover:-translate-x-0.5 transition-transform duration-200" />
              Services
              <span className="text-gray-700 mx-1">/</span>
              <span className="text-green-600">{service.title}</span>
            </Link>
          </motion.div>

          {/* ── Two-column split ── */}
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

            {/* ── LEFT: content ── */}
            <div className="w-full lg:w-1/2">

              {/* Icon + eyebrow */}
              <div className="flex items-center gap-5 mb-7">
                <motion.div
                  initial={{ opacity: 0, scale: 0.75, rotate: -8 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
                  className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border border-green-500/28"
                  style={{ background: "rgba(22,163,74,0.13)", boxShadow: "0 0 28px rgba(22,163,74,0.22)" }}
                >
                  <Icon className="h-7 w-7 text-green-400" strokeWidth={1.7} />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.45, delay: 0.2 }}
                >
                  <Eyebrow label={service.id.replace(/-/g, " ")} />
                </motion.div>
              </div>

              {/* Headline — word reveal */}
              <h1
                className="font-extrabold text-white mb-6"
                style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)", letterSpacing: "-0.03em", lineHeight: 1.07 }}
              >
                <RevealHeadline text={service.title} delay={0.15} />
              </h1>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="text-gray-400 mb-10"
                style={{ fontSize: "clamp(0.95rem, 1.8vw, 1.1rem)", lineHeight: 1.9, wordSpacing: "0.03em" }}
              >
                {service.description}
              </motion.p>

              {/* CTA row */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-wrap gap-3"
              >
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-bold text-sm text-white shadow-lg shadow-green-900/50 hover:shadow-green-700/50 hover:scale-[1.02] transition-all duration-300"
                  style={{ background: "linear-gradient(135deg, #16a34a 0%, #15803d 100%)", letterSpacing: "0.03em" }}
                >
                  Start This Project
                  <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform duration-300" />
                </Link>
                <a
                  href="#deliver"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm text-white border border-white/18 bg-transparent hover:border-green-500/50 hover:bg-green-500/8 transition-all duration-300"
                  style={{ letterSpacing: "0.03em" }}
                >
                  See What We Deliver
                  <ChevronDown size={14} />
                </a>
              </motion.div>

              {/* Tagline */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.0, duration: 0.5 }}
                className="flex items-center gap-3 mt-10"
              >
                <span className="h-px w-8 bg-green-800" />
                <p className="text-xs font-semibold italic text-green-800" style={{ letterSpacing: "0.06em" }}>
                  The better way to do it.
                </p>
              </motion.div>
            </div>

            {/* ── RIGHT: image ── */}
            <motion.div
              className="w-full lg:w-1/2"
              initial={{ opacity: 0, x: 60, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            >
              <div className="relative">
                {/* Offset decorative frame — floats gently */}
                <motion.div
                  className="absolute inset-0 rounded-3xl border border-green-500/20"
                  style={{ background: "linear-gradient(135deg, rgba(22,163,74,0.16) 0%, rgba(22,163,74,0.03) 100%)" }}
                  animate={{ translateX: [16, 18, 16], translateY: [16, 14, 16] }}
                  transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                />

                {/* Image */}
                <div className="relative rounded-3xl overflow-hidden z-10">
                  <Image
                    src={heroImage}
                    alt={service.title}
                    width={700}
                    height={520}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="w-full object-cover"
                    style={{ height: "clamp(320px, 45vw, 520px)" }}
                    priority
                  />

                  {/* Green duotone overlay */}
                  <div
                    className="absolute inset-0"
                    style={{ background: "linear-gradient(160deg, rgba(4,24,4,0.55) 0%, rgba(22,163,74,0.08) 55%, rgba(4,24,4,0.40) 100%)" }}
                  />

                  {/* Service title badge — bottom-left */}
                  <motion.div
                    className="absolute bottom-5 left-5 z-20 flex items-center gap-2.5 px-4 py-2.5 rounded-xl"
                    style={{ background: "rgba(6,15,6,0.90)", backdropFilter: "blur(12px)", border: "1px solid rgba(74,222,128,0.22)" }}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9, duration: 0.5 }}
                  >
                    <Icon size={13} className="text-green-400 flex-shrink-0" strokeWidth={1.8} />
                    <span className="text-xs font-semibold text-white/80" style={{ letterSpacing: "0.05em" }}>
                      {service.title}
                    </span>
                  </motion.div>
                </div>

                {/* Floating feature-count badge — bottom-right */}
                <motion.div
                  className="absolute -bottom-4 -right-4 z-20 px-5 py-3 rounded-2xl flex flex-col items-center"
                  style={{
                    background: "linear-gradient(135deg, #16a34a, #15803d)",
                    boxShadow: "0 8px 28px rgba(22,163,74,0.40)",
                  }}
                  initial={{ opacity: 0, scale: 0.7, rotate: -6 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ delay: 1.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="text-2xl font-black text-white leading-none" style={{ letterSpacing: "-0.04em" }}>
                    {service.features.length}+
                  </span>
                  <span className="text-[9px] font-bold text-white/75 uppercase mt-0.5" style={{ letterSpacing: "0.12em" }}>
                    Features
                  </span>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll cue */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.6 }}
        >
          <span className="text-[9px] text-white/30 uppercase" style={{ letterSpacing: "0.2em" }}>Explore</span>
          <motion.div
            className="w-px h-7 bg-gradient-to-b from-green-600/60 to-transparent"
            animate={{ scaleY: [0, 1, 0], originY: 0 }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          2. WHAT WE DELIVER — asymmetric split with sticky sidebar
      ════════════════════════════════════════════════════════════════════ */}
      <section
        id="deliver"
        className="relative overflow-hidden py-24 md:py-32"
        style={{ background: "linear-gradient(180deg, #0e1a0e 0%, #0b150b 100%)" }}
      >
        <DotGrid />
        <div className="absolute top-1/2 right-0 w-[480px] h-[480px] rounded-full pointer-events-none -translate-y-1/2"
          style={{ background: "radial-gradient(circle, rgba(22,163,74,0.07) 0%, transparent 65%)", filter: "blur(60px)" }} />

        <div ref={deliverRef} className="relative z-10 container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

            {/* Left sticky: section label + headline + description + CTA */}
            <motion.div
              className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start"
              initial={{ opacity: 0, x: -50 }}
              animate={deliverVis ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <Eyebrow label="What We Deliver" />

              <h2
                className="font-extrabold text-white mb-6"
                style={{ fontSize: "clamp(1.8rem, 3.8vw, 2.8rem)", letterSpacing: "-0.03em", lineHeight: 1.1 }}
              >
                Built around{" "}
                <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #4ade80, #16a34a)" }}>
                  your business,
                </span>{" "}
                not a template.
              </h2>

              <p className="text-gray-400 leading-[1.88] mb-8" style={{ wordSpacing: "0.03em" }}>
                {service.longDescription}
              </p>

              {/* Tagline divider */}
              <div className="flex items-center gap-3 mb-8">
                <span className="h-px w-8 bg-green-800" />
                <p className="text-xs font-semibold italic text-green-700" style={{ letterSpacing: "0.06em" }}>
                  Built in Kampala. Deployed for the world.
                </p>
              </div>

              <Link
                href="/contact"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-bold text-sm text-white shadow-lg shadow-green-900/50 hover:shadow-green-700/50 hover:scale-[1.02] transition-all duration-300"
                style={{ background: "linear-gradient(135deg, #16a34a 0%, #15803d 100%)", letterSpacing: "0.03em" }}
              >
                Start Your Project
                <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </motion.div>

            {/* Right: features + benefits stacked */}
            <div className="lg:col-span-7 flex flex-col gap-5">

              {/* ── Features ── */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={deliverVis ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="group relative rounded-3xl overflow-hidden border border-green-900/50 hover:border-green-700/50 hover:shadow-[0_20px_60px_rgba(22,163,74,0.12)] transition-all duration-500"
                style={{ background: "linear-gradient(145deg, rgba(13,21,13,0.99) 0%, rgba(7,12,7,1) 100%)" }}
              >
                <div className="h-0.5 w-full" style={{ background: "linear-gradient(to right, transparent, #16a34a, #4ade80, transparent)" }} />
                <div className="absolute -top-14 -right-14 w-44 h-44 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                  style={{ background: "radial-gradient(circle, rgba(22,163,74,0.18) 0%, transparent 70%)", filter: "blur(20px)" }} />

                <div className="p-8 md:p-10">
                  <div className="flex items-center gap-3 mb-7">
                    <div className="w-8 h-8 rounded-xl flex items-center justify-center border border-green-500/22"
                      style={{ background: "rgba(22,163,74,0.12)" }}>
                      <Check size={14} className="text-green-400" strokeWidth={2.5} />
                    </div>
                    <p className="text-[10px] font-bold text-green-500 uppercase" style={{ letterSpacing: "0.24em" }}>
                      What You Get
                    </p>
                  </div>

                  {/* 2-column feature grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {service.features.map((feature, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={deliverVis ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.35, delay: 0.2 + idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                        className="flex items-start gap-3 px-4 py-3.5 rounded-xl border border-white/5 hover:border-green-900/50 hover:bg-green-500/4 transition-all duration-300"
                        style={{ background: "rgba(255,255,255,0.02)" }}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0 mt-1.5" />
                        <span className="text-gray-300 text-sm" style={{ lineHeight: 1.65 }}>{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="absolute bottom-0 left-10 right-10 h-px"
                  style={{ background: "linear-gradient(to right, transparent, rgba(74,222,128,0.14), transparent)" }} />
              </motion.div>

              {/* ── Benefits ── */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={deliverVis ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="group relative rounded-3xl overflow-hidden border border-green-900/50 hover:border-green-700/50 hover:shadow-[0_20px_60px_rgba(22,163,74,0.12)] transition-all duration-500"
                style={{ background: "linear-gradient(145deg, rgba(13,21,13,0.99) 0%, rgba(7,12,7,1) 100%)" }}
              >
                <div className="h-0.5 w-full" style={{ background: "linear-gradient(to right, transparent, #4ade80, #86efac, #4ade80, transparent)" }} />
                <div className="absolute -top-14 -right-14 w-44 h-44 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                  style={{ background: "radial-gradient(circle, rgba(22,163,74,0.18) 0%, transparent 70%)", filter: "blur(20px)" }} />

                <div className="p-8 md:p-10">
                  <div className="flex items-center gap-3 mb-7">
                    <div className="w-8 h-8 rounded-xl flex items-center justify-center border border-green-500/22"
                      style={{ background: "rgba(22,163,74,0.12)" }}>
                      <Star size={13} className="text-green-400 fill-green-400" />
                    </div>
                    <p className="text-[10px] font-bold text-green-500 uppercase" style={{ letterSpacing: "0.24em" }}>
                      Why It Matters
                    </p>
                  </div>

                  <div className="flex flex-col gap-4">
                    {service.benefits.map((benefit, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: 16 }}
                        animate={deliverVis ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.4, delay: 0.3 + idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                        className="flex items-start gap-4"
                      >
                        {/* Number */}
                        <span
                          className="flex-shrink-0 text-[11px] font-black text-green-700 w-6 text-right leading-none mt-0.5"
                          style={{ letterSpacing: "-0.02em" }}
                        >
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <div className="flex-1">
                          <p className="text-gray-300 text-sm" style={{ lineHeight: 1.75 }}>{benefit}</p>
                          {idx < service.benefits.length - 1 && (
                            <div className="mt-4 h-px" style={{ background: "rgba(74,222,128,0.07)" }} />
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          3. TESTIMONIAL — large editorial pull-quote
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden py-24 md:py-32"
        style={{ background: "linear-gradient(180deg, #060d06 0%, #0a140a 100%)" }}
      >
        <DotGrid />
        <div className="absolute top-0 left-0 right-0 h-px"
          style={{ background: "linear-gradient(to right, transparent, rgba(74,222,128,0.18), transparent)" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(ellipse, rgba(22,163,74,0.07) 0%, transparent 65%)", filter: "blur(60px)" }} />

        <div ref={testRef} className="relative z-10 container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={testVis ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl mx-auto"
          >
            {/* Large quote mark watermark */}
            <div
              className="absolute -top-8 left-8 text-[12rem] font-black leading-none select-none pointer-events-none"
              style={{ color: "rgba(22,163,74,0.06)", letterSpacing: "-0.05em" }}
            >
              "
            </div>

            <div
              className="relative rounded-3xl overflow-hidden border border-green-900/50 px-8 py-12 md:px-16 md:py-16"
              style={{
                background: "linear-gradient(145deg, rgba(13,21,13,0.99) 0%, rgba(7,12,7,1) 100%)",
                boxShadow: "0 16px 80px rgba(0,0,0,0.60)",
              }}
            >
              <div className="h-0.5 w-full absolute top-0 left-0"
                style={{ background: "linear-gradient(to right, transparent, #16a34a, #4ade80, transparent)" }} />

              {/* Stars */}
              <div className="flex items-center gap-1.5 mb-8">
                {Array.from({ length: 5 }).map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.4 }}
                    animate={testVis ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: 0.15 + i * 0.08 }}
                  >
                    <Star size={15} className="text-green-400 fill-green-400" />
                  </motion.div>
                ))}
              </div>

              {/* Pull quote — large editorial */}
              <blockquote
                className="font-bold italic mb-10 text-white"
                style={{
                  fontSize: "clamp(1.25rem, 3vw, 2rem)",
                  lineHeight: 1.55,
                  letterSpacing: "-0.015em",
                }}
              >
                <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #ffffff, rgba(255,255,255,0.75))" }}>
                  &ldquo;{service.testimonial.quote}&rdquo;
                </span>
              </blockquote>

              {/* Author row */}
              <div className="flex items-center gap-4 pt-6 border-t border-white/6">
                {/* Initial avatar */}
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-base font-black text-green-400 border border-green-700/50 flex-shrink-0"
                  style={{ background: "linear-gradient(135deg, rgba(22,163,74,0.20), rgba(22,163,74,0.06))" }}
                >
                  {service.testimonial.name[0]}
                </div>
                <div>
                  <p className="font-bold text-white" style={{ letterSpacing: "-0.01em" }}>
                    {service.testimonial.name}
                  </p>
                  <p className="text-green-700 text-sm font-medium">
                    {service.testimonial.role}
                  </p>
                  <p className="text-gray-600 text-xs mt-0.5">{service.testimonial.company}</p>
                </div>

                {/* Quote decoration — right */}
                <div className="ml-auto hidden md:block">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center border border-green-500/20"
                    style={{ background: "rgba(22,163,74,0.10)" }}
                  >
                    <Quote size={18} className="text-green-600" strokeWidth={1.8} />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          4. FAQ
      ════════════════════════════════════════════════════════════════════ */}
      <section
        aria-labelledby="faq-heading"
        className="relative overflow-hidden py-24 md:py-32"
        style={{ background: "linear-gradient(180deg, #0b150b 0%, #0e1a0e 100%)" }}
      >
        <DotGrid />
        <div className="absolute -bottom-32 -left-32 w-[440px] h-[440px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(22,163,74,0.07) 0%, transparent 65%)", filter: "blur(60px)" }} />

        <div className="relative z-10 container mx-auto px-4 sm:px-6">

          {/* Split: header left, FAQ right on large screens */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

            {/* Left: sticky header */}
            <motion.div
              className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start"
              variants={fadeUp} initial="hidden" whileInView="visible"
              viewport={{ once: true, amount: 0.3 }} custom={0}
            >
              <Eyebrow label="Common Questions" />
              <h2
                id="faq-heading"
                className="font-extrabold text-white mb-5"
                style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", letterSpacing: "-0.03em", lineHeight: 1.1 }}
              >
                Frequently{" "}
                <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #4ade80, #16a34a)" }}>
                  Asked
                </span>
              </h2>
              <p className="text-gray-500 text-sm mb-8" style={{ lineHeight: 1.85 }}>
                Everything you need to know before starting your project with us.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-green-500 hover:text-green-400 text-sm font-semibold transition-colors duration-200"
                style={{ letterSpacing: "0.02em" }}
              >
                Ask us directly
                <ArrowUpRight size={14} />
              </Link>
            </motion.div>

            {/* Right: accordion */}
            <motion.div
              className="lg:col-span-8"
              variants={fadeUp} initial="hidden" whileInView="visible"
              viewport={{ once: true, amount: 0.1 }} custom={1}
            >
              <Accordion type="single" collapsible className="space-y-3">
                {service.faqs.map((faq, idx) => (
                  <AccordionItem
                    key={idx}
                    value={`faq-${idx}`}
                    className="group rounded-2xl px-6 overflow-hidden border border-green-900/50 data-[state=open]:border-green-700/50 transition-all duration-300"
                    style={{ background: "linear-gradient(145deg, rgba(14,22,14,0.98) 0%, rgba(8,14,8,1) 100%)" }}
                  >
                    <AccordionTrigger
                      className="text-left font-semibold text-gray-300 hover:text-green-400 py-5 text-sm [&[data-state=open]]:text-green-400 transition-colors duration-200"
                      style={{ letterSpacing: "0.005em" }}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className="text-[10px] font-black text-green-900 group-data-[state=open]:text-green-600 flex-shrink-0 transition-colors duration-200"
                          style={{ letterSpacing: "-0.01em" }}
                        >
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        {faq.question}
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-400 pb-5 text-sm pl-7" style={{ lineHeight: 1.88 }}>
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          5. SERVICE NAVIGATION — animated strip
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden"
        style={{
          background: "linear-gradient(180deg, #0e1a0e 0%, #060d06 100%)",
          borderTop: "1px solid rgba(74,222,128,0.10)",
        }}
      >
        <div className="container mx-auto px-4 sm:px-6 py-8">
          <div className="flex items-stretch gap-4">

            {/* Prev */}
            {prevService ? (
              <Link
                href={`/services/${prevService.id}`}
                className="group flex-1 flex items-center gap-4 px-5 py-4 rounded-2xl border border-green-900/40 hover:border-green-700/50 hover:bg-green-500/5 transition-all duration-300"
                style={{ background: "rgba(255,255,255,0.02)" }}
              >
                <div className="w-9 h-9 rounded-xl flex items-center justify-center border border-white/8 group-hover:border-green-800/60 group-hover:bg-green-500/10 transition-all duration-200 flex-shrink-0"
                  style={{ background: "rgba(255,255,255,0.03)" }}>
                  <ArrowLeft size={14} className="text-gray-500 group-hover:text-green-400 group-hover:-translate-x-0.5 transition-all duration-200" />
                </div>
                <div className="min-w-0">
                  <p className="text-[9px] font-bold uppercase text-gray-600 mb-0.5" style={{ letterSpacing: "0.18em" }}>Previous</p>
                  <p className="font-semibold text-sm text-gray-300 group-hover:text-green-400 transition-colors duration-200 truncate">{prevService.title}</p>
                </div>
              </Link>
            ) : (
              <div className="flex-1" />
            )}

            {/* Centre: all services */}
            <Link
              href="/services"
              className="flex items-center justify-center px-6 py-4 rounded-2xl border border-green-900/30 hover:border-green-700/50 hover:bg-green-500/5 transition-all duration-300 flex-shrink-0"
              style={{ background: "rgba(255,255,255,0.015)" }}
            >
              <span className="text-[10px] font-bold uppercase text-green-800 hover:text-green-500 transition-colors duration-200" style={{ letterSpacing: "0.2em" }}>
                All Services
              </span>
            </Link>

            {/* Next */}
            {nextService ? (
              <Link
                href={`/services/${nextService.id}`}
                className="group flex-1 flex items-center justify-end gap-4 px-5 py-4 rounded-2xl border border-green-900/40 hover:border-green-700/50 hover:bg-green-500/5 transition-all duration-300"
                style={{ background: "rgba(255,255,255,0.02)" }}
              >
                <div className="min-w-0 text-right">
                  <p className="text-[9px] font-bold uppercase text-gray-600 mb-0.5" style={{ letterSpacing: "0.18em" }}>Next</p>
                  <p className="font-semibold text-sm text-gray-300 group-hover:text-green-400 transition-colors duration-200 truncate">{nextService.title}</p>
                </div>
                <div className="w-9 h-9 rounded-xl flex items-center justify-center border border-white/8 group-hover:border-green-800/60 group-hover:bg-green-500/10 transition-all duration-200 flex-shrink-0"
                  style={{ background: "rgba(255,255,255,0.03)" }}>
                  <ArrowRight size={14} className="text-gray-500 group-hover:text-green-400 group-hover:translate-x-0.5 transition-all duration-200" />
                </div>
              </Link>
            ) : (
              <div className="flex-1" />
            )}

          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          6. CTA — pulsing orbital rings
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden py-28 md:py-36"
        style={{ background: "linear-gradient(160deg, #060d06 0%, #0a140a 50%, #071007 100%)" }}
      >
        <DotGrid />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(ellipse, rgba(22,163,74,0.12) 0%, transparent 60%)", filter: "blur(80px)" }} />
        <div className="absolute top-0 left-0 right-0 h-px"
          style={{ background: "linear-gradient(to right, transparent, rgba(74,222,128,0.22), transparent)" }} />

        {/* Pulsing rings */}
        {[300, 460, 620].map((size, i) => (
          <motion.div key={i}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-green-500/10 pointer-events-none hidden md:block"
            style={{ width: size, height: size }}
            animate={{ scale: [1, 1.04, 1], opacity: [0.35, 0.75, 0.35] }}
            transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.9 }}
          />
        ))}

        <div className="relative z-10 container mx-auto px-4 sm:px-6 text-center">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} custom={0}>
            <Eyebrow label="Ready to Start?" />
          </motion.div>

          <motion.h2
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} custom={1}
            className="font-extrabold text-white mb-6"
            style={{ fontSize: "clamp(2rem, 5vw, 3.8rem)", letterSpacing: "-0.03em", lineHeight: 1.07 }}
          >
            Let&apos;s Build{" "}
            <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #4ade80, #16a34a)" }}>
              Something Great
            </span>
          </motion.h2>

          <motion.p
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} custom={2}
            className="text-gray-400 max-w-2xl mx-auto mb-12"
            style={{ fontSize: "1.1rem", lineHeight: 1.88, wordSpacing: "0.04em" }}
          >
            Tell us about your {service.title.toLowerCase()} needs and let&apos;s explore how we can help
            your business grow.
          </motion.p>

          <motion.div
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} custom={3}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-14"
          >
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-3 px-9 py-4 rounded-xl font-bold text-sm text-white shadow-lg shadow-green-900/50 hover:shadow-green-700/50 hover:scale-[1.02] transition-all duration-300"
              style={{ background: "linear-gradient(135deg, #16a34a 0%, #15803d 100%)", letterSpacing: "0.03em" }}
            >
              Contact Us
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-3 px-9 py-4 rounded-xl font-bold text-sm text-white border border-white/20 bg-transparent hover:border-green-500/50 hover:bg-green-500/8 transition-all duration-300"
              style={{ letterSpacing: "0.03em" }}
            >
              <ArrowLeft size={14} />
              All Services
            </Link>
          </motion.div>

          <motion.div
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} custom={4}
            className="flex items-center justify-center gap-4"
          >
            <span className="h-px w-12 bg-green-800" />
            <p className="text-sm font-semibold italic text-green-700" style={{ letterSpacing: "0.07em" }}>
              The better way to do it.
            </p>
            <span className="h-px w-12 bg-green-800" />
          </motion.div>
        </div>
      </section>
    </>
  );
}