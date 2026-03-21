"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import Link from "next/link";
import {  Accordion, AccordionContent, AccordionItem, AccordionTrigger,} from "@/components/ui/accordion";
import {Code, Globe, DatabaseZap, Smartphone, MessagesSquare,GraduationCap, Check, Star,
  ArrowRight, ArrowUpRight, Quote, Users, Repeat, Handshake, type LucideIcon,
} from "lucide-react";
import { services } from "@/data/content";
import TechLogos from "@/components/TechLogos";
import { fadeUp } from "@/lib/animations";

// ─── Data ─────────────────────────────────────────────────────────────────────
const serviceIcons: Record<string, LucideIcon> = {
  "software-development": Code,
  "web-development": Globe,
  "data-analytics": DatabaseZap,
  "mobile-development": Smartphone,
  "it-consultancy": MessagesSquare,
  "dev-training": GraduationCap,
};

const processSteps = [
  {
    step: "01",
    title: "Discovery",
    description:
      "We listen to understand your business goals, challenges, and users before writing a single line of code.",
  },
  {
    step: "02",
    title: "Planning",
    description:
      "We design a detailed project roadmap with clear milestones, architecture decisions, and timelines.",
  },
  {
    step: "03",
    title: "Development",
    description:
      "We build iteratively using agile sprints, with regular demos and feedback loops to keep you in control.",
  },
  {
    step: "04",
    title: "Launch & Support",
    description:
      "We deploy, monitor, and provide ongoing support to ensure your product runs smoothly in production.",
  },
];

const engagementModels = [
  {
    icon: Handshake,
    title: "Fixed Price",
    description:
      "Ideal for projects with well-defined scope and requirements. You get a clear budget upfront with no surprises.",
    bestFor: "MVPs, landing pages, small to mid-sized projects",
  },
  {
    icon: Repeat,
    title: "Monthly Retainer",
    description:
      "A dedicated allocation of development hours each month for ongoing feature work, maintenance, and support.",
    bestFor: "Growing products, continuous improvement, long-term partnerships",
  },
  {
    icon: Users,
    title: "Dedicated Team",
    description:
      "A full development team embedded in your workflow — designers, developers, and QA engineers working as your own.",
    bestFor: "Large-scale projects, enterprise solutions, rapid scaling",
  },
];

const generalFaqs = [
  {
    question: "How do we get started with a project?",
    answer:
      "It starts with a conversation. Reach out through our contact page or WhatsApp, and we will schedule a free discovery call to understand your needs, timeline, and budget. From there, we provide a detailed proposal.",
  },
  {
    question: "What is your typical project timeline?",
    answer:
      "Most projects run 8–16 weeks from discovery to launch, depending on complexity. We work in 2-week agile sprints so you see progress regularly and can provide feedback throughout the process.",
  },
  {
    question: "Do you work with startups or only established businesses?",
    answer:
      "We work with both. Whether you are a startup building your first MVP or an established company modernizing legacy systems, we tailor our approach to your stage and budget.",
  },
  {
    question: "What industries do you serve?",
    answer:
      "We have delivered solutions across fintech, healthcare, agriculture, logistics, e-commerce, education, and more. Our team adapts quickly to domain-specific requirements.",
  },
  {
    question: "How do you ensure quality and security?",
    answer:
      "Every project includes code reviews, automated testing, security best practices (OWASP), and CI/CD pipelines. We follow secure-by-default principles and conduct regular security audits.",
  },
  {
    question: "Can you take over an existing project?",
    answer:
      "Yes. We regularly take over and improve existing codebases. We start with a technical audit to assess the current state, then create a prioritized plan for improvements and new features.",
  },
];

// ─── JSON-LD ──────────────────────────────────────────────────────────────────
const servicesJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Zooft Technologies Services",
  description:
    "Custom software development, web and mobile apps, data analytics, IT consultancy, and developer training in Uganda and East Africa.",
  itemListElement: services.map((service, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Service",
      name: service.title,
      description: service.description,
      url: `https://zoofttechnologies.com/services/${service.id}`,
      provider: { "@type": "Organization", name: "Zooft Technologies" },
    },
  })),
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: generalFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

// ─── Shared section background ────────────────────────────────────────────────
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

// ─── Process timeline ─────────────────────────────────────────────────────────
function ProcessTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.6"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={containerRef} className="relative max-w-3xl mx-auto">
      {/* Static background line */}
      <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-green-900/60" />
      {/* Animated progress line */}
      <motion.div
        className="absolute left-6 md:left-8 top-0 w-px origin-top"
        style={{
          height: lineHeight,
          background: "linear-gradient(to bottom, #4ade80, #16a34a)",
        }}
      />

      <div className="space-y-12 md:space-y-16">
        {processSteps.map((step, index) => (
          <motion.div
            key={step.step}
            className="relative flex items-start gap-6 md:gap-8"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={index}
          >
            {/* Step circle */}
            <div
              className="relative z-10 w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center shrink-0 border border-green-500/30"
              style={{
                background: "linear-gradient(135deg, #16a34a 0%, #15803d 100%)",
                boxShadow: "0 0 24px rgba(22,163,74,0.30)",
              }}
            >
              <span className="text-white font-bold text-sm">{step.step}</span>
            </div>

            {/* Content */}
            <div className="pt-2 md:pt-3">
              <h3
                className="font-bold text-white mb-2"
                style={{ fontSize: "1.2rem", letterSpacing: "-0.015em" }}
              >
                {step.title}
              </h3>
              <p className="text-gray-400 leading-relaxed text-sm" style={{ lineHeight: 1.8 }}>
                {step.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function ServicesPageContent() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

{/* ════════════════════════════════════════════════════════════════════
          HERO
      ════════════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden min-h-[92vh] flex items-center">

        {/* ── 1. Background image ──────────────────────────────────────────────
            Replace with your own image, e.g. "/images/services-hero.jpg"
            Ideal: a high-res photo of a dev team at monitors, a server room,
            or an abstract tech workspace — something that reads "craft + code".
        ─────────────────────────────────────────────────────────────────────── */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1920&q=80')`,
          }}
        />

        {/* ── 2. Overlay stack ─────────────────────────────────────────────────
            Layer A – deep darken (keeps text readable over any image)
            Layer B – brand-green tint (ties image into the green palette)
            Layer C – radial spotlight on the content area
            Layer D – bottom vignette (grounds the section)
        ─────────────────────────────────────────────────────────────────────── */}
        <div className="absolute inset-0 bg-black/65" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(14,71,14,0.35) 0%, rgba(6,182,74,0.08) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 70% at 50% 46%, rgba(0,0,0,0) 0%, rgba(0,0,0,0.40) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(6,13,6,0.80) 0%, transparent 50%)",
          }}
        />

        {/* ── 3. Dot-grid texture ──────────────────────────────────────────── */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.06]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #4ade80 1px, transparent 1px)",
            backgroundSize: "34px 34px",
          }}
        />

        {/* ── 4. Content ───────────────────────────────────────────────────── */}
        <div className="relative z-10 container mx-auto px-4 sm:px-6 pt-28 pb-24 md:pt-36 md:pb-32 flex flex-col items-center text-center">

          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-3 mb-8 px-5 py-2 rounded-full border border-green-500/30 bg-green-500/12"
            style={{ backdropFilter: "blur(8px)", background: "rgba(22,163,74,0.12)" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span
              className="text-xs font-semibold text-green-300 uppercase"
              style={{ letterSpacing: "0.24em" }}
            >
              What We Do
            </span>
          </motion.div>

          {/* Headline — word-by-word reveal */}
          <h1
            className="font-extrabold text-white mb-6 max-w-4xl"
            style={{
              fontSize: "clamp(2.6rem, 6vw, 5rem)",
              letterSpacing: "-0.03em",
              lineHeight: 1.06,
            }}
            aria-label="Everything Your Business Needs to Grow Digitally"
          >
            {/* Line 1 */}
            <span className="block">
              {["Everything", "Your", "Business"].map((word, i) => (
                <span key={i} className="inline-block overflow-hidden mr-[0.22em]">
                  <motion.span
                    className="inline-block"
                    initial={{ y: "110%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.15 + i * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </span>
            {/* Line 2 — gradient words */}
            <span className="block">
              {["Needs", "to", "Grow"].map((word, i) => (
                <span key={i} className="inline-block overflow-hidden mr-[0.22em]">
                  <motion.span
                    className="inline-block text-transparent bg-clip-text"
                    style={{
                      backgroundImage:
                        "linear-gradient(90deg, #4ade80 0%, #86efac 100%)",
                    }}
                    initial={{ y: "110%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.39 + i * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
              {/* Last word white */}
              <span className="inline-block overflow-hidden">
                <motion.span
                  className="inline-block"
                  initial={{ y: "110%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.55, delay: 0.63, ease: [0.22, 1, 0.36, 1] }}
                >
                  Digitally
                </motion.span>
              </span>
            </span>
          </h1>

          {/* Sub-copy */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="text-white/70 max-w-2xl mb-10"
            style={{
              fontSize: "clamp(1rem, 2vw, 1.15rem)",
              lineHeight: 1.88,
              letterSpacing: "0.01em",
              wordSpacing: "0.04em",
            }}
          >
            From custom software and mobile apps to data analytics and developer
            training — we deliver secure, AI-powered solutions that help
            businesses in Uganda, East Africa, and beyond scale with confidence.
          </motion.p>

          {/* Service chip strip */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap justify-center gap-2.5 mb-12"
          >
            {[
              "Custom Software",
              "Web Applications",
              "Mobile Apps",
              "Data & Analytics",
              "IT Consultancy",
              "Dev Training",
            ].map((chip, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold text-white/80 border border-white/15"
                style={{
                  background: "rgba(255,255,255,0.07)",
                  backdropFilter: "blur(6px)",
                  letterSpacing: "0.04em",
                }}
              >
                <span className="w-1 h-1 rounded-full bg-green-400" />
                {chip}
              </span>
            ))}
          </motion.div>

          {/* CTA row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row gap-4 items-center"
          >
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2.5 px-8 py-3.5 rounded-xl font-bold text-sm text-white shadow-lg shadow-green-900/50 hover:shadow-green-700/50 hover:scale-[1.02] transition-all duration-300"
              style={{
                background: "linear-gradient(135deg, #16a34a 0%, #15803d 100%)",
                letterSpacing: "0.03em",
              }}
            >
              Start a Project
              <ArrowRight
                size={15}
                className="group-hover:translate-x-0.5 transition-transform duration-300"
              />
            </Link>
            <Link
              href="#services-detail"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-bold text-sm text-white border border-white/25 bg-transparent hover:border-green-500/50 hover:bg-green-500/8 transition-all duration-300"
              style={{ letterSpacing: "0.03em" }}
            >
              View Services
            </Link>
          </motion.div>
        </div>

        {/* ── 5. Scroll cue ──────────────────────────────────────────────────── */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.6 }}
        >
          <span
            className="text-[10px] text-white/40 uppercase"
            style={{ letterSpacing: "0.2em" }}
          >
            Scroll
          </span>
          <motion.div
            className="w-px h-8 bg-gradient-to-b from-green-500/60 to-transparent"
            animate={{ scaleY: [0, 1, 0], originY: 0 }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          SERVICES DETAIL GRID
      ════════════════════════════════════════════════════════════════════ */}
      <section
        aria-labelledby="services-detail-heading"
        className="relative overflow-hidden py-24 md:py-32"
        style={{ background: "linear-gradient(180deg, #0e1a0e 0%, #0b150b 100%)" }}
      >
        <SectionBg />

        <div className="relative z-10 container mx-auto px-4 sm:px-6">
          <h2 id="services-detail-heading" className="sr-only">Our Services in Detail</h2>

          <div className="space-y-8">
            {services.map((service) => {
              const Icon = serviceIcons[service.id] || Code;
              return (
                <motion.div
                  key={service.id}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.12 }}
                  custom={0}
                >
                  <div className="group relative rounded-3xl overflow-hidden border border-green-900/50 hover:border-green-700/50 transition-all duration-500"
                    style={{
                      background: "linear-gradient(145deg, rgba(14,22,14,0.98) 0%, rgba(8,14,8,1) 100%)",
                      boxShadow: "0 8px 40px rgba(0,0,0,0.45)",
                    }}>
                    {/* Top accent bar */}
                    <div className="h-0.5 w-full"
                      style={{ background: "linear-gradient(to right, transparent, #16a34a, #4ade80, transparent)" }} />

                    {/* Corner glow on hover */}
                    <div className="absolute -top-20 -right-20 w-56 h-56 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                      style={{ background: "radial-gradient(circle, rgba(22,163,74,0.14) 0%, transparent 70%)", filter: "blur(24px)" }} />

                    <div className="flex flex-col lg:flex-row">
                      {/* Left: Info */}
                      <div className="flex-1 p-8 md:p-10">
                        <div className="flex items-center gap-4 mb-6">
                          <div className="w-13 h-13 rounded-xl flex items-center justify-center shrink-0 border border-green-500/22"
                            style={{ background: "rgba(22,163,74,0.14)", width: 52, height: 52 }}>
                            <Icon className="h-6 w-6 text-green-400" strokeWidth={1.8} />
                          </div>
                          <h3
                            className="font-bold text-white group-hover:text-green-100 transition-colors duration-300"
                            style={{ fontSize: "1.35rem", letterSpacing: "-0.02em" }}
                          >
                            {service.title}
                          </h3>
                        </div>

                        <p className="text-gray-400 text-sm leading-[1.85] mb-6" style={{ wordSpacing: "0.03em" }}>
                          {service.description}
                        </p>

                        {/* Testimonial snippet */}
                        <div className="rounded-2xl p-5 mb-7 border border-green-900/40"
                          style={{ background: "rgba(22,163,74,0.05)" }}>
                          <div className="flex items-start gap-3">
                            <Quote size={15} className="text-green-700 shrink-0 mt-0.5" />
                            <div>
                              <p className="text-gray-400 text-xs italic leading-relaxed mb-2">
                                &ldquo;{service.testimonial.quote}&rdquo;
                              </p>
                              <p className="text-white text-xs font-semibold">{service.testimonial.name}</p>
                              <p className="text-gray-500 text-[11px]">
                                {service.testimonial.role}, {service.testimonial.company}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-3">
                          <Link
                            href={`/services/${service.id}`}
                            className="group/btn inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white transition-all duration-300 hover:scale-[1.02]"
                            style={{ background: "linear-gradient(135deg, #16a34a 0%, #15803d 100%)", letterSpacing: "0.02em" }}
                          >
                            Learn More
                            <ArrowRight size={14} className="group-hover/btn:translate-x-0.5 transition-transform duration-300" />
                          </Link>
                          <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white border border-white/20 bg-transparent hover:border-green-500/50 hover:bg-green-500/8 transition-all duration-300"
                            style={{ letterSpacing: "0.02em" }}
                          >
                            Get a Quote
                          </Link>
                        </div>
                      </div>

                      {/* Right: Features & Benefits */}
                      <div className="flex-1 p-8 md:p-10 border-t border-green-900/30 lg:border-t-0 lg:border-l lg:border-green-900/30">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          <div>
                            <h4
                              className="font-bold text-green-500 mb-4 text-[10px] uppercase"
                              style={{ letterSpacing: "0.22em" }}
                            >
                              What You Get
                            </h4>
                            <ul className="space-y-3">
                              {service.features.map((feature, idx) => (
                                <li key={idx} className="flex items-start gap-2.5 text-gray-400 text-sm">
                                  <Check size={14} className="text-green-500 mt-0.5 shrink-0" strokeWidth={2.5} />
                                  {feature}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h4
                              className="font-bold text-green-500 mb-4 text-[10px] uppercase"
                              style={{ letterSpacing: "0.22em" }}
                            >
                              Why It Matters
                            </h4>
                            <ul className="space-y-3">
                              {service.benefits.map((benefit, idx) => (
                                <li key={idx} className="flex items-start gap-2.5 text-gray-400 text-sm">
                                  <Star size={13} className="text-green-400 fill-green-400 mt-0.5 shrink-0" />
                                  {benefit}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          PROCESS TIMELINE
      ════════════════════════════════════════════════════════════════════ */}
      <section
        aria-labelledby="process-heading"
        className="relative overflow-hidden py-24 md:py-32"
        style={{ background: "linear-gradient(180deg, #060d06 0%, #0a140a 100%)" }}
      >
        <SectionBg>
          <div className="absolute top-0 left-0 right-0 h-px"
            style={{ background: "linear-gradient(to right, transparent, rgba(74,222,128,0.18), transparent)" }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full"
            style={{ background: "radial-gradient(ellipse, rgba(22,163,74,0.06) 0%, transparent 70%)", filter: "blur(50px)" }} />
        </SectionBg>

        <div className="relative z-10 container mx-auto px-4 sm:px-6">
          <motion.div className="text-center mb-16" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} custom={0}>
            <Eyebrow label="How We Work" />
            <h2 id="process-heading" className="font-extrabold text-white mb-5"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.4rem)", letterSpacing: "-0.03em", lineHeight: 1.08 }}>
              Our{" "}
              <span className="text-transparent bg-clip-text"
                style={{ backgroundImage: "linear-gradient(90deg, #4ade80, #16a34a)" }}>
                Process
              </span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto" style={{ lineHeight: 1.85, wordSpacing: "0.04em" }}>
              A proven four-step methodology that ensures successful project delivery, every time.
            </p>
          </motion.div>

          <ProcessTimeline />
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          ENGAGEMENT MODELS
      ════════════════════════════════════════════════════════════════════ */}
      <section
        aria-labelledby="engagement-heading"
        className="relative overflow-hidden py-24 md:py-32"
        style={{ background: "linear-gradient(180deg, #0b150b 0%, #0e1a0e 100%)" }}
      >
        <SectionBg>
          <div className="absolute -top-32 -right-32 w-[440px] h-[440px] rounded-full"
            style={{ background: "radial-gradient(circle, rgba(22,163,74,0.08) 0%, transparent 65%)", filter: "blur(60px)" }} />
        </SectionBg>

        <div className="relative z-10 container mx-auto px-4 sm:px-6">
          <motion.div className="text-center mb-16" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} custom={0}>
            <Eyebrow label="Flexible Partnerships" />
            <h2 id="engagement-heading" className="font-extrabold text-white mb-5"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.4rem)", letterSpacing: "-0.03em", lineHeight: 1.08 }}>
              How We{" "}
              <span className="text-transparent bg-clip-text"
                style={{ backgroundImage: "linear-gradient(90deg, #4ade80, #16a34a)" }}>
                Engage
              </span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto" style={{ lineHeight: 1.85, wordSpacing: "0.04em" }}>
              Choose the engagement model that fits your project scope, timeline, and budget.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {engagementModels.map((model, index) => {
              const ModelIcon = model.icon;
              return (
                <motion.div
                  key={model.title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  custom={index}
                >
                  <div className="group relative flex flex-col h-full rounded-2xl overflow-hidden border border-green-900/50 hover:border-green-700/50 hover:shadow-[0_16px_48px_rgba(22,163,74,0.12)] transition-all duration-500"
                    style={{ background: "linear-gradient(145deg, rgba(14,22,14,0.98) 0%, rgba(8,14,8,1) 100%)" }}>
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-500/60 to-transparent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />

                    <div className="flex flex-col flex-1 items-center text-center p-9">
                      <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 border border-green-500/22 group-hover:border-green-500/40 group-hover:scale-110 transition-all duration-500"
                        style={{ background: "rgba(22,163,74,0.12)" }}>
                        <ModelIcon className="h-7 w-7 text-green-400" strokeWidth={1.7} />
                      </div>
                      <h3 className="font-bold text-white mb-3 group-hover:text-green-100 transition-colors duration-300"
                        style={{ fontSize: "1.15rem", letterSpacing: "-0.015em" }}>
                        {model.title}
                      </h3>
                      <p className="text-gray-400 text-sm leading-[1.85] mb-5 flex-1">
                        {model.description}
                      </p>
                      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-green-900/50"
                        style={{ background: "rgba(22,163,74,0.06)" }}>
                        <span className="w-1 h-1 rounded-full bg-green-600" />
                        <p className="text-green-600 text-[11px] font-semibold" style={{ letterSpacing: "0.04em" }}>
                          Best for: {model.bestFor}
                        </p>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-green-900/70 to-transparent" />
                  </div>
                </motion.div>
              );
            })}
          </div>

          <motion.div className="text-center mt-10" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} custom={3}>
            <p className="text-gray-500 text-sm">
              Not sure which model fits?{" "}
              <Link href="/contact" className="text-green-500 font-semibold hover:text-green-400 transition-colors duration-200">
                Let&apos;s talk
              </Link>{" "}
              — we&apos;ll help you find the right fit.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          TECHNOLOGIES
      ════════════════════════════════════════════════════════════════════ */}
      <section
        aria-labelledby="tech-heading"
        className="relative overflow-hidden py-24 md:py-32"
        style={{ background: "linear-gradient(180deg, #060d06 0%, #0b150b 100%)" }}
      >
        <SectionBg>
          <div className="absolute top-0 left-0 right-0 h-px"
            style={{ background: "linear-gradient(to right, transparent, rgba(74,222,128,0.15), transparent)" }} />
        </SectionBg>

        <div className="relative z-10 container mx-auto px-4 sm:px-6">
          <motion.div className="text-center mb-16" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} custom={0}>
            <Eyebrow label="Our Stack" />
            <h2 id="tech-heading" className="font-extrabold text-white mb-5"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.4rem)", letterSpacing: "-0.03em", lineHeight: 1.08 }}>
              Technologies We{" "}
              <span className="text-transparent bg-clip-text"
                style={{ backgroundImage: "linear-gradient(90deg, #4ade80, #16a34a)" }}>
                Use
              </span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto" style={{ lineHeight: 1.85, wordSpacing: "0.04em" }}>
              Modern tools and frameworks to build fast, secure, and scalable solutions.
            </p>
          </motion.div>

          <TechLogos />
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          FAQ
      ════════════════════════════════════════════════════════════════════ */}
      <section
        aria-labelledby="faq-heading"
        className="relative overflow-hidden py-24 md:py-32"
        style={{ background: "linear-gradient(180deg, #0e1a0e 0%, #0b150b 100%)" }}
      >
        <SectionBg>
          <div className="absolute -bottom-32 -left-32 w-[440px] h-[440px] rounded-full"
            style={{ background: "radial-gradient(circle, rgba(22,163,74,0.07) 0%, transparent 65%)", filter: "blur(60px)" }} />
        </SectionBg>

        <div className="relative z-10 container mx-auto px-4 sm:px-6">
          <motion.div className="text-center mb-16" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} custom={0}>
            <Eyebrow label="Got Questions?" />
            <h2 id="faq-heading" className="font-extrabold text-white mb-5"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.4rem)", letterSpacing: "-0.03em", lineHeight: 1.08 }}>
              Frequently Asked{" "}
              <span className="text-transparent bg-clip-text"
                style={{ backgroundImage: "linear-gradient(90deg, #4ade80, #16a34a)" }}>
                Questions
              </span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto" style={{ lineHeight: 1.85 }}>
              Everything you need to know about working with us.
            </p>
          </motion.div>

          <motion.div className="max-w-3xl mx-auto" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} custom={1}>
            <Accordion type="single" collapsible className="space-y-3">
              {generalFaqs.map((faq, idx) => (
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
            <Eyebrow label="Let's Get Started" />
          </motion.div>

          <motion.h2
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} custom={1}
            className="font-extrabold text-white mb-6"
            style={{ fontSize: "clamp(2rem, 5vw, 3.8rem)", letterSpacing: "-0.03em", lineHeight: 1.07 }}
          >
            Have a Project{" "}
            <span className="text-transparent bg-clip-text"
              style={{ backgroundImage: "linear-gradient(90deg, #4ade80, #16a34a)" }}>
              in Mind?
            </span>
          </motion.h2>

          <motion.p
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} custom={2}
            className="text-gray-400 max-w-2xl mx-auto mb-12"
            style={{ fontSize: "1.1rem", lineHeight: 1.88, wordSpacing: "0.04em" }}
          >
            Tell us about your project and let&apos;s explore how our services
            can help you achieve your goals.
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