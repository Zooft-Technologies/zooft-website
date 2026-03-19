"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { fadeUp } from "@/lib/animations";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">

      {/* ── 1. Background image ──────────────────────────────────────────────
          Replace with your own image, e.g. "/images/hero-bg.jpg"
          Ideal: modern office, server room, dev team, futuristic cityscape.
      ─────────────────────────────────────────────────────────────────────── */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=80')`,
        }}
      />

      {/* ── 2. Overlay stack ─────────────────────────────────────────────────
          Layer A – base darkening so text always reads cleanly
          Layer B – very subtle brand-green tint (low opacity, just flavour)
          Layer C – radial centre brightening keeps focal point on content
          Layer D – bottom vignette for natural section close
      ─────────────────────────────────────────────────────────────────────── */}

      {/* Layer A: darken */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Layer B: faint green brand tint */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(22,163,74,0.18) 0%, rgba(0,0,0,0.10) 100%)",
        }}
      />

      {/* Layer C: centre spotlight — makes middle text pop */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 48%, rgba(0,0,0,0) 0%, rgba(0,0,0,0.35) 100%)",
        }}
      />

      {/* Layer D: bottom vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(0,0,0,0.60) 0%, transparent 45%)",
        }}
      />

      {/* ── 3. Content — centred ─────────────────────────────────────────────── */}
      <div className="relative z-10 container mx-auto px-6 pt-28 pb-24 md:pt-36 md:pb-32 flex flex-col items-center text-center">

        {/* Eyebrow tag */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
          className="inline-flex items-center gap-3 mb-10 px-5 py-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm"
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span
            className="text-xs font-semibold text-white/80 uppercase"
            style={{ letterSpacing: "0.25em", wordSpacing: "0.3em" }}
          >
            Software · Cloud · AI Systems
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1}
          className="w-full max-w-6xl text-6xl md:text-7xl lg:text-8xl font-extrabold text-white mb-8"
          style={{
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
            wordSpacing: "0.08em",
          }}
        >
          Transforming Ideas
          <br />
          <span
            className="text-transparent bg-clip-text"
            style={{
              backgroundImage: "linear-gradient(90deg, #4ade80 0%, #86efac 100%)",
            }}
          >
            into Digital Reality
          </span>
        </motion.h1>

        {/* Sub-copy */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={2}
          className="max-w-3xl text-xl md:text-2xl text-white/65 mb-8"
          style={{ lineHeight: 1.75, letterSpacing: "0.01em", wordSpacing: "0.05em" }}
        >
          We build custom software, secure cloud infrastructure, and intelligent
          digital systems that help businesses scale faster and operate smarter.
        </motion.p>

        {/* ── Company tagline — singled out ──────────────────────────────────── */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={3}
          className="flex items-center gap-6 mb-12"
        >
          <span className="h-px bg-green-400/35 w-16 md:w-28" />
          <p
            className="text-lg md:text-xl font-semibold italic text-green-300"
            style={{ letterSpacing: "0.06em", wordSpacing: "0.12em" }}
          >
            The better way to do it.
          </p>
          <span className="h-px bg-green-400/35 w-16 md:w-28" />
        </motion.div>

        {/* CTA row */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={4}
          className="flex flex-col sm:flex-row gap-5 justify-center"
        >
          {/* Primary — brand green */}
          <Button
            className="group bg-green-600 hover:bg-green-700 text-white px-10 py-7 text-base font-semibold rounded-xl shadow-lg shadow-green-900/40 transition-all duration-300"
            style={{ letterSpacing: "0.04em" }}
            asChild
          >
            <Link href="/services" className="flex items-center gap-3">
              Our Services
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </Button>

          {/* Secondary — fully transparent, white border only, no bg on hover */}
          <Button
            variant="outline"
            className="border-white/40 bg-transparent text-white hover:bg-transparent hover:border-white hover:text-white px-10 py-7 text-base font-semibold rounded-xl transition-all duration-300"
            style={{ letterSpacing: "0.04em" }}
            asChild
          >
            <Link href="/contact">Contact Us</Link>
          </Button>
        </motion.div>

        {/* Trust row — project portfolio showcase */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={5}
          className="mt-16 flex items-center gap-6 justify-center"
        >
          <div className="flex -space-x-3">
            {[
              "/images/projects/hospital-system.jpg",
              "/images/projects/kubwa.jpg",
              "/images/projects/law-system-visual.jpg",
              "/images/projects/medical-dashboard.jpg",
            ].map((src, i) => (
              <div
                key={i}
                className="w-9 h-9 rounded-full border-2 border-white/20 overflow-hidden flex-shrink-0"
              >
                <Image
                  src={src}
                  alt={`Project ${i + 1}`}
                  width={36}
                  height={36}
                  className="w-full h-full object-cover"
                  priority={i < 2}
                />
              </div>
            ))}
          </div>
          <p className="text-white/65 text-sm" style={{ letterSpacing: "0.03em", wordSpacing: "0.06em" }}>
            <span className="font-bold text-white text-base">25+</span> projects
            delivered across East Africa & beyond
          </p>
        </motion.div>
      </div>

      {/* ── 4. Decorative bottom edge ────────────────────────────────────────── */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px z-10"
        style={{ background: "rgba(74,222,128,0.20)" }}
      />
    </section>
  );
};

export default HeroSection;