"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Rocket, MessageSquare } from "lucide-react";
import Link from "next/link";

// ─── Section ──────────────────────────────────────────────────────────────────
const SolutionsSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useInView(ref, { once: true, amount: 0.25 });

  return (
    <section
      id="solutions"
      aria-labelledby="solutions-heading"
      className="relative overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, #060d06 0%, #0a140a 50%, #071007 100%)",
      }}
    >
      {/* ── Background layers ─────────────────────────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        {/* Large centre glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                     w-[800px] h-[800px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(22,163,74,0.13) 0%, transparent 60%)",
            filter: "blur(80px)",
          }}
        />
        {/* Top accent line */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{
            background:
              "linear-gradient(to right, transparent, rgba(74,222,128,0.25), transparent)",
          }}
        />
        {/* Bottom accent line */}
        <div
          className="absolute bottom-0 left-0 right-0 h-px"
          style={{
            background:
              "linear-gradient(to right, transparent, rgba(74,222,128,0.15), transparent)",
          }}
        />
        {/* Dot grid */}
        <div
          className="absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #4ade80 1px, transparent 1px)",
            backgroundSize: "36px 36px",
          }}
        />
      </div>

      {/* ── Content ───────────────────────────────────────────────────────── */}
      <div
        ref={ref}
        className="relative z-10 container mx-auto px-4 sm:px-6 py-28 md:py-36 flex flex-col items-center text-center"
      >

        {/* ── Orbital centrepiece ───────────────────────────────────────────
            A pulsing green ring with floating service chips orbiting around
            the headline — gives the section a unique visual anchor.
        ──────────────────────────────────────────────────────────────────── */}
        <div className="relative w-full max-w-2xl mb-16">

          {/* Outer pulse ring */}
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                       w-[420px] h-[420px] rounded-full border pointer-events-none
                       hidden md:block"
            style={{ borderColor: "rgba(74,222,128,0.10)" }}
            animate={{ scale: [1, 1.04, 1], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
          {/* Inner pulse ring */}
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                       w-[300px] h-[300px] rounded-full border pointer-events-none
                       hidden md:block"
            style={{ borderColor: "rgba(74,222,128,0.15)" }}
            animate={{ scale: [1, 1.06, 1], opacity: [0.8, 0.4, 0.8] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          />

          {/* ── Core text block ── */}
          <div className="relative z-10 py-10">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-3 mb-7 px-5 py-2 rounded-full
                         border border-green-500/25 bg-green-500/10"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              <span
                className="text-xs font-semibold text-green-400 uppercase"
                style={{ letterSpacing: "0.24em" }}
              >
                Let&apos;s Build Together
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h2
              id="solutions-heading"
              initial={{ opacity: 0, y: 24 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-extrabold text-white mb-5 whitespace-nowrap"
              style={{
                fontSize: "clamp(1.3rem, 3.2vw, 2.4rem)",
                letterSpacing: "-0.02em",
                lineHeight: 1.1,
              }}
            >
              Ready to Transform{" "}
              <span
                className="text-transparent bg-clip-text"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #4ade80 0%, #16a34a 100%)",
                }}
              >
                Your Business?
              </span>
            </motion.h2>

            {/* Sub-copy */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="text-gray-400 max-w-xl mx-auto"
              style={{
                fontSize: "clamp(1rem, 2vw, 1.15rem)",
                lineHeight: 1.85,
                letterSpacing: "0.01em",
                wordSpacing: "0.04em",
              }}
            >
              Whether you need a custom web application, a mobile app,
              data-driven insights, or strategic IT guidance — our team is ready
              to turn your vision into a secure, scalable digital product.
            </motion.p>
          </div>
        </div>

        {/* ── CTA buttons ───────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
        >
          {/* Primary */}
          <Link
            href="/contact"
            className="group inline-flex items-center justify-center gap-3
                       px-9 py-4 rounded-xl font-bold text-base text-white
                       shadow-lg shadow-green-900/50
                       transition-all duration-300 hover:shadow-green-700/50 hover:scale-[1.02]"
            style={{
              background: "linear-gradient(135deg, #16a34a 0%, #15803d 100%)",
              letterSpacing: "0.02em",
            }}
          >
            <Rocket size={17} className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform duration-300" />
            Start Your Project
            <ArrowRight
              size={17}
              className="group-hover:translate-x-1 transition-transform duration-300"
            />
          </Link>

          {/* Secondary — ghost */}
          <Link
            href="/services"
            className="group inline-flex items-center justify-center gap-3
                       px-9 py-4 rounded-xl font-bold text-base text-white
                       border border-white/20 bg-transparent
                       hover:border-green-500/50 hover:bg-green-500/8
                       transition-all duration-300"
            style={{ letterSpacing: "0.02em" }}
          >
            <MessageSquare size={17} className="text-green-400" />
            Explore Our Services
          </Link>
        </motion.div>

        {/* ── Three trust indicators ─────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10"
        >
          {[
            { value: "24h",     label: "Average response time" },
            { value: "Free",    label: "Initial consultation" },
            { value: "Uganda",  label: "Proudly local" },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3">
              <span
                className="font-black text-green-400"
                style={{
                  fontSize: "1.1rem",
                  letterSpacing: "-0.03em",
                }}
              >
                {item.value}
              </span>
              <span className="w-px h-4 bg-green-800" />
              <span
                className="text-xs text-gray-500 uppercase font-semibold"
                style={{ letterSpacing: "0.12em" }}
              >
                {item.label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* ── Tagline close ──────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 flex items-center gap-4"
        >
          <span className="h-px w-12 bg-green-800" />
          <p
            className="text-sm font-semibold italic text-green-600"
            style={{ letterSpacing: "0.07em" }}
          >
            The better way to do it.
          </p>
          <span className="h-px w-12 bg-green-800" />
        </motion.div>
      </div>
    </section>
  );
};

export default SolutionsSection;