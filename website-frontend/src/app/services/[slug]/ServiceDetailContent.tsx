"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Code, Globe, DatabaseZap, Smartphone, MessagesSquare,
  GraduationCap, Check, Star, ArrowRight, ArrowLeft,
  Quote, type LucideIcon,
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

// ─── Shared background ────────────────────────────────────────────────────────
const SectionBg = ({ children }: { children?: React.ReactNode }) => (
  <div className="absolute inset-0 pointer-events-none" aria-hidden>
    <div
      className="absolute inset-0 opacity-[0.042]"
      style={{
        backgroundImage: "radial-gradient(circle, #4ade80 1px, transparent 1px)",
        backgroundSize: "34px 34px",
      }}
    />
    {children}
  </div>
);

// ─── Eyebrow pill ─────────────────────────────────────────────────────────────
const Eyebrow = ({ label }: { label: string }) => (
  <div className="inline-flex items-center gap-3 mb-7 px-5 py-2 rounded-full border border-green-500/25 bg-green-500/10">
    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
    <span className="text-xs font-semibold text-green-400 uppercase" style={{ letterSpacing: "0.24em" }}>
      {label}
    </span>
  </div>
);

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function ServiceDetailContent({ service }: { service: Service }) {
  const Icon = serviceIcons[service.id] || Code;
  const currentIndex  = services.findIndex((s) => s.id === service.id);
  const prevService   = currentIndex > 0 ? services[currentIndex - 1] : null;
  const nextService   = currentIndex < services.length - 1 ? services[currentIndex + 1] : null;

  const featRef = useRef<HTMLDivElement>(null);
  const featVis = useInView(featRef, { once: true, amount: 0.15 });
  const testRef = useRef<HTMLDivElement>(null);
  const testVis = useInView(testRef, { once: true, amount: 0.3 });

  // JSON-LD
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.longDescription,
    provider: {
      "@type": "Organization",
      name: "Zooft Technologies",
      url: "https://zoofttechnologies.com",
    },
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
          HERO
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28"
        style={{ background: "linear-gradient(160deg, #060d06 0%, #0b150b 50%, #0e1a0e 100%)" }}
      >
        <SectionBg>
          <div className="absolute -top-40 -left-40 w-[560px] h-[560px] rounded-full"
            style={{ background: "radial-gradient(circle, rgba(22,163,74,0.10) 0%, transparent 65%)", filter: "blur(72px)" }} />
          <div className="absolute -bottom-32 -right-32 w-[480px] h-[480px] rounded-full"
            style={{ background: "radial-gradient(circle, rgba(22,163,74,0.07) 0%, transparent 65%)", filter: "blur(60px)" }} />
          {/* Horizontal scan line */}
          <motion.div
            className="absolute left-0 right-0 h-px pointer-events-none"
            style={{ background: "linear-gradient(to right, transparent, rgba(74,222,128,0.18), transparent)", top: "42%" }}
            animate={{ opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
        </SectionBg>

        <div className="relative z-10 container mx-auto px-4 sm:px-6">

          {/* Back link */}
          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0}>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-gray-500 hover:text-green-400 text-sm mb-10 transition-colors duration-200 group"
              style={{ letterSpacing: "0.02em" }}
            >
              <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform duration-200" />
              Back to All Services
            </Link>
          </motion.div>

          {/* Icon + headings */}
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-8">

            {/* Icon bubble */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -6 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
              className="w-20 h-20 rounded-2xl flex items-center justify-center shrink-0 border border-green-500/25"
              style={{
                background: "rgba(22,163,74,0.12)",
                backdropFilter: "blur(8px)",
                boxShadow: "0 0 36px rgba(22,163,74,0.22)",
              }}
            >
              <Icon className="h-9 w-9 text-green-400" strokeWidth={1.7} />
            </motion.div>

            <div>
              <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0}>
                <Eyebrow label={service.id.replace(/-/g, " ")} />
              </motion.div>

              <motion.h1
                variants={fadeUp} initial="hidden" animate="visible" custom={1}
                className="font-extrabold text-white mb-4"
                style={{ fontSize: "clamp(2rem, 5vw, 3.8rem)", letterSpacing: "-0.03em", lineHeight: 1.07 }}
              >
                {service.title}
              </motion.h1>

              <motion.p
                variants={fadeUp} initial="hidden" animate="visible" custom={2}
                className="text-gray-400 max-w-3xl"
                style={{ fontSize: "1.1rem", lineHeight: 1.88, wordSpacing: "0.03em" }}
              >
                {service.description}
              </motion.p>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          DESCRIPTION + FEATURES / BENEFITS
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden py-20 md:py-28"
        style={{ background: "linear-gradient(180deg, #0e1a0e 0%, #0b150b 100%)" }}
      >
        <SectionBg />

        <div ref={featRef} className="relative z-10 container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">

            {/* Left: long description + CTA */}
            <motion.div
              className="lg:col-span-3"
              initial={{ opacity: 0, x: -40 }}
              animate={featVis ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2
                className="font-extrabold text-white mb-6"
                style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)", letterSpacing: "-0.03em", lineHeight: 1.1 }}
              >
                What We{" "}
                <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #4ade80, #16a34a)" }}>
                  Deliver
                </span>
              </h2>
              <p className="text-gray-400 leading-[1.88] mb-10" style={{ wordSpacing: "0.03em" }}>
                {service.longDescription}
              </p>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-xl font-bold text-sm text-white shadow-lg shadow-green-900/50 hover:shadow-green-700/50 hover:scale-[1.02] transition-all duration-300"
                style={{ background: "linear-gradient(135deg, #16a34a 0%, #15803d 100%)", letterSpacing: "0.03em" }}
              >
                Start Your Project
                <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform duration-300" />
              </Link>
            </motion.div>

            {/* Right: feature + benefit cards */}
            <div className="lg:col-span-2 flex flex-col gap-5">

              {/* Features card */}
              <motion.div
                initial={{ opacity: 0, x: 40, y: 20 }}
                animate={featVis ? { opacity: 1, x: 0, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="relative rounded-2xl overflow-hidden border border-green-900/50 hover:border-green-700/50 transition-all duration-400 group"
                style={{ background: "linear-gradient(145deg, rgba(14,22,14,0.98) 0%, rgba(8,14,8,1) 100%)" }}
              >
                <div className="h-0.5 w-full" style={{ background: "linear-gradient(to right, transparent, #16a34a, #4ade80, transparent)" }} />
                {/* Hover glow */}
                <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-600 pointer-events-none"
                  style={{ background: "radial-gradient(circle, rgba(22,163,74,0.18) 0%, transparent 70%)", filter: "blur(16px)" }} />
                <div className="p-7">
                  <p className="text-[10px] font-bold text-green-500 uppercase mb-5" style={{ letterSpacing: "0.24em" }}>
                    What You Get
                  </p>
                  <ul className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: 12 }}
                        animate={featVis ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.35, delay: 0.2 + idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                        className="flex items-start gap-3 text-gray-400 text-sm"
                        style={{ lineHeight: 1.75 }}
                      >
                        <Check size={13} className="text-green-500 mt-0.5 shrink-0" strokeWidth={2.5} />
                        {feature}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>

              {/* Benefits card */}
              <motion.div
                initial={{ opacity: 0, x: 40, y: 20 }}
                animate={featVis ? { opacity: 1, x: 0, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="relative rounded-2xl overflow-hidden border border-green-900/50 hover:border-green-700/50 transition-all duration-400 group"
                style={{ background: "linear-gradient(145deg, rgba(14,22,14,0.98) 0%, rgba(8,14,8,1) 100%)" }}
              >
                <div className="h-0.5 w-full" style={{ background: "linear-gradient(to right, transparent, #4ade80, #16a34a, transparent)" }} />
                <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-600 pointer-events-none"
                  style={{ background: "radial-gradient(circle, rgba(22,163,74,0.18) 0%, transparent 70%)", filter: "blur(16px)" }} />
                <div className="p-7">
                  <p className="text-[10px] font-bold text-green-500 uppercase mb-5" style={{ letterSpacing: "0.24em" }}>
                    Why It Matters
                  </p>
                  <ul className="space-y-3">
                    {service.benefits.map((benefit, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: 12 }}
                        animate={featVis ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.35, delay: 0.3 + idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                        className="flex items-start gap-3 text-gray-400 text-sm"
                        style={{ lineHeight: 1.75 }}
                      >
                        <Star size={12} className="text-green-400 fill-green-400 mt-0.5 shrink-0" />
                        {benefit}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          TESTIMONIAL
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden py-20 md:py-28"
        style={{ background: "linear-gradient(180deg, #060d06 0%, #0a140a 100%)" }}
      >
        <SectionBg>
          <div className="absolute top-0 left-0 right-0 h-px"
            style={{ background: "linear-gradient(to right, transparent, rgba(74,222,128,0.18), transparent)" }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full"
            style={{ background: "radial-gradient(ellipse, rgba(22,163,74,0.07) 0%, transparent 65%)", filter: "blur(50px)" }} />
        </SectionBg>

        <div ref={testRef} className="relative z-10 container mx-auto px-4 sm:px-6">
          <motion.div
            className="max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 40 }}
            animate={testVis ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="relative rounded-3xl overflow-hidden border border-green-900/50 p-10 md:p-14 text-center"
              style={{
                background: "linear-gradient(145deg, rgba(13,21,13,0.99) 0%, rgba(7,12,7,1) 100%)",
                boxShadow: "0 12px 60px rgba(0,0,0,0.55)",
              }}
            >
              <div className="h-0.5 w-full absolute top-0 left-0"
                style={{ background: "linear-gradient(to right, transparent, #16a34a, #4ade80, transparent)" }} />

              {/* Quote bubble */}
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-8 border border-green-500/22"
                style={{ background: "rgba(22,163,74,0.12)" }}
              >
                <Quote className="h-6 w-6 text-green-400" strokeWidth={1.8} />
              </div>

              {/* Stars */}
              <div className="flex items-center justify-center gap-1.5 mb-7">
                {Array.from({ length: 5 }).map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={testVis ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: 0.2 + i * 0.07 }}
                  >
                    <Star size={16} className="text-green-400 fill-green-400" />
                  </motion.div>
                ))}
              </div>

              <blockquote
                className="font-medium italic mb-10"
                style={{
                  fontSize: "clamp(1.05rem, 2.5vw, 1.35rem)",
                  lineHeight: 1.78,
                  color: "rgba(255,255,255,0.82)",
                }}
              >
                &ldquo;{service.testimonial.quote}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex items-center justify-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-green-400 border border-green-800/60 flex-shrink-0"
                  style={{ background: "rgba(22,163,74,0.14)" }}
                >
                  {service.testimonial.name[0]}
                </div>
                <div className="text-left">
                  <p className="font-semibold text-white text-sm" style={{ letterSpacing: "-0.01em" }}>
                    {service.testimonial.name}
                  </p>
                  <p className="text-gray-500 text-xs mt-0.5">
                    {service.testimonial.role}, {service.testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          FAQ
      ════════════════════════════════════════════════════════════════════ */}
      <section
        aria-labelledby="faq-heading"
        className="relative overflow-hidden py-20 md:py-28"
        style={{ background: "linear-gradient(180deg, #0b150b 0%, #0e1a0e 100%)" }}
      >
        <SectionBg>
          <div className="absolute -bottom-32 -left-32 w-[440px] h-[440px] rounded-full"
            style={{ background: "radial-gradient(circle, rgba(22,163,74,0.07) 0%, transparent 65%)", filter: "blur(60px)" }} />
        </SectionBg>

        <div className="relative z-10 container mx-auto px-4 sm:px-6">
          <motion.div
            className="text-center mb-14"
            variants={fadeUp} initial="hidden" whileInView="visible"
            viewport={{ once: true, amount: 0.3 }} custom={0}
          >
            <Eyebrow label="Common Questions" />
            <h2
              id="faq-heading"
              className="font-extrabold text-white mb-5"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.4rem)", letterSpacing: "-0.03em", lineHeight: 1.08 }}
            >
              Frequently Asked{" "}
              <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #4ade80, #16a34a)" }}>
                Questions
              </span>
            </h2>
          </motion.div>

          <motion.div
            className="max-w-3xl mx-auto"
            variants={fadeUp} initial="hidden" whileInView="visible"
            viewport={{ once: true, amount: 0.1 }} custom={1}
          >
            <Accordion type="single" collapsible className="space-y-3">
              {service.faqs.map((faq, idx) => (
                <AccordionItem
                  key={idx}
                  value={`faq-${idx}`}
                  className="rounded-2xl px-6 overflow-hidden border border-green-900/50 data-[state=open]:border-green-700/50 transition-all duration-300"
                  style={{ background: "linear-gradient(145deg, rgba(14,22,14,0.98) 0%, rgba(8,14,8,1) 100%)" }}
                >
                  <AccordionTrigger
                    className="text-left font-semibold text-gray-300 hover:text-green-400 py-5 text-sm [&[data-state=open]]:text-green-400 transition-colors duration-200"
                    style={{ letterSpacing: "0.005em" }}
                  >
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-400 leading-relaxed pb-5 text-sm" style={{ lineHeight: 1.85 }}>
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          SERVICE NAVIGATION
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden py-10"
        style={{
          background: "linear-gradient(180deg, #0e1a0e 0%, #060d06 100%)",
          borderTop: "1px solid rgba(74,222,128,0.10)",
        }}
      >
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">

            {prevService ? (
              <Link
                href={`/services/${prevService.id}`}
                className="group flex items-center gap-3 text-gray-500 hover:text-green-400 transition-colors duration-200"
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center border border-white/8 group-hover:border-green-800/60 group-hover:bg-green-500/8 transition-all duration-200 flex-shrink-0"
                  style={{ background: "rgba(255,255,255,0.03)" }}
                >
                  <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform duration-200" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase text-gray-600" style={{ letterSpacing: "0.14em" }}>Previous</p>
                  <p className="font-semibold text-sm text-gray-300 group-hover:text-green-400 transition-colors duration-200">
                    {prevService.title}
                  </p>
                </div>
              </Link>
            ) : <div />}

            {/* Centre: all services link */}
            <Link
              href="/services"
              className="text-[11px] font-semibold text-green-800 hover:text-green-500 uppercase transition-colors duration-200"
              style={{ letterSpacing: "0.18em" }}
            >
              All Services
            </Link>

            {nextService ? (
              <Link
                href={`/services/${nextService.id}`}
                className="group flex items-center gap-3 text-gray-500 hover:text-green-400 transition-colors duration-200 sm:ml-auto"
              >
                <div className="text-right">
                  <p className="text-[10px] font-bold uppercase text-gray-600" style={{ letterSpacing: "0.14em" }}>Next</p>
                  <p className="font-semibold text-sm text-gray-300 group-hover:text-green-400 transition-colors duration-200">
                    {nextService.title}
                  </p>
                </div>
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center border border-white/8 group-hover:border-green-800/60 group-hover:bg-green-500/8 transition-all duration-200 flex-shrink-0"
                  style={{ background: "rgba(255,255,255,0.03)" }}
                >
                  <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform duration-200" />
                </div>
              </Link>
            ) : <div />}

          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          CTA
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden py-28 md:py-36"
        style={{ background: "linear-gradient(160deg, #060d06 0%, #0a140a 50%, #071007 100%)" }}
      >
        <SectionBg>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full"
            style={{ background: "radial-gradient(ellipse, rgba(22,163,74,0.11) 0%, transparent 60%)", filter: "blur(80px)" }} />
          <div className="absolute top-0 left-0 right-0 h-px"
            style={{ background: "linear-gradient(to right, transparent, rgba(74,222,128,0.22), transparent)" }} />
          {[320, 480, 640].map((size, i) => (
            <motion.div key={i}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-green-500/10 pointer-events-none hidden md:block"
              style={{ width: size, height: size }}
              animate={{ scale: [1, 1.04, 1], opacity: [0.4, 0.8, 0.4] }}
              transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.8 }}
            />
          ))}
        </SectionBg>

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
            Tell us about your {service.title.toLowerCase()} needs and let&apos;s explore how we can help.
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