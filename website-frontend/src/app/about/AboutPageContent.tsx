"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  Target, Eye, Lightbulb, ShieldCheck, Users,
  Award, Handshake, ArrowRight, ArrowUpRight, Quote, Star,
  MapPin, Zap, CheckCircle2, TrendingUp,
} from "lucide-react";
import { companyInfo } from "@/data/content";
import ImageWithFallback from "@/components/ImageWithFallback";
import { fadeUp } from "@/lib/animations";

// ─── Data ─────────────────────────────────────────────────────────────────────
const valueIcons = [Lightbulb, ShieldCheck, Users, Award, Handshake];

const stats = [
  { number: 25, suffix: "+", label: "Projects Delivered",  icon: TrendingUp   },
  { number: 20, suffix: "+", label: "Happy Clients",        icon: Users        },
  { number: 10, suffix: "+", label: "Team Members",         icon: CheckCircle2 },
  { number: 100, suffix: "%", label: "Client Satisfaction",  icon: Star         },
];

const testimonials = [
  { name: "Dr. Sarah Namakula", role: "Medical Director, HealthBridge Clinic", quote: "Zooft Technologies built us a hospital management system that completely transformed our operations. Patient records, billing, and appointments — all streamlined into one secure platform.", rating: 5 },
  { name: "James Okello",       role: "CEO, Kubwa Logistics",                   quote: "Their team delivered a custom logistics platform on time and within budget. The attention to security and the AI-powered route optimization has saved us significant operational costs.",      rating: 5 },
  { name: "Grace Atuhaire",     role: "Founder, StyleVault Uganda",             quote: "The e-commerce platform Zooft built for us is beautiful, fast, and our customers love it. Sales increased by 40% within the first three months of launch.",                               rating: 5 },
  { name: "Peter Mugisha",      role: "IT Manager, Apex Law Chambers",          quote: "We needed a case management system that was both powerful and easy to use. Zooft delivered exactly that — their consultancy approach helped us define requirements we hadn't even considered.", rating: 5 },
  { name: "Rebecca Nankya",     role: "Data Analyst, AgriTech Solutions",       quote: "The analytics dashboard Zooft built gives us real-time insights into our farming data. It's intuitive, mobile-friendly, and has become essential to our daily decision-making.",           rating: 5 },
  { name: "Daniel Ssemanda",    role: "Computer Science Student, Makerere University", quote: "Zooft's software development training program gave me hands-on skills I couldn't get in the classroom. I built my first full-stack project and landed an internship within weeks.",    rating: 5 },
];

// ─── Reusables ────────────────────────────────────────────────────────────────

// Dot-grid + orb background shared by all sections
const SectionBg = ({ children }: { children?: React.ReactNode }) => (
  <div className="absolute inset-0 pointer-events-none" aria-hidden>
    <div className="absolute inset-0 opacity-[0.042]"
      style={{ backgroundImage: "radial-gradient(circle, #4ade80 1px, transparent 1px)", backgroundSize: "34px 34px" }} />
    {children}
  </div>
);

// Eyebrow pill — reused in every section header
const Eyebrow = ({ label }: { label: string }) => (
  <motion.div
    variants={fadeUp} initial="hidden" whileInView="visible"
    viewport={{ once: true, amount: 0.5 }} custom={0}
    className="inline-flex items-center gap-3 mb-7 px-5 py-2 rounded-full border border-green-500/25 bg-green-500/10"
  >
    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
    <span className="text-xs font-semibold text-green-400 uppercase" style={{ letterSpacing: "0.24em" }}>{label}</span>
  </motion.div>
);

// Word-by-word headline reveal
const RevealHeadline = ({ children, className = "", delay = 0 }: {
  children: string; className?: string; delay?: number;
}) => {
  const ref  = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const words = children.split(" ");

  return (
    <span ref={ref} className={className} aria-label={children}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.25em]">
          <motion.span
            className="inline-block"
            initial={{ y: "110%", opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.55, delay: delay + i * 0.07, ease: "easeOut" as const }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
};

// Animated counter
const AnimCounter = ({ target, suffix, trigger }: { target: number; suffix: string; trigger: boolean }) => {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    let start = 0;
    const dur = 1600;
    const step = 16;
    const inc = target / (dur / step);
    const timer = setInterval(() => {
      start += inc;
      if (start >= target) { setVal(target); clearInterval(timer); }
      else setVal(Math.floor(start));
    }, step);
    return () => clearInterval(timer);
  }, [trigger, target]);
  return <>{val}{suffix}</>;
};

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function AboutPageContent() {
  const statsRef  = useRef<HTMLDivElement>(null);
  const statsVis  = useInView(statsRef, { once: true, amount: 0.3 });

  const storyRef  = useRef<HTMLDivElement>(null);
  const { scrollYProgress: storyScroll } = useScroll({ target: storyRef, offset: ["start end", "end start"] });
  const imgY = useTransform(storyScroll, [0, 1], [-40, 40]); // parallax on story image

  return (
    <>
      {/* ════════════════════════════════════════════════════════════════════
          1. HERO — cinematic full-viewport
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden min-h-screen flex items-center pt-20"
        style={{ background: "linear-gradient(160deg, #060d06 0%, #0b150b 50%, #0e1a0e 100%)" }}
      >
        <SectionBg>
          <div className="absolute -top-48 -left-48 w-[600px] h-[600px] rounded-full"
            style={{ background: "radial-gradient(circle, rgba(22,163,74,0.11) 0%, transparent 65%)", filter: "blur(80px)" }} />
          <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full"
            style={{ background: "radial-gradient(circle, rgba(22,163,74,0.07) 0%, transparent 65%)", filter: "blur(64px)" }} />
          {/* Horizontal scan line */}
          <motion.div
            className="absolute left-0 right-0 h-px"
            style={{ background: "linear-gradient(to right, transparent, rgba(74,222,128,0.20), transparent)", top: "38%" }}
            animate={{ opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
        </SectionBg>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 py-20 md:py-28">
          <div className="flex flex-col lg:flex-row items-center gap-14 lg:gap-20">

            {/* ── Text side ── */}
            <div className="w-full lg:w-1/2">
              <Eyebrow label="About Us" />

              {/* Big headline with word-reveal */}
              <h1
                className="font-extrabold text-white mb-8"
                style={{ fontSize: "clamp(2.4rem, 5.5vw, 4.2rem)", letterSpacing: "-0.03em", lineHeight: 1.06 }}
              >
                <RevealHeadline delay={0.1}>Build the Future of</RevealHeadline>
                <br />
                <span className="text-transparent bg-clip-text inline-block" style={{ backgroundImage: "linear-gradient(90deg, #4ade80 0%, #16a34a 100%)" }}>
                  <RevealHeadline delay={0.35}>Technology in East Africa</RevealHeadline>
                </span>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.7, ease: "easeOut" as const }}
                className="text-gray-400 mb-10"
                style={{ fontSize: "1.1rem", lineHeight: 1.88, wordSpacing: "0.03em" }}
              >
                {companyInfo.description}
              </motion.p>

              {/* Quick facts strip */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.9, ease: "easeOut" as const }}
                className="flex flex-wrap gap-3 mb-10"
              >
                {["Founded 2025", "Kampala, Uganda", "AI-Powered Stack", "Security-First"].map((tag, i) => (
                  <span key={i}
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold text-green-400 border border-green-800/50"
                    style={{ background: "rgba(22,163,74,0.07)", letterSpacing: "0.05em" }}>
                    <span className="w-1 h-1 rounded-full bg-green-500" />
                    {tag}
                  </span>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 1.05, ease: "easeOut" as const }}
                className="flex items-center gap-4"
              >
                <span className="h-px w-10 bg-green-700" />
                <p className="text-sm font-semibold italic text-green-500" style={{ letterSpacing: "0.06em" }}>
                  The better way to do it.
                </p>
                <span className="h-px w-10 bg-green-700" />
              </motion.div>
            </div>

            {/* ── Image side ── */}
            <motion.div
              className="w-full lg:w-1/2"
              initial={{ opacity: 0, x: 60, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.9, ease: "easeOut" as const, delay: 0.25 }}
            >
              <div className="relative">
                {/* Offset decorative frame */}
                <motion.div
                  className="absolute inset-0 rounded-3xl border border-green-500/20"
                  style={{ background: "linear-gradient(135deg, rgba(22,163,74,0.18) 0%, rgba(22,163,74,0.03) 100%)" }}
                  animate={{ translateX: [16, 18, 16], translateY: [16, 14, 16] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                />

                <div className="relative rounded-3xl overflow-hidden z-10">
                  <ImageWithFallback
                    src="/images/business-meeting.jpg"
                    alt="Zooft Technologies team in a business meeting"
                    width={700} height={470}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="w-full h-full object-cover"
                  />
                  {/* Dark green duotone */}
                  <div className="absolute inset-0" style={{ background: "linear-gradient(160deg, rgba(4,28,4,0.52) 0%, rgba(22,163,74,0.10) 55%, rgba(4,28,4,0.38) 100%)" }} />

                  {/* Location badge */}
                  <motion.div
                    className="absolute bottom-5 left-5 flex items-center gap-2 px-4 py-2.5 rounded-xl z-20"
                    style={{ background: "rgba(6,15,6,0.90)", backdropFilter: "blur(12px)", border: "1px solid rgba(74,222,128,0.22)" }}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.1, duration: 0.5 }}
                  >
                    <MapPin size={13} className="text-green-400 flex-shrink-0" />
                    <span className="text-xs font-semibold text-white/80" style={{ letterSpacing: "0.06em" }}>Kampala, Uganda</span>
                  </motion.div>
                </div>

                {/* AI-Powered badge — floating */}
                <motion.div
                  className="absolute -bottom-5 -right-5 z-20 px-4 py-2.5 rounded-xl flex items-center gap-2"
                  style={{ background: "linear-gradient(135deg, #16a34a, #15803d)", boxShadow: "0 8px 28px rgba(22,163,74,0.4)" }}
                  initial={{ opacity: 0, scale: 0.7, rotate: -8 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ delay: 1.2, duration: 0.5, ease: "easeOut" as const }}
                >
                  <Zap size={13} className="text-white" />
                  <span className="text-xs font-bold text-white" style={{ letterSpacing: "0.08em" }}>AI-Powered</span>
                </motion.div>

                {/* Satisfaction badge — top-left floating */}
                <motion.div
                  className="absolute -top-5 -left-5 z-20 px-5 py-4 rounded-2xl flex flex-col items-center"
                  style={{ background: "rgba(10,20,10,0.92)", backdropFilter: "blur(12px)", border: "1px solid rgba(74,222,128,0.22)", boxShadow: "0 8px 32px rgba(0,0,0,0.5)" }}
                  initial={{ opacity: 0, scale: 0.7, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ delay: 1.3, duration: 0.5, ease: "easeOut" as const }}
                >
                  <span className="text-3xl font-black text-green-400 leading-none" style={{ letterSpacing: "-0.04em" }}>100%</span>
                  <span className="text-[10px] font-semibold text-gray-400 uppercase mt-1" style={{ letterSpacing: "0.12em" }}>Satisfaction</span>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll cue */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.6 }}
        >
          <span className="text-[10px] text-gray-600 uppercase" style={{ letterSpacing: "0.2em" }}>Scroll</span>
          <motion.div
            className="w-px h-8 bg-gradient-to-b from-green-700 to-transparent"
            animate={{ scaleY: [0, 1, 0], originY: 0 }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          2. MISSION & VISION — large, asymmetric cards
      ════════════════════════════════════════════════════════════════════ */}
      <section
        aria-labelledby="mission-vision-heading"
        className="relative overflow-hidden py-24 md:py-32"
        style={{ background: "linear-gradient(180deg, #0e1a0e 0%, #0b150b 100%)" }}
      >
        <SectionBg />

        <div className="relative z-10 container mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <Eyebrow label="What Drives Us" />
            <h2 id="mission-vision-heading"
              className="font-extrabold text-white"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.4rem)", letterSpacing: "-0.03em", lineHeight: 1.08 }}>
              Our Mission &{" "}
              <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #4ade80, #16a34a)" }}>Vision</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {[
              { id: "mission", Icon: Target, title: "Our Mission", text: companyInfo.mission, side: -60 },
              { id: "vision",  Icon: Eye,    title: "Our Vision",  text: companyInfo.vision,  side:  60 },
            ].map(({ id, Icon, title, text, side }, idx) => {
              const ref = useRef(null);
              const vis = useInView(ref, { once: true, amount: 0.3 });
              return (
                <motion.div key={id} ref={ref}
                  initial={{ opacity: 0, x: side, y: 30 }}
                  animate={vis ? { opacity: 1, x: 0, y: 0 } : {}}
                  transition={{ duration: 0.75, delay: idx * 0.1, ease: "easeOut" as const }}
                >
                  <div className="group relative h-full rounded-3xl overflow-hidden border border-green-900/50 hover:border-green-600/50 transition-all duration-500"
                    style={{ background: "linear-gradient(145deg, rgba(14,22,14,0.98) 0%, rgba(8,14,8,1) 100%)", boxShadow: "0 12px 48px rgba(0,0,0,0.5)" }}>
                    <div className="h-0.5 w-full" style={{ background: "linear-gradient(to right, transparent, #16a34a, #4ade80, transparent)" }} />
                    <div className="absolute -top-20 -right-20 w-48 h-48 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                      style={{ background: "radial-gradient(circle, rgba(22,163,74,0.18) 0%, transparent 70%)", filter: "blur(24px)" }} />

                    <div className="p-9 md:p-11">
                      {/* Large number behind icon */}
                      <div className="flex items-start justify-between mb-6">
                        <div className="w-13 h-13 rounded-2xl flex items-center justify-center border border-green-500/22 flex-shrink-0"
                          style={{ background: "rgba(22,163,74,0.12)", width: 52, height: 52 }}>
                          <Icon className="h-6 w-6 text-green-400" strokeWidth={1.8} />
                        </div>
                        <span className="text-6xl font-black text-green-900/40 select-none leading-none" style={{ letterSpacing: "-0.05em" }}>
                          {idx === 0 ? "01" : "02"}
                        </span>
                      </div>
                      <h3 className="font-bold text-white mb-4 group-hover:text-green-100 transition-colors duration-300"
                        style={{ fontSize: "1.45rem", letterSpacing: "-0.02em" }}>{title}</h3>
                      <p className="text-gray-400 leading-[1.9]" style={{ wordSpacing: "0.03em" }}>{text}</p>

                      {/* Bottom read-more affordance */}
                      <div className="mt-7 flex items-center gap-2 text-green-700 text-xs font-semibold uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                        style={{ letterSpacing: "0.1em" }}>
                        <span className="h-px w-6 bg-green-700" />
                        Learn more about us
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
          3. STATS — animated counters with icons
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden py-20"
        style={{ background: "linear-gradient(135deg, #060d06 0%, #0a140a 100%)" }}
      >
        <SectionBg>
          <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(to right, transparent, rgba(74,222,128,0.20), transparent)" }} />
          <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: "linear-gradient(to right, transparent, rgba(74,222,128,0.12), transparent)" }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full"
            style={{ background: "radial-gradient(ellipse, rgba(22,163,74,0.07) 0%, transparent 70%)", filter: "blur(40px)" }} />
        </SectionBg>

        <div ref={statsRef} className="relative z-10 container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
            {stats.map(({ number, suffix, label, icon: Icon }, i) => (
              <motion.div key={label}
                initial={{ opacity: 0, y: 32, scale: 0.94 }}
                animate={statsVis ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" as const }}
                className="group flex flex-col items-center text-center py-8 px-4 rounded-2xl border border-white/6 hover:border-green-800/50 transition-all duration-400"
                style={{ background: "rgba(255,255,255,0.025)", backdropFilter: "blur(8px)" }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 border border-green-900/50 group-hover:border-green-700/50 transition-all duration-300"
                  style={{ background: "rgba(22,163,74,0.10)" }}>
                  <Icon size={16} className="text-green-500" strokeWidth={1.8} />
                </div>
                <span className="font-black text-green-400 mb-1.5" style={{ fontSize: "clamp(2rem, 4.5vw, 2.8rem)", letterSpacing: "-0.05em" }}>
                  <AnimCounter target={number} suffix={suffix} trigger={statsVis} />
                </span>
                <span className="text-[11px] font-semibold text-gray-500 uppercase" style={{ letterSpacing: "0.18em" }}>
                  {label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          4. CORE VALUES — staggered reveal with left/right alternating
      ════════════════════════════════════════════════════════════════════ */}
      <section
        aria-labelledby="values-heading"
        className="relative overflow-hidden py-24 md:py-32"
        style={{ background: "linear-gradient(180deg, #0b150b 0%, #0e1a0e 100%)" }}
      >
        <SectionBg>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full"
            style={{ background: "radial-gradient(ellipse, rgba(22,163,74,0.055) 0%, transparent 70%)", filter: "blur(50px)" }} />
        </SectionBg>

        <div className="relative z-10 container mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <Eyebrow label="What We Stand For" />
            <h2 id="values-heading" className="font-extrabold text-white mb-5"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.4rem)", letterSpacing: "-0.03em", lineHeight: 1.08 }}>
              Our Core{" "}
              <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #4ade80, #16a34a)" }}>Values</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto" style={{ lineHeight: 1.85, wordSpacing: "0.04em" }}>
              The principles that guide every decision we make and every line of code we write.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {companyInfo.values.map((value, index) => {
              const Icon = valueIcons[index];
              const ref  = useRef(null);
              const vis  = useInView(ref, { once: true, amount: 0.25 });
              // Alternate: even from left, odd from right, middle from below
              const xOffset = index === 2 || index === 5 ? 0 : index % 2 === 0 ? -40 : 40;

              return (
                <motion.div key={value.title} ref={ref}
                  initial={{ opacity: 0, y: 48, x: xOffset }}
                  animate={vis ? { opacity: 1, y: 0, x: 0 } : {}}
                  transition={{ duration: 0.65, delay: (index % 3) * 0.1, ease: "easeOut" as const }}
                >
                  <div className="group relative flex flex-col h-full rounded-2xl overflow-hidden border border-green-900/50 hover:border-green-600/50 hover:shadow-[0_20px_60px_rgba(22,163,74,0.14)] transition-all duration-500"
                    style={{ background: "linear-gradient(145deg, rgba(14,22,14,0.98) 0%, rgba(8,14,8,1) 100%)" }}>

                    {/* Top sweep */}
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-500/60 to-transparent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />

                    {/* Number watermark */}
                    <span className="absolute top-4 right-5 text-5xl font-black text-green-950/50 select-none leading-none" style={{ letterSpacing: "-0.05em" }}>
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="relative flex flex-col flex-1 p-8 text-center">
                      <motion.div
                        className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-5 border border-green-500/20 group-hover:border-green-500/40 group-hover:scale-110 transition-all duration-500"
                        style={{ background: "rgba(22,163,74,0.12)" }}
                      >
                        <Icon className="h-5 w-5 text-green-400" strokeWidth={1.8} />
                      </motion.div>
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
          5. OUR STORY — parallax image + staggered text
      ════════════════════════════════════════════════════════════════════ */}
      <section
        ref={storyRef}
        className="relative overflow-hidden py-24 md:py-32"
        style={{
          background: "linear-gradient(180deg, #0e1a0e 0%, #0b150b 100%)",
          position: "relative"
        }}
      >
        <SectionBg>
          <div className="absolute -bottom-32 -left-32 w-[480px] h-[480px] rounded-full"
            style={{ background: "radial-gradient(circle, rgba(22,163,74,0.08) 0%, transparent 65%)", filter: "blur(64px)" }} />
        </SectionBg>

        <div className="relative z-10 container mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

            {/* Image with parallax */}
            <div className="w-full lg:w-1/2 overflow-hidden">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, ease: "easeOut" as const }}
              >
                <div className="relative">
                  <div className="absolute inset-0 rounded-3xl translate-x-4 translate-y-4 border border-green-500/20"
                    style={{ background: "linear-gradient(135deg, rgba(22,163,74,0.16) 0%, rgba(22,163,74,0.03) 100%)" }} />
                  <div className="relative rounded-3xl overflow-hidden z-10">
                    <motion.div style={{ y: imgY }}>
                      <ImageWithFallback
                        src="/images/programmer-working.jpg"
                        alt="Developer working at Zooft Technologies"
                        width={700} height={500}
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="w-full object-cover"
                        style={{ height: 460 }}
                      />
                    </motion.div>
                    <div className="absolute inset-0" style={{ background: "linear-gradient(160deg, rgba(4,24,4,0.45) 0%, rgba(22,163,74,0.08) 55%, rgba(4,24,4,0.30) 100%)" }} />

                    {/* Year badge */}
                    <motion.div
                      className="absolute top-5 right-5 px-4 py-2.5 rounded-xl z-20"
                      style={{ background: "rgba(6,15,6,0.90)", backdropFilter: "blur(12px)", border: "1px solid rgba(74,222,128,0.20)" }}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4, duration: 0.5 }}
                    >
                      <span className="text-xs font-bold text-green-400" style={{ letterSpacing: "0.08em" }}>Est. 2025</span>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Text */}
            <div className="w-full lg:w-1/2">
              <Eyebrow label="Our Story" />
              <h2 className="font-extrabold text-white mb-8"
                style={{ fontSize: "clamp(2rem, 4.5vw, 3.4rem)", letterSpacing: "-0.03em", lineHeight: 1.08 }}>
                <RevealHeadline delay={0.05}>From Kampala to the</RevealHeadline>
                <br />
                <span className="text-transparent bg-clip-text inline-block" style={{ backgroundImage: "linear-gradient(90deg, #4ade80, #16a34a)" }}>
                  <RevealHeadline delay={0.28}>World</RevealHeadline>
                </span>
              </h2>

              {[
                "Founded in 2025 in Nakawa, Kampala, Zooft Technologies was born from a simple belief: that businesses in Uganda and East Africa deserve the same caliber of technology solutions available anywhere in the world.",
                "What started as a small team of passionate developers has grown into a full-service technology company delivering custom software, mobile applications, data analytics, and IT consultancy to clients across the region.",
                "Beyond building software, we are invested in training the next generation of developers — because we believe that growing Uganda's tech talent is just as important as growing its tech industry.",
              ].map((para, i) => (
                <motion.p key={i}
                  variants={fadeUp} initial="hidden" whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }} custom={i + 1}
                  className="text-gray-400 mb-5"
                  style={{ lineHeight: 1.88, wordSpacing: "0.04em" }}>
                  {para}
                </motion.p>
              ))}

              {/* Timeline dots */}
              <motion.div
                variants={fadeUp} initial="hidden" whileInView="visible"
                viewport={{ once: true, amount: 0.4 }} custom={4}
                className="mt-8 flex flex-col gap-3"
              >
                {[
                  { year: "2025", event: "Founded in Nakawa, Kampala" },
                  { year: "2025", event: "First 10 projects delivered" },
                  { year: "2025", event: "Launched developer training program" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <span className="text-xs font-bold text-green-600 w-10 flex-shrink-0" style={{ letterSpacing: "0.04em" }}>{item.year}</span>
                    <span className="w-2 h-2 rounded-full bg-green-700 flex-shrink-0" />
                    <span className="text-sm text-gray-500">{item.event}</span>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          6. TESTIMONIALS — marquee with improved cards
      ════════════════════════════════════════════════════════════════════ */}
      <section
        aria-labelledby="testimonials-heading"
        className="relative overflow-hidden py-24 md:py-32"
        style={{ background: "linear-gradient(180deg, #060d06 0%, #0b150b 100%)" }}
      >
        <SectionBg>
          <div className="absolute top-0 left-0 right-0 h-px"
            style={{ background: "linear-gradient(to right, transparent, rgba(74,222,128,0.18), transparent)" }} />
        </SectionBg>

        <div className="relative z-10">
          <div className="container mx-auto px-4 sm:px-6 mb-16 text-center">
            <Eyebrow label="What Our Clients Say" />
            <h2 id="testimonials-heading" className="font-extrabold text-white mb-5"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.4rem)", letterSpacing: "-0.03em", lineHeight: 1.08 }}>
              Client{" "}
              <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #4ade80, #16a34a)" }}>
                Testimonials
              </span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto" style={{ lineHeight: 1.85 }}>
              Hear from the businesses and individuals we've had the privilege of working with.
            </p>
          </div>

          {/* Marquee */}
          <div className="relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-24 md:w-48 z-10 pointer-events-none"
              style={{ background: "linear-gradient(to right, #060d06, transparent)" }} />
            <div className="absolute right-0 top-0 bottom-0 w-24 md:w-48 z-10 pointer-events-none"
              style={{ background: "linear-gradient(to left, #060d06, transparent)" }} />

            <div className="animate-marquee flex gap-5 w-max">
              {[...testimonials, ...testimonials].map((t, i) => (
                <div key={`${t.name}-${i}`}
                  className="group w-[320px] md:w-[380px] flex-shrink-0 rounded-2xl overflow-hidden border border-green-900/50 hover:border-green-700/50 hover:shadow-[0_16px_40px_rgba(22,163,74,0.12)] transition-all duration-500"
                  style={{ background: "linear-gradient(145deg, rgba(14,22,14,0.98) 0%, rgba(8,14,8,1) 100%)" }}>
                  <div className="h-px w-full" style={{ background: "linear-gradient(to right, transparent, rgba(74,222,128,0.30), transparent)" }} />

                  <div className="p-7">
                    <Quote size={20} className="text-green-800/70 mb-4" />
                    <p className="text-gray-400 text-sm leading-[1.88] mb-6">&ldquo;{t.quote}&rdquo;</p>

                    {/* Stars */}
                    <div className="flex items-center gap-1 mb-5">
                      {Array.from({ length: 5 }).map((_, s) => (
                        <Star key={s} size={11}
                          className={s < t.rating ? "text-green-400 fill-green-400" : "text-gray-700"} />
                      ))}
                    </div>

                    <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                      <div className="w-9 h-9 rounded-full flex-shrink-0 flex items-center justify-center text-sm font-bold text-green-400 border border-green-800/60"
                        style={{ background: "rgba(22,163,74,0.14)" }}>
                        {t.name[0]}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white" style={{ letterSpacing: "-0.01em" }}>{t.name}</p>
                        <p className="text-[11px] text-gray-500 mt-0.5">{t.role}</p>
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
          7. CTA — dramatic close
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden py-28 md:py-36"
        style={{ background: "linear-gradient(160deg, #060d06 0%, #0a140a 50%, #071007 100%)" }}
      >
        <SectionBg>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full"
            style={{ background: "radial-gradient(ellipse, rgba(22,163,74,0.12) 0%, transparent 60%)", filter: "blur(80px)" }} />
          <div className="absolute top-0 left-0 right-0 h-px"
            style={{ background: "linear-gradient(to right, transparent, rgba(74,222,128,0.22), transparent)" }} />
          {/* Pulsing rings */}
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
          <Eyebrow label="Let's Work Together" />

          <motion.h2
            variants={fadeUp} initial="hidden" whileInView="visible"
            viewport={{ once: true, amount: 0.3 }} custom={1}
            className="font-extrabold text-white mb-6"
            style={{ fontSize: "clamp(2rem, 5vw, 3.8rem)", letterSpacing: "-0.03em", lineHeight: 1.07 }}
          >
            Ready to Build{" "}
            <span className="text-transparent bg-clip-text"
              style={{ backgroundImage: "linear-gradient(90deg, #4ade80, #16a34a)" }}>
              Something Great?
            </span>
          </motion.h2>

          <motion.p
            variants={fadeUp} initial="hidden" whileInView="visible"
            viewport={{ once: true, amount: 0.3 }} custom={2}
            className="text-gray-400 max-w-2xl mx-auto mb-12"
            style={{ fontSize: "1.1rem", lineHeight: 1.88, wordSpacing: "0.04em" }}
          >
            Partner with Zooft Technologies and let's transform your ideas into secure,
            scalable digital products that drive real results.
          </motion.p>

          <motion.div
            variants={fadeUp} initial="hidden" whileInView="visible"
            viewport={{ once: true, amount: 0.3 }} custom={3}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-14"
          >
            <Link href="/contact"
              className="group inline-flex items-center justify-center gap-3 px-9 py-4 rounded-xl font-bold text-sm text-white shadow-lg shadow-green-900/50 hover:shadow-green-700/50 hover:scale-[1.02] transition-all duration-300"
              style={{ background: "linear-gradient(135deg, #16a34a 0%, #15803d 100%)", letterSpacing: "0.03em" }}
            >
              Start Your Project
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
            <Link href="/services"
              className="group inline-flex items-center justify-center gap-3 px-9 py-4 rounded-xl font-bold text-sm text-white border border-white/20 bg-transparent hover:border-green-500/50 hover:bg-green-500/8 transition-all duration-300"
              style={{ letterSpacing: "0.03em" }}
            >
              Explore Our Services
              <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
            </Link>
          </motion.div>

          <motion.div
            variants={fadeUp} initial="hidden" whileInView="visible"
            viewport={{ once: true, amount: 0.5 }} custom={4}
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