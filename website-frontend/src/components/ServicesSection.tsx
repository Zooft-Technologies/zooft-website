"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Code,
  Globe,
  DatabaseZap,
  Smartphone,
  MessagesSquare,
  GraduationCap,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import { fadeUp } from "@/lib/animations";

// ─── Data ─────────────────────────────────────────────────────────────────────
interface Service {
  icon: LucideIcon;
  number: string;
  title: string;
  description: string;
  tag: string;
}

const services: Service[] = [
  {
    icon: Code,
    number: "01",
    tag: "Development",
    title: "Custom Software Development",
    description:
      "Purpose-built, security-first applications engineered around your workflows — from internal tools to AI-powered platforms that drive real business outcomes.",
  },
  {
    icon: Globe,
    number: "02",
    tag: "Web",
    title: "Web Application Development",
    description:
      "High-performance web applications built with modern architectures, secure coding practices, and AI integrations that deliver seamless user experiences.",
  },
  {
    icon: DatabaseZap,
    number: "03",
    tag: "Analytics",
    title: "Data Analytics & Insights",
    description:
      "Transform raw data into clear, actionable intelligence with AI-driven dashboards, automated pipelines, and analytics systems built for decision-makers.",
  },
  {
    icon: Smartphone,
    number: "04",
    tag: "Mobile",
    title: "Mobile App Development",
    description:
      "Native and cross-platform mobile applications with intuitive interfaces, built-in security layers, and smart AI features for iOS and Android.",
  },
  {
    icon: MessagesSquare,
    number: "05",
    tag: "Strategy",
    title: "IT Consultancy",
    description:
      "Strategic technology guidance to align your IT investments with business goals — security audits, architecture reviews, AI adoption, and digital transformation roadmaps.",
  },
  {
    icon: GraduationCap,
    number: "06",
    tag: "Training",
    title: "Software Development Training",
    description:
      "Hands-on training programs from beginner fundamentals to advanced development practices, secure coding, and AI-powered tooling for students and professionals.",
  },
];

// ─── Individual card ───────────────────────────────────────────────────────────
const ServiceCard = ({
  service,
  delay = 0,
  rowInView,
}: {
  service: Service;
  delay?: number;
  rowInView: boolean;
}) => {
  const Icon = service.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 56, scale: 0.97 }}
      animate={rowInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col rounded-2xl overflow-hidden
                 border border-white/8
                 shadow-[0_8px_40px_rgba(0,0,0,0.45)]
                 hover:shadow-[0_20px_60px_rgba(22,163,74,0.22)]
                 hover:border-green-500/30
                 transition-all duration-500"
      style={{
        background:
          "linear-gradient(145deg, rgba(15,22,15,0.98) 0%, rgba(10,16,10,1) 100%)",
      }}
    >
      {/* Top sweep bar on hover */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-500/70 to-transparent
                      scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />

      {/* Corner glow */}
      <div
        className="absolute -top-16 -right-16 w-40 h-40 rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700"
        style={{
          background: "radial-gradient(circle, rgba(22,163,74,0.20) 0%, transparent 70%)",
          filter: "blur(20px)",
        }}
      />

      {/* Left accent strip */}
      <div className="absolute left-0 top-6 bottom-6 w-[2px] rounded-full
                      bg-gradient-to-b from-green-500/0 via-green-500/60 to-green-500/0
                      opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Card content */}
      <div className="relative flex flex-col flex-1 p-7 lg:p-8">

        {/* Top row: number left, icon-pill right */}
        <div className="flex items-start justify-between mb-5">

          {/* Big display number */}
          <span
            className="font-black leading-none select-none text-transparent bg-clip-text"
            style={{
              fontSize: "clamp(3.5rem, 7vw, 5.5rem)",
              letterSpacing: "-0.06em",
              backgroundImage:
                "linear-gradient(160deg, #4ade80 0%, #16a34a 55%, #0d3320 100%)",
            }}
          >
            {service.number}
          </span>

          {/* Icon pill */}
          <div
            className="flex items-center gap-2 px-3 py-2 rounded-xl
                       bg-green-500/10 border border-green-500/20
                       group-hover:bg-green-500/18 group-hover:border-green-400/35
                       transition-all duration-400"
          >
            <Icon className="h-4 w-4 text-green-400" strokeWidth={1.8} />
            <span
              className="text-[10px] font-bold text-green-400 uppercase hidden sm:block"
              style={{ letterSpacing: "0.14em" }}
            >
              {service.tag}
            </span>
          </div>
        </div>

        {/* Title */}
        <h3
          className="text-lg lg:text-xl font-bold text-white mb-3 leading-snug
                     group-hover:text-green-100 transition-colors duration-300"
          style={{ letterSpacing: "-0.015em" }}
        >
          {service.title}
        </h3>

        {/* Description */}
        <p
          className="text-gray-400 text-sm leading-[1.85] flex-1"
          style={{ wordSpacing: "0.03em" }}
        >
          {service.description}
        </p>

        {/* CTA row — slides in on hover */}
        <div
          className="mt-5 flex items-center gap-1.5 text-green-400 font-semibold text-xs
                     opacity-0 -translate-x-1
                     group-hover:opacity-100 group-hover:translate-x-0
                     transition-all duration-400"
          style={{ letterSpacing: "0.06em" }}
        >
          LEARN MORE
          <ArrowUpRight
            size={13}
            className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
          />
        </div>
      </div>

      {/* Bottom hairline */}
      <div className="absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-green-900/80 to-transparent" />
    </motion.article>
  );
};

// ─── Row of two cards — the row ref triggers both cards simultaneously ──────
const CardRow = ({
  pair,
  rowIndex,
}: {
  pair: Service[];
  rowIndex: number;
}) => {
  const ref = useRef(null);
  // Trigger when the row reaches ~15% into the viewport
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });

  return (
    <div
      ref={ref}
      className="grid grid-cols-1 sm:grid-cols-2 gap-5"
    >
      {pair.map((service, i) => (
        <ServiceCard
          key={service.title}
          service={service}
          rowInView={inView}
          // right card is slightly delayed for a stagger feel
          delay={i === 0 ? 0 : 0.12}
        />
      ))}
    </div>
  );
};

// ─── Section ──────────────────────────────────────────────────────────────────
const ServicesSection = () => {
  // Split services into rows of 2
  const rows: Service[][] = [];
  for (let i = 0; i < services.length; i += 2) {
    rows.push(services.slice(i, i + 2));
  }

  return (
    <section
      id="services"
      className="relative overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #060d06 0%, #0b150b 50%, #0e1a0e 100%)",
      }}
    >
      {/* ── Background decoration ─────────────────────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        {/* Top-left orb */}
        <div
          className="absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(22,163,74,0.09) 0%, transparent 65%)",
            filter: "blur(64px)",
          }}
        />
        {/* Bottom-right orb */}
        <div
          className="absolute -bottom-40 -right-40 w-[560px] h-[560px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(22,163,74,0.07) 0%, transparent 65%)",
            filter: "blur(80px)",
          }}
        />
      </div>

      {/* Dot-grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.055]"
        style={{
          backgroundImage: "radial-gradient(circle, #4ade80 1px, transparent 1px)",
          backgroundSize: "34px 34px",
        }}
      />

      {/* ── Main content ─────────────────────────────────────────────────── */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 pt-24 pb-20">

        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          custom={0}
        >
          {/* Eyebrow pill */}
          <div className="inline-flex items-center gap-3 mb-7 px-5 py-2 rounded-full border border-green-500/25 bg-green-500/10">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span
              className="text-xs font-semibold text-green-400 uppercase"
              style={{ letterSpacing: "0.24em" }}
            >
              What We Do
            </span>
          </div>

          {/* ── Headline — all on one line ──
              Uses fluid font-size so it never wraps on any screen.
              `whitespace-nowrap` + `scale-down` via fluid clamp keeps it single-line.
          ── */}
          <h2
            className="font-extrabold mb-5 whitespace-nowrap overflow-hidden text-ellipsis"
            style={{
              fontSize: "clamp(1.6rem, 5.5vw, 4.5rem)",
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
            }}
          >
            <span className="text-white">Solutions Built for </span>
            <span
              className="text-transparent bg-clip-text"
              style={{ backgroundImage: "linear-gradient(90deg, #4ade80 0%, #16a34a 100%)" }}
            >
              Real Impact
            </span>
          </h2>

          {/* Sub-copy */}
          <p
            className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto"
            style={{ lineHeight: 1.85, letterSpacing: "0.01em", wordSpacing: "0.04em" }}
          >
            From custom-built software to mobile apps and developer training — we deliver
            the technology and knowledge that helps businesses and individuals thrive.
          </p>

          {/* Decorative rule */}
          <div className="mt-8 flex items-center justify-center gap-2">
            <span className="h-px w-10 bg-green-700" />
            <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
            <span className="h-px w-4 bg-green-700/50" />
            <span className="w-1 h-1 rounded-full bg-green-800" />
            <span className="h-px w-10 bg-green-700" />
          </div>
        </motion.div>

        {/* ── Card rows — each row of 2 pops in together on scroll ── */}
        <div className="flex flex-col gap-5">
          {rows.map((pair, rowIndex) => (
            <CardRow key={rowIndex} pair={pair} rowIndex={rowIndex} />
          ))}
        </div>

        {/* ── Stats strip — tight gap above ── */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          custom={0}
          className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-0
                     divide-y sm:divide-y-0 sm:divide-x divide-white/10
                     rounded-2xl border border-white/10 overflow-hidden"
          style={{
            background: "rgba(255,255,255,0.025)",
            backdropFilter: "blur(10px)",
          }}
        >
          {[
            { value: "25+", label: "Projects Delivered" },
            { value: "6+",  label: "Service Areas" },
            { value: "100%", label: "Client Satisfaction" },
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center text-center py-8 px-6">
              <span
                className="text-3xl md:text-4xl font-black text-green-400 mb-1.5"
                style={{ letterSpacing: "-0.04em" }}
              >
                {stat.value}
              </span>
              <span
                className="text-[10px] md:text-xs font-semibold text-gray-500 uppercase"
                style={{ letterSpacing: "0.18em" }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;