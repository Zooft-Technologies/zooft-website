"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, Quote, Check, Star,
  ChevronDown, type LucideIcon,
} from "lucide-react";

interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
  benefits: string[];
  testimonial: {
    quote: string;
    name: string;
    role: string;
    company: string;
  };
}

interface Props {
  service: Service;
  Icon: LucideIcon;
  index: number;
  isEven: boolean;
}

export function ServiceDetailCard({ service, Icon, index, isEven }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useInView(ref, { once: true, amount: 0.15 });
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60, x: isEven ? -30 : 30 }}
      animate={isVisible ? { opacity: 1, y: 0, x: 0 } : {}}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
    >
      <div
        className="group relative rounded-3xl overflow-hidden border border-green-900/50
                   hover:border-green-700/50 hover:shadow-[0_24px_80px_rgba(22,163,74,0.12)]
                   transition-all duration-600"
        style={{
          background:
            "linear-gradient(145deg, rgba(13,21,13,0.99) 0%, rgba(7,12,7,1) 100%)",
          boxShadow: "0 8px 48px rgba(0,0,0,0.50)",
        }}
      >
        {/* Top gradient accent bar */}
        <div
          className="h-0.5 w-full"
          style={{
            background:
              "linear-gradient(to right, transparent, #16a34a, #4ade80, #16a34a, transparent)",
          }}
        />

        {/* Corner glow — appears on hover */}
        <div
          className="absolute -top-24 -right-24 w-72 h-72 rounded-full pointer-events-none
                     opacity-0 group-hover:opacity-100 transition-opacity duration-700"
          style={{
            background:
              "radial-gradient(circle, rgba(22,163,74,0.16) 0%, transparent 65%)",
            filter: "blur(32px)",
          }}
        />

        {/* ── Main body ──────────────────────────────────────────────────── */}
        <div
          className={`flex flex-col lg:flex-row ${
            !isEven ? "lg:flex-row-reverse" : ""
          }`}
        >
          {/* ── LEFT / RIGHT panel: identity + description + CTA ─────────── */}
          <div className="flex-1 p-8 md:p-10 lg:p-12">

            {/* Number + icon row */}
            <div className="flex items-start justify-between mb-7">
              {/* Big display number */}
              <span
                className="font-black leading-none select-none text-transparent bg-clip-text"
                style={{
                  fontSize: "clamp(4.5rem, 9vw, 7rem)",
                  letterSpacing: "-0.06em",
                  backgroundImage:
                    "linear-gradient(160deg, #4ade80 0%, #16a34a 55%, #052e16 100%)",
                }}
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              {/* Icon pill */}
              <div
                className="flex items-center gap-2.5 px-4 py-2.5 rounded-2xl
                           border border-green-500/22 flex-shrink-0 mt-2
                           group-hover:border-green-500/40 group-hover:bg-green-500/15
                           transition-all duration-400"
                style={{ background: "rgba(22,163,74,0.10)" }}
              >
                <Icon
                  className="h-5 w-5 text-green-400"
                  strokeWidth={1.8}
                />
                <span
                  className="text-[10px] font-bold text-green-400 uppercase hidden sm:block"
                  style={{ letterSpacing: "0.14em" }}
                >
                  {service.id.replace(/-/g, " ")}
                </span>
              </div>
            </div>

            {/* Title */}
            <h3
              className="font-bold text-white mb-4 group-hover:text-green-50
                         transition-colors duration-300"
              style={{
                fontSize: "clamp(1.3rem, 2.8vw, 1.7rem)",
                letterSpacing: "-0.025em",
                lineHeight: 1.18,
              }}
            >
              {service.title}
            </h3>

            {/* Description */}
            <p
              className="text-gray-400 text-sm mb-7"
              style={{ lineHeight: 1.88, wordSpacing: "0.03em" }}
            >
              {service.description}
            </p>

            {/* Testimonial */}
            <div
              className="rounded-2xl p-5 mb-8 border border-green-900/35"
              style={{ background: "rgba(22,163,74,0.046)" }}
            >
              <div className="flex items-start gap-3">
                <Quote
                  size={14}
                  className="text-green-700 shrink-0 mt-0.5"
                />
                <div>
                  <p className="text-gray-400 text-xs italic leading-relaxed mb-2.5">
                    &ldquo;{service.testimonial.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-2">
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-green-400 flex-shrink-0 border border-green-800/60"
                      style={{ background: "rgba(22,163,74,0.14)" }}
                    >
                      {service.testimonial.name[0]}
                    </div>
                    <div>
                      <p className="text-white text-xs font-semibold leading-none">
                        {service.testimonial.name}
                      </p>
                      <p className="text-gray-500 text-[10px] mt-0.5">
                        {service.testimonial.role},{" "}
                        {service.testimonial.company}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-3">
              <Link
                href={`/services/${service.id}`}
                className="group/btn inline-flex items-center gap-2 px-5 py-2.5
                           rounded-xl font-semibold text-sm text-white
                           shadow-md shadow-green-900/40
                           hover:shadow-green-700/40 hover:scale-[1.02]
                           transition-all duration-300"
                style={{
                  background:
                    "linear-gradient(135deg, #16a34a 0%, #15803d 100%)",
                  letterSpacing: "0.02em",
                }}
              >
                Learn More
                <ArrowRight
                  size={13}
                  className="group-hover/btn:translate-x-0.5 transition-transform duration-300"
                />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl
                           font-semibold text-sm text-white border border-white/18
                           bg-transparent hover:border-green-500/50 hover:bg-green-500/8
                           transition-all duration-300"
                style={{ letterSpacing: "0.02em" }}
              >
                Get a Quote
                <ArrowUpRight size={12} />
              </Link>
            </div>
          </div>

          {/* ── DIVIDER ──────────────────────────────────────────────────── */}
          <div
            className="hidden lg:block w-px self-stretch my-10"
            style={{
              background:
                "linear-gradient(to bottom, transparent, rgba(74,222,128,0.18), transparent)",
            }}
          />
          <div className="block lg:hidden h-px mx-8 my-0"
            style={{ background: "linear-gradient(to right, transparent, rgba(74,222,128,0.18), transparent)" }}
          />

          {/* ── RIGHT / LEFT panel: features + benefits ───────────────────── */}
          <div className="flex-1 p-8 md:p-10 lg:p-12 flex flex-col gap-8">

            {/* What you get */}
            <div>
              <p
                className="text-[10px] font-bold text-green-500 uppercase mb-4"
                style={{ letterSpacing: "0.24em" }}
              >
                What You Get
              </p>
              <div className="flex flex-wrap gap-2">
                {service.features.map((feature, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                    transition={{
                      duration: 0.35,
                      delay: 0.2 + idx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl
                               text-xs text-gray-300 border border-green-900/50
                               hover:border-green-700/50 hover:bg-green-500/8
                               transition-all duration-300"
                    style={{ background: "rgba(255,255,255,0.03)" }}
                  >
                    <Check
                      size={11}
                      className="text-green-500 flex-shrink-0"
                      strokeWidth={2.5}
                    />
                    {feature}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Why it matters */}
            <div>
              <p
                className="text-[10px] font-bold text-green-500 uppercase mb-4"
                style={{ letterSpacing: "0.24em" }}
              >
                Why It Matters
              </p>
              <ul className="space-y-3">
                {service.benefits.map((benefit, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: 16 }}
                    animate={isVisible ? { opacity: 1, x: 0 } : {}}
                    transition={{
                      duration: 0.4,
                      delay: 0.3 + idx * 0.07,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="flex items-start gap-2.5 text-gray-400 text-sm"
                    style={{ lineHeight: 1.7 }}
                  >
                    <Star
                      size={12}
                      className="text-green-400 fill-green-400 mt-0.5 flex-shrink-0"
                    />
                    {benefit}
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Expand toggle — shows only on mobile where the layout stacks */}
            <button
              onClick={() => setExpanded((v) => !v)}
              className="lg:hidden flex items-center gap-2 text-xs text-green-600
                         font-semibold self-start"
              style={{ letterSpacing: "0.06em" }}
            >
              {expanded ? "Show less" : "Show details"}
              <motion.span
                animate={{ rotate: expanded ? 180 : 0 }}
                transition={{ duration: 0.25 }}
              >
                <ChevronDown size={14} />
              </motion.span>
            </button>
          </div>
        </div>

        {/* Bottom hairline */}
        <div
          className="absolute bottom-0 left-12 right-12 h-px"
          style={{
            background:
              "linear-gradient(to right, transparent, rgba(74,222,128,0.14), transparent)",
          }}
        />
      </div>
    </motion.div>
  );
}