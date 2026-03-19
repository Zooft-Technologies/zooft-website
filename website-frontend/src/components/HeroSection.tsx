"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { fadeUp } from "@/lib/animations";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">

      {/* ── 1. Background image ──────────────────────────────────────────────
          Replace this src with your own image path, e.g. "/images/hero-bg.jpg"
          Ideal image: a high-res photo of a modern office / server room /
          dev team / futuristic cityscape – something that reads "tech".
          The overlays below will handle brightness & opacity so any strong
          wide-format photo works perfectly.
      ─────────────────────────────────────────────────────────────────────── */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=80')`,
          // ^ Modern earth-from-space / technology feel. Swap with your own image.
        }}
      />

      {/* ── 2. Overlay stack ─────────────────────────────────────────────────
          Layer A – overall darkening          (controls base brightness)
          Layer B – brand-colour tint          (ties image into your palette)
          Layer C – bottom-fade vignette       (grounds the content cleanly)
      ─────────────────────────────────────────────────────────────────────── */}

      {/* Layer A: darken to ~55 % */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Layer B: subtle brand tint (zooft-primary at low opacity) */}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(135deg, rgba(14,71,185,0.30) 0%, rgba(6,182,212,0.12) 100%)" }}
      />

      {/* Layer C: bottom vignette so footer transition feels natural */}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 50%)" }}
      />

      {/* ── 3. Content ───────────────────────────────────────────────────────── */}
      <div className="relative z-10 container mx-auto px-6 pt-28 pb-24 md:pt-36 md:pb-32">
        <div className="max-w-3xl">

          {/* Eyebrow tag */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
            className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-sm font-medium text-white/85 tracking-wide uppercase">
              Software · Cloud · AI Systems
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
            className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.08] tracking-tight text-white mb-6"
          >
            Transforming Ideas
            <br />
            <span
              className="text-transparent bg-clip-text"
              style={{ backgroundImage: "linear-gradient(90deg, #38bdf8 0%, #818cf8 100%)" }}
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
            className="text-lg md:text-xl text-white/75 leading-relaxed mb-10 max-w-2xl"
          >
            We build custom software, secure cloud infrastructure, and intelligent
            digital systems that help businesses scale faster and operate smarter.{" "}
            <em className="not-italic font-semibold text-white/90">
              The better way to do it.
            </em>
          </motion.p>

          {/* CTA row */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={3}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button
              className="group bg-zooft-primary hover:bg-zooft-dark text-white px-8 py-6 text-base font-semibold rounded-xl shadow-lg shadow-zooft-primary/30 transition-all duration-300"
              asChild
            >
              <Link href="/services" className="flex items-center gap-2">
                Our Services
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </Button>

            <Button
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm px-8 py-6 text-base font-semibold rounded-xl transition-all duration-300"
              asChild
            >
              <Link href="/contact">Contact Us</Link>
            </Button>
          </motion.div>

          {/* Trust badge row */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={4}
            className="mt-14 flex items-center gap-6"
          >
            <div className="flex -space-x-3">
              {/* Placeholder avatar circles – replace with real client avatars */}
              {["#38bdf8", "#818cf8", "#34d399", "#fb923c"].map((c, i) => (
                <div
                  key={i}
                  className="w-9 h-9 rounded-full border-2 border-white/20"
                  style={{ background: c }}
                />
              ))}
            </div>
            <p className="text-white/70 text-sm">
              <span className="font-bold text-white text-base">25+</span> projects
              delivered across East Africa & beyond
            </p>
          </motion.div>
        </div>
      </div>

      {/* ── 4. Decorative bottom edge ────────────────────────────────────────── */}
      <div
        className="absolute bottom-0 left-0 right-0 h-16 z-10"
        style={{
          background: "linear-gradient(to right, rgba(14,71,185,0.15), rgba(6,182,212,0.08))",
          backdropFilter: "blur(0px)",
          borderTop: "1px solid rgba(255,255,255,0.06)",
        }}
      />
    </section>
  );
};

export default HeroSection;