"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Check, MapPin, Zap, ShieldCheck, Users } from "lucide-react";
import ImageWithFallback from "@/components/ImageWithFallback";
import { fadeUp } from "@/lib/animations";

// ─── Data ─────────────────────────────────────────────────────────────────────
const benefits = [
  { icon: ShieldCheck, text: "Security-first development approach" },
  { icon: Zap,         text: "AI-powered, modern tech stack" },
  { icon: Users,       text: "Expert team of certified developers" },
  { icon: Check,       text: "Agile delivery with clear timelines" },
  { icon: Check,       text: "25+ projects successfully delivered" },
  { icon: Check,       text: "Ongoing support and maintenance" },
];

const stats = [
  { value: 25,   suffix: "+", label: "Projects Delivered" },
  { value: 98,   suffix: "%", label: "Client Satisfaction" },
  { value: 6,    suffix: "+", label: "Service Areas" },
  { value: 3,    suffix: "+", label: "Years in Business" },
];

// ─── Animated counter ─────────────────────────────────────────────────────────
const Counter = ({
  value,
  suffix,
  trigger,
}: {
  value: number;
  suffix: string;
  trigger: boolean;
}) => {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!trigger) return;
    let start = 0;
    const duration = 1400;
    const step = 16;
    const increment = value / (duration / step);

    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setDisplay(value);
        clearInterval(timer);
      } else {
        setDisplay(Math.floor(start));
      }
    }, step);

    return () => clearInterval(timer);
  }, [trigger, value]);

  return (
    <span>
      {display}
      {suffix}
    </span>
  );
};

// ─── Section ──────────────────────────────────────────────────────────────────
const AboutSection = () => {
  const statsRef = useRef<HTMLDivElement>(null);
  const statsVisible = useInView(statsRef, { once: true, amount: 0.4 });

  const imageRef = useRef<HTMLDivElement>(null);
  const imageVisible = useInView(imageRef, { once: true, amount: 0.2 });

  const textRef = useRef<HTMLDivElement>(null);
  const textVisible = useInView(textRef, { once: true, amount: 0.2 });

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, #0c160c 0%, #111a11 40%, #0e1a0e 100%)",
      }}
    >
      {/* ── Background texture ───────────────────────────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        {/* Top-right orb */}
        <div
          className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(22,163,74,0.10) 0%, transparent 65%)",
            filter: "blur(72px)",
          }}
        />
        {/* Bottom-left orb */}
        <div
          className="absolute -bottom-32 -left-32 w-[420px] h-[420px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(22,163,74,0.07) 0%, transparent 65%)",
            filter: "blur(60px)",
          }}
        />
        {/* Dot grid */}
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #4ade80 1px, transparent 1px)",
            backgroundSize: "34px 34px",
          }}
        />
        {/* Diagonal rule */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{
            background:
              "linear-gradient(to right, transparent, rgba(74,222,128,0.15), transparent)",
          }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 py-24 md:py-32">

        {/* ── Two-column layout ─────────────────────────────────────────────── */}
        <div className="flex flex-col lg:flex-row items-stretch gap-12 lg:gap-20">

          {/* ── LEFT: Image column ─────────────────────────────────────────── */}
          <motion.div
            ref={imageRef}
            className="w-full lg:w-[46%] flex-shrink-0"
            initial={{ opacity: 0, x: -60 }}
            animate={imageVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative h-full" style={{ minHeight: 420 }}>

              {/* Decorative frame offset */}
              <div
                className="absolute inset-0 rounded-3xl translate-x-4 translate-y-4"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(22,163,74,0.25) 0%, rgba(22,163,74,0.05) 100%)",
                  border: "1px solid rgba(74,222,128,0.20)",
                }}
              />

              {/* Main image */}
              <div className="relative rounded-3xl overflow-hidden z-10 h-full">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800&h=600"
                  alt="Zooft Technologies team collaborating on software development projects"
                  width={800}
                  height={600}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="w-full h-full object-cover"
                  style={{ minHeight: 380 }}
                />

                {/* Green duotone overlay — ties image into the dark branded palette */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(160deg, rgba(6,40,6,0.55) 0%, rgba(22,163,74,0.12) 60%, rgba(6,40,6,0.40) 100%)",
                  }}
                />

                {/* Location badge — bottom left */}
                <div className="absolute bottom-5 left-5 flex items-center gap-2 px-4 py-2.5 rounded-xl z-20"
                  style={{
                    background: "rgba(6,15,6,0.85)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(74,222,128,0.20)",
                  }}
                >
                  <MapPin size={14} className="text-green-400 flex-shrink-0" />
                  <span
                    className="text-xs font-semibold text-white/80"
                    style={{ letterSpacing: "0.06em" }}
                  >
                    Kampala, Uganda
                  </span>
                </div>
              </div>

              {/* Floating satisfaction badge — top left, overlapping edge */}
              <motion.div
                className="absolute -top-5 -left-5 z-20 px-5 py-4 rounded-2xl flex flex-col items-center"
                style={{
                  background: "rgba(10,20,10,0.92)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid rgba(74,222,128,0.25)",
                  boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
                }}
                initial={{ opacity: 0, scale: 0.8, y: 10 }}
                animate={imageVisible ? { opacity: 1, scale: 1, y: 0 } : {}}
                transition={{ delay: 0.5, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <span
                  className="text-3xl font-black text-green-400 leading-none"
                  style={{ letterSpacing: "-0.04em" }}
                >
                  100%
                </span>
                <span
                  className="text-[10px] font-semibold text-gray-400 uppercase mt-1"
                  style={{ letterSpacing: "0.12em" }}
                >
                  Satisfaction
                </span>
              </motion.div>

              {/* Floating "Est." badge — bottom right */}
              <motion.div
                className="absolute -bottom-4 -right-4 z-20 px-4 py-3 rounded-xl flex items-center gap-2"
                style={{
                  background: "linear-gradient(135deg, #16a34a, #15803d)",
                  boxShadow: "0 8px 24px rgba(22,163,74,0.35)",
                }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={imageVisible ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.7, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <Zap size={14} className="text-white" />
                <span
                  className="text-xs font-bold text-white"
                  style={{ letterSpacing: "0.08em" }}
                >
                  AI-Powered
                </span>
              </motion.div>
            </div>
          </motion.div>

          {/* ── RIGHT: Text column ─────────────────────────────────────────── */}
          <div
            ref={textRef}
            className="w-full lg:w-[54%] flex flex-col justify-center"
          >
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={textVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-3 mb-7 px-5 py-2 rounded-full border border-green-500/25 bg-green-500/10 self-start"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              <span
                className="text-xs font-semibold text-green-400 uppercase"
                style={{ letterSpacing: "0.24em" }}
              >
                Who We Are
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h2
              id="about-heading"
              initial={{ opacity: 0, y: 28 }}
              animate={textVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-extrabold text-white mb-6"
              style={{
                fontSize: "clamp(2rem, 4.5vw, 3.6rem)",
                letterSpacing: "-0.03em",
                lineHeight: 1.08,
              }}
            >
              Building Tech That{" "}
              <span
                className="text-transparent bg-clip-text"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #4ade80 0%, #16a34a 100%)",
                }}
              >
                Moves Uganda
              </span>{" "}
              Forward
            </motion.h2>

            {/* Body paragraphs */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={textVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="text-gray-400 mb-4"
              style={{ fontSize: "1.05rem", lineHeight: 1.85, wordSpacing: "0.04em" }}
            >
              We are a Ugandan technology company building secure, AI-powered
              software that helps businesses operate smarter. From custom web and
              mobile applications to data-driven analytics platforms, we turn
              complex challenges into clean, scalable digital products.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={textVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="text-gray-400 mb-9"
              style={{ fontSize: "1.05rem", lineHeight: 1.85, wordSpacing: "0.04em" }}
            >
              Beyond building software, we train the next generation of developers
              and provide strategic IT consultancy — combining deep technical
              expertise with a genuine understanding of local and regional
              business needs.
            </motion.p>

            {/* Benefits grid */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={textVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10"
            >
              {benefits.map((b, i) => {
                const Icon = b.icon;
                return (
                  <div
                    key={i}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl
                               border border-green-900/50 bg-green-500/5
                               hover:bg-green-500/10 hover:border-green-700/60
                               transition-all duration-300 group"
                  >
                    <div className="w-7 h-7 rounded-lg bg-green-500/15 border border-green-500/25
                                    flex items-center justify-center flex-shrink-0
                                    group-hover:bg-green-500/25 transition-colors duration-300">
                      <Icon size={13} className="text-green-400" strokeWidth={2} />
                    </div>
                    <span
                      className="text-sm text-gray-300"
                      style={{ letterSpacing: "0.01em" }}
                    >
                      {b.text}
                    </span>
                  </div>
                );
              })}
            </motion.div>

            {/* Tagline signature */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={textVisible ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex items-center gap-4"
            >
              <span className="h-px w-10 bg-green-700" />
              <p
                className="text-sm font-semibold italic text-green-400"
                style={{ letterSpacing: "0.06em" }}
              >
                The better way to do it.
              </p>
              <span className="h-px w-10 bg-green-700" />
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;