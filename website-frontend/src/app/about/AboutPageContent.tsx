"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import {
  Target, Eye, Lightbulb, ShieldCheck, Users,
  Award, Handshake, ArrowRight, Quote, Star, MapPin, Zap,
} from "lucide-react";
import { companyInfo } from "@/data/content";
import ImageWithFallback from "@/components/ImageWithFallback";
import { fadeUp } from "@/lib/animations";

// ─── Data ─────────────────────────────────────────────────────────────────────
const valueIcons = [Lightbulb, ShieldCheck, Users, Award, Handshake];

const stats = [
  { number: "25+", label: "Projects Delivered" },
  { number: "20+", label: "Happy Clients" },
  { number: "10+", label: "Team Members" },
  { number: "98%", label: "Client Satisfaction" },
];

const testimonials = [
  {
    name: "Dr. Sarah Namakula",
    role: "Medical Director, HealthBridge Clinic",
    quote:
      "Zooft Technologies built us a hospital management system that completely transformed our operations. Patient records, billing, and appointments — all streamlined into one secure platform.",
    rating: 5,
  },
  {
    name: "James Okello",
    role: "CEO, Kubwa Logistics",
    quote:
      "Their team delivered a custom logistics platform on time and within budget. The attention to security and the AI-powered route optimization has saved us significant operational costs.",
    rating: 5,
  },
  {
    name: "Grace Atuhaire",
    role: "Founder, StyleVault Uganda",
    quote:
      "The e-commerce platform Zooft built for us is beautiful, fast, and our customers love it. Sales increased by 40% within the first three months of launch.",
    rating: 5,
  },
  {
    name: "Peter Mugisha",
    role: "IT Manager, Apex Law Chambers",
    quote:
      "We needed a case management system that was both powerful and easy to use. Zooft delivered exactly that — their consultancy approach helped us define requirements we hadn't even considered.",
    rating: 5,
  },
  {
    name: "Rebecca Nankya",
    role: "Data Analyst, AgriTech Solutions",
    quote:
      "The analytics dashboard Zooft built gives us real-time insights into our farming data. It's intuitive, mobile-friendly, and has become essential to our daily decision-making.",
    rating: 5,
  },
  {
    name: "Daniel Ssemanda",
    role: "Computer Science Student, Makerere University",
    quote:
      "Zooft's software development training program gave me hands-on skills I couldn't get in the classroom. I built my first full-stack project and landed an internship within weeks.",
    rating: 5,
  },
];

// ─── Shared background decoration ─────────────────────────────────────────────
const SectionBg = ({ children }: { children?: React.ReactNode }) => (
  <div className="absolute inset-0 pointer-events-none" aria-hidden>
    <div className="absolute inset-0 opacity-[0.045]" style={{ backgroundImage: "radial-gradient(circle, #4ade80 1px, transparent 1px)", backgroundSize: "34px 34px" }} />
    {children}
  </div>
);

// ─── Animated counter ─────────────────────────────────────────────────────────
const useCounter = (target: number, trigger: boolean) => {
  const [val, setVal] = [0, (_: number) => {}];
  if (typeof window !== "undefined" && trigger) {
    // handled inline via useEffect in StatCard
  }
  return val;
};

const StatCard = ({ number, label, index, visible }: { number: string; label: string; index: number; visible: boolean }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    animate={visible ? { opacity: 1, y: 0 } : {}}
    transition={{ duration: 0.55, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
    className="flex flex-col items-center text-center py-8 px-4 rounded-2xl border border-white/6"
    style={{ background: "rgba(255,255,255,0.03)", backdropFilter: "blur(8px)" }}
  >
    <span className="font-black text-green-400 mb-1.5" style={{ fontSize: "clamp(2.2rem, 5vw, 3rem)", letterSpacing: "-0.05em" }}>
      {number}
    </span>
    <span className="text-[11px] font-semibold text-gray-500 uppercase" style={{ letterSpacing: "0.18em" }}>
      {label}
    </span>
  </motion.div>
);

// ─── Page content ─────────────────────────────────────────────────────────────
export default function AboutPageContent() {
  const statsRef   = useRef<HTMLDivElement>(null);
  const statsVis   = useInView(statsRef, { once: true, amount: 0.3 });
  const valuesRef  = useRef<HTMLDivElement>(null);
  const valuesVis  = useInView(valuesRef, { once: true, amount: 0.1 });

  return (
    <>
      {/* ════════════════════════════════════════════════════════════════════
          1. HERO
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32"
        style={{ background: "linear-gradient(160deg, #060d06 0%, #0b150b 50%, #0e1a0e 100%)" }}
      >
        <SectionBg>
          <div className="absolute -top-40 -left-40 w-[560px] h-[560px] rounded-full" style={{ background: "radial-gradient(circle, rgba(22,163,74,0.10) 0%, transparent 65%)", filter: "blur(72px)" }} />
          <div className="absolute -bottom-32 -right-32 w-[480px] h-[480px] rounded-full" style={{ background: "radial-gradient(circle, rgba(22,163,74,0.07) 0%, transparent 65%)", filter: "blur(60px)" }} />
        </SectionBg>

        <div className="relative z-10 container mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

            {/* Text */}
            <div className="w-full lg:w-1/2">
              <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0}
                className="inline-flex items-center gap-3 mb-7 px-5 py-2 rounded-full border border-green-500/25 bg-green-500/10">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs font-semibold text-green-400 uppercase" style={{ letterSpacing: "0.24em" }}>About Us</span>
              </motion.div>

              <motion.h1 variants={fadeUp} initial="hidden" animate="visible" custom={1}
                className="font-extrabold text-white mb-6"
                style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)", letterSpacing: "-0.03em", lineHeight: 1.07 }}>
                Building the Future of{" "}
                <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #4ade80, #16a34a)" }}>
                  Technology
                </span>{" "}
                in East Africa
              </motion.h1>

              <motion.p variants={fadeUp} initial="hidden" animate="visible" custom={2}
                className="text-gray-400 mb-8"
                style={{ fontSize: "1.1rem", lineHeight: 1.85, wordSpacing: "0.04em" }}>
                {companyInfo.description}
              </motion.p>

              <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={3}
                className="flex items-center gap-4">
                <span className="h-px w-10 bg-green-700" />
                <p className="text-sm font-semibold italic text-green-500" style={{ letterSpacing: "0.06em" }}>
                  The better way to do it.
                </p>
                <span className="h-px w-10 bg-green-700" />
              </motion.div>
            </div>

            {/* Image */}
            <motion.div
              className="w-full lg:w-1/2"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            >
              <div className="relative">
                {/* Offset frame */}
                <div className="absolute inset-0 rounded-3xl translate-x-4 translate-y-4 border border-green-500/20"
                  style={{ background: "linear-gradient(135deg, rgba(22,163,74,0.20) 0%, rgba(22,163,74,0.04) 100%)" }} />

                <div className="relative rounded-3xl overflow-hidden z-10">
                  <ImageWithFallback
                    src="/images/business-meeting.jpg"
                    alt="Zooft Technologies team in a business meeting"
                    width={700}
                    height={470}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="w-full h-full object-cover"
                  />
                  {/* Duotone overlay */}
                  <div className="absolute inset-0" style={{ background: "linear-gradient(160deg, rgba(6,40,6,0.50) 0%, rgba(22,163,74,0.10) 60%, rgba(6,40,6,0.35) 100%)" }} />

                  {/* Location badge */}
                  <div className="absolute bottom-5 left-5 flex items-center gap-2 px-4 py-2.5 rounded-xl z-20"
                    style={{ background: "rgba(6,15,6,0.88)", backdropFilter: "blur(10px)", border: "1px solid rgba(74,222,128,0.20)" }}>
                    <MapPin size={13} className="text-green-400 flex-shrink-0" />
                    <span className="text-xs font-semibold text-white/80" style={{ letterSpacing: "0.06em" }}>Kampala, Uganda</span>
                  </div>
                </div>

                {/* AI-Powered badge */}
                <motion.div
                  className="absolute -bottom-4 -right-4 z-20 px-4 py-2.5 rounded-xl flex items-center gap-2"
                  style={{ background: "linear-gradient(135deg, #16a34a, #15803d)", boxShadow: "0 8px 24px rgba(22,163,74,0.35)" }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7, duration: 0.5 }}
                >
                  <Zap size={13} className="text-white" />
                  <span className="text-xs font-bold text-white" style={{ letterSpacing: "0.08em" }}>AI-Powered</span>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          2. MISSION & VISION
      ════════════════════════════════════════════════════════════════════ */}
      <section
        aria-labelledby="mission-vision-heading"
        className="relative overflow-hidden py-24 md:py-32"
        style={{ background: "linear-gradient(180deg, #0e1a0e 0%, #0b150b 100%)" }}
      >
        <SectionBg />

        <div className="relative z-10 container mx-auto px-4 sm:px-6">
          <motion.div className="text-center mb-16" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} custom={0}>
            <div className="inline-flex items-center gap-3 mb-7 px-5 py-2 rounded-full border border-green-500/25 bg-green-500/10">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs font-semibold text-green-400 uppercase" style={{ letterSpacing: "0.24em" }}>What Drives Us</span>
            </div>
            <h2 id="mission-vision-heading" className="font-extrabold text-white"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.4rem)", letterSpacing: "-0.03em", lineHeight: 1.08 }}>
              Our Mission &{" "}
              <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #4ade80, #16a34a)" }}>Vision</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {[
              { id: "mission", Icon: Target, title: "Our Mission", text: companyInfo.mission, delay: 1 },
              { id: "vision",  Icon: Eye,    title: "Our Vision",  text: companyInfo.vision,  delay: 2 },
            ].map(({ id, Icon, title, text, delay }) => (
              <motion.div key={id} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} custom={delay}>
                <div className="group relative h-full rounded-3xl overflow-hidden border border-green-900/50 hover:border-green-700/50 transition-all duration-500"
                  style={{ background: "linear-gradient(145deg, rgba(14,22,14,0.98) 0%, rgba(8,14,8,1) 100%)", boxShadow: "0 8px 40px rgba(0,0,0,0.45)" }}>
                  {/* Top accent bar */}
                  <div className="h-0.5 w-full" style={{ background: "linear-gradient(to right, transparent, #16a34a, #4ade80, transparent)" }} />
                  {/* Corner glow */}
                  <div className="absolute -top-16 -right-16 w-40 h-40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                    style={{ background: "radial-gradient(circle, rgba(22,163,74,0.18) 0%, transparent 70%)", filter: "blur(20px)" }} />

                  <div className="p-9">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 border border-green-500/20"
                      style={{ background: "rgba(22,163,74,0.12)" }}>
                      <Icon className="h-6 w-6 text-green-400" strokeWidth={1.8} />
                    </div>
                    <h3 className="font-bold text-white mb-4" style={{ fontSize: "1.35rem", letterSpacing: "-0.02em" }}>{title}</h3>
                    <p className="text-gray-400 leading-[1.85]" style={{ wordSpacing: "0.03em" }}>{text}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          3. STATS
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden py-20"
        style={{ background: "linear-gradient(135deg, #060d06 0%, #0a140a 100%)" }}
      >
        <SectionBg>
          <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(to right, transparent, rgba(74,222,128,0.18), transparent)" }} />
          <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: "linear-gradient(to right, transparent, rgba(74,222,128,0.10), transparent)" }} />
        </SectionBg>

        <div ref={statsRef} className="relative z-10 container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((s, i) => (
              <StatCard key={s.label} {...s} index={i} visible={statsVis} />
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          4. CORE VALUES
      ════════════════════════════════════════════════════════════════════ */}
      <section
        aria-labelledby="values-heading"
        className="relative overflow-hidden py-24 md:py-32"
        style={{ background: "linear-gradient(180deg, #0b150b 0%, #0e1a0e 100%)" }}
      >
        <SectionBg>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full"
            style={{ background: "radial-gradient(ellipse, rgba(22,163,74,0.06) 0%, transparent 70%)", filter: "blur(50px)" }} />
        </SectionBg>

        <div className="relative z-10 container mx-auto px-4 sm:px-6">
          <motion.div className="text-center mb-16" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} custom={0}>
            <div className="inline-flex items-center gap-3 mb-7 px-5 py-2 rounded-full border border-green-500/25 bg-green-500/10">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs font-semibold text-green-400 uppercase" style={{ letterSpacing: "0.24em" }}>What We Stand For</span>
            </div>
            <h2 id="values-heading" className="font-extrabold text-white mb-5"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.4rem)", letterSpacing: "-0.03em", lineHeight: 1.08 }}>
              Our Core{" "}
              <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #4ade80, #16a34a)" }}>Values</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto" style={{ lineHeight: 1.85, wordSpacing: "0.04em" }}>
              The principles that guide every decision we make and every line of code we write.
            </p>
          </motion.div>

          <div ref={valuesRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {companyInfo.values.map((value, index) => {
              const Icon = valueIcons[index];
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 48, x: index % 2 === 0 ? -20 : 20 }}
                  animate={valuesVis ? { opacity: 1, y: 0, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="group relative flex flex-col h-full rounded-2xl overflow-hidden border border-green-900/50 hover:border-green-700/50 hover:shadow-[0_16px_48px_rgba(22,163,74,0.12)] transition-all duration-500"
                    style={{ background: "linear-gradient(145deg, rgba(14,22,14,0.98) 0%, rgba(8,14,8,1) 100%)" }}>
                    {/* Top sweep on hover */}
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-500/60 to-transparent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />

                    <div className="relative flex flex-col flex-1 p-8 text-center">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-5 border border-green-500/20 group-hover:border-green-500/35 transition-all duration-500"
                        style={{ background: "rgba(22,163,74,0.12)" }}>
                        <Icon className="h-5 w-5 text-green-400" strokeWidth={1.8} />
                      </div>
                      <h3 className="font-bold text-white mb-3 group-hover:text-green-100 transition-colors duration-300"
                        style={{ fontSize: "1.1rem", letterSpacing: "-0.015em" }}>
                        {value.title}
                      </h3>
                      <p className="text-gray-500 text-sm flex-1" style={{ lineHeight: 1.85 }}>
                        {value.description}
                      </p>
                    </div>
                    <div className="absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-green-900/70 to-transparent" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          5. OUR STORY
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden py-24 md:py-32"
        style={{ background: "linear-gradient(180deg, #0e1a0e 0%, #0b150b 100%)" }}
      >
        <SectionBg>
          <div className="absolute -bottom-32 -left-32 w-[480px] h-[480px] rounded-full"
            style={{ background: "radial-gradient(circle, rgba(22,163,74,0.08) 0%, transparent 65%)", filter: "blur(64px)" }} />
        </SectionBg>

        <div className="relative z-10 container mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

            {/* Image */}
            <motion.div className="w-full lg:w-1/2" initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
              <div className="relative">
                <div className="absolute inset-0 rounded-3xl translate-x-4 translate-y-4 border border-green-500/20"
                  style={{ background: "linear-gradient(135deg, rgba(22,163,74,0.18) 0%, rgba(22,163,74,0.04) 100%)" }} />
                <div className="relative rounded-3xl overflow-hidden z-10">
                  <ImageWithFallback
                    src="/images/programmer-working.jpg"
                    alt="Software developer working on code at Zooft Technologies"
                    width={700}
                    height={470}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(160deg, rgba(6,40,6,0.45) 0%, rgba(22,163,74,0.08) 60%, rgba(6,40,6,0.30) 100%)" }} />
                </div>
              </div>
            </motion.div>

            {/* Text */}
            <div className="w-full lg:w-1/2">
              <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} custom={0}>
                <div className="inline-flex items-center gap-3 mb-7 px-5 py-2 rounded-full border border-green-500/25 bg-green-500/10">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-xs font-semibold text-green-400 uppercase" style={{ letterSpacing: "0.24em" }}>Our Story</span>
                </div>
                <h2 className="font-extrabold text-white mb-6"
                  style={{ fontSize: "clamp(2rem, 4.5vw, 3.4rem)", letterSpacing: "-0.03em", lineHeight: 1.08 }}>
                  From Kampala to the{" "}
                  <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #4ade80, #16a34a)" }}>World</span>
                </h2>
              </motion.div>

              {[
                "Founded in 2025 in Nakawa, Kampala, Zooft Technologies was born from a simple belief: that businesses in Uganda and East Africa deserve the same caliber of technology solutions available anywhere in the world.",
                "What started as a small team of passionate developers has grown into a full-service technology company delivering custom software, mobile applications, data analytics, and IT consultancy to clients across the region.",
                "Beyond building software, we are invested in training the next generation of developers — because we believe that growing Uganda's tech talent is just as important as growing its tech industry.",
              ].map((para, i) => (
                <motion.p key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} custom={i + 1}
                  className="text-gray-400 mb-5" style={{ lineHeight: 1.85, wordSpacing: "0.04em" }}>
                  {para}
                </motion.p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          6. TESTIMONIALS
      ════════════════════════════════════════════════════════════════════ */}
      <section
        aria-labelledby="testimonials-heading"
        className="relative overflow-hidden py-24 md:py-32"
        style={{ background: "linear-gradient(180deg, #060d06 0%, #0b150b 100%)" }}
      >
        <SectionBg>
          <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(to right, transparent, rgba(74,222,128,0.15), transparent)" }} />
        </SectionBg>

        <div className="relative z-10">
          <div className="container mx-auto px-4 sm:px-6 mb-16">
            <motion.div className="text-center" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} custom={0}>
              <div className="inline-flex items-center gap-3 mb-7 px-5 py-2 rounded-full border border-green-500/25 bg-green-500/10">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs font-semibold text-green-400 uppercase" style={{ letterSpacing: "0.24em" }}>What Our Clients Say</span>
              </div>
              <h2 id="testimonials-heading" className="font-extrabold text-white mb-5"
                style={{ fontSize: "clamp(2rem, 4.5vw, 3.4rem)", letterSpacing: "-0.03em", lineHeight: 1.08 }}>
                Client{" "}
                <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #4ade80, #16a34a)" }}>Testimonials</span>
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto" style={{ lineHeight: 1.85 }}>
                Hear from the businesses and individuals we've had the privilege of working with.
              </p>
            </motion.div>
          </div>

          {/* Marquee */}
          <div className="relative">
            <div className="absolute left-0 top-0 bottom-0 w-20 md:w-40 z-10 pointer-events-none" style={{ background: "linear-gradient(to right, #060d06, transparent)" }} />
            <div className="absolute right-0 top-0 bottom-0 w-20 md:w-40 z-10 pointer-events-none" style={{ background: "linear-gradient(to left, #060d06, transparent)" }} />

            <div className="animate-marquee flex gap-5 w-max">
              {[...testimonials, ...testimonials].map((t, i) => (
                <div key={`${t.name}-${i}`}
                  className="w-[320px] md:w-[380px] flex-shrink-0 rounded-2xl overflow-hidden border border-green-900/50 hover:border-green-700/50 transition-all duration-400"
                  style={{ background: "linear-gradient(145deg, rgba(14,22,14,0.98) 0%, rgba(8,14,8,1) 100%)" }}>
                  {/* Card top accent */}
                  <div className="h-px w-full" style={{ background: "linear-gradient(to right, transparent, rgba(74,222,128,0.35), transparent)" }} />

                  <div className="p-7">
                    <Quote size={22} className="text-green-800 mb-4" />
                    <p className="text-gray-400 text-sm leading-[1.85] mb-6">&ldquo;{t.quote}&rdquo;</p>

                    <div className="flex items-center gap-1 mb-4">
                      {Array.from({ length: 5 }).map((_, s) => (
                        <Star key={s} size={12} className={s < t.rating ? "text-green-400 fill-green-400" : "text-gray-700"} />
                      ))}
                    </div>

                    <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                      <div className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold text-green-400 border border-green-800/60"
                        style={{ background: "rgba(22,163,74,0.12)" }}>
                        {t.name[0]}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white" style={{ letterSpacing: "-0.01em" }}>{t.name}</p>
                        <p className="text-[11px] text-gray-500">{t.role}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          7. CTA
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden py-28 md:py-36"
        style={{ background: "linear-gradient(160deg, #060d06 0%, #0a140a 50%, #071007 100%)" }}
      >
        <SectionBg>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full"
            style={{ background: "radial-gradient(ellipse, rgba(22,163,74,0.11) 0%, transparent 60%)", filter: "blur(80px)" }} />
          <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(to right, transparent, rgba(74,222,128,0.20), transparent)" }} />
        </SectionBg>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 text-center">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} custom={0}
            className="inline-flex items-center gap-3 mb-7 px-5 py-2 rounded-full border border-green-500/25 bg-green-500/10">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs font-semibold text-green-400 uppercase" style={{ letterSpacing: "0.24em" }}>Let's Work Together</span>
          </motion.div>

          <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} custom={1}
            className="font-extrabold text-white mb-6"
            style={{ fontSize: "clamp(2rem, 5vw, 3.8rem)", letterSpacing: "-0.03em", lineHeight: 1.07 }}>
            Ready to Build{" "}
            <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #4ade80, #16a34a)" }}>
              Something Great?
            </span>
          </motion.h2>

          <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} custom={2}
            className="text-gray-400 max-w-2xl mx-auto mb-12"
            style={{ fontSize: "1.1rem", lineHeight: 1.85, wordSpacing: "0.04em" }}>
            Partner with Zooft Technologies and let's transform your ideas into secure,
            scalable digital products that drive real results.
          </motion.p>

          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} custom={3}
            className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-3 px-9 py-4 rounded-xl font-bold text-sm text-white shadow-lg shadow-green-900/50 hover:shadow-green-700/50 hover:scale-[1.02] transition-all duration-300"
              style={{ background: "linear-gradient(135deg, #16a34a 0%, #15803d 100%)", letterSpacing: "0.03em" }}
            >
              Start Your Project
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
            <Link
              href="/services"
              className="group inline-flex items-center justify-center gap-3 px-9 py-4 rounded-xl font-bold text-sm text-white border border-white/20 bg-transparent hover:border-green-500/50 hover:bg-green-500/8 transition-all duration-300"
              style={{ letterSpacing: "0.03em" }}
            >
              Explore Our Services
            </Link>
          </motion.div>

          {/* Tagline */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} custom={4}
            className="mt-14 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-green-800" />
            <p className="text-sm font-semibold italic text-green-700" style={{ letterSpacing: "0.07em" }}>The better way to do it.</p>
            <span className="h-px w-12 bg-green-800" />
          </motion.div>
        </div>
      </section>
    </>
  );
}