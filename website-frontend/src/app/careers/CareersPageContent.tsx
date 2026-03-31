"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, Megaphone, Palette, BarChart3, Code,
  Figma, Briefcase, Shield, GraduationCap, Globe,
  Clock, Heart, Sprout, Users, Laptop, type LucideIcon,
} from "lucide-react";
import { fadeUp } from "@/lib/animations";

// ─── Data ─────────────────────────────────────────────────────────────────────
interface RoleCategory {
  slug: string;
  icon: LucideIcon;
  title: string;
  tagline: string;
  openRoles: number;
  hiring: boolean;
}

const roleCategories: RoleCategory[] = [
  { slug: "digital-marketing-and-sales", icon: Megaphone, title: "Digital Marketing & Sales",   tagline: "Help us tell our story and connect with businesses that need great software.", openRoles: 2,  hiring: true  },
  { slug: "graphics-design",             icon: Palette,   title: "Graphics Design",              tagline: "Create visuals that communicate clearly — from brand assets to social content.",          openRoles: 0,  hiring: false },
  { slug: "data-science-and-analytics",  icon: BarChart3, title: "Data Science & Analytics",     tagline: "Turn raw data into insights that help businesses make better decisions.",                  openRoles: 0,  hiring: false },
  { slug: "software-engineering",        icon: Code,      title: "Software Engineering",          tagline: "Build secure, AI-powered applications that solve real business problems.",                 openRoles: 0,  hiring: false },
  { slug: "ui-ux-design",                icon: Figma,     title: "UI/UX Design",                 tagline: "Design interfaces that people genuinely enjoy using — research-driven and user-centered.", openRoles: 0,  hiring: false },
  { slug: "project-management",          icon: Briefcase, title: "Project Management",            tagline: "Keep projects on track, teams aligned, and clients informed at every milestone.",          openRoles: 0,  hiring: false },
  { slug: "quality-assurance",           icon: Shield,    title: "Quality Assurance",             tagline: "Ensure every product we ship meets the highest standards of quality and security.",        openRoles: 0,  hiring: false },
  { slug: "internships-and-training",    icon: GraduationCap, title: "Internships & Training",   tagline: "Learn by doing — hands-on remote internships for students and tech enthusiasts.",         openRoles: -1, hiring: true  },
];

const cultureValues = [
  { icon: Globe,   title: "Remote-First, Always",      description: "We believe the future of work is remote. Our team works from wherever they are most productive — home, a co-working space, or a coffee shop. We have occasional in-person meetups in Kampala, but remote is our default." },
  { icon: Clock,   title: "Flexible Hours",             description: "We care about output, not hours logged. As long as you are available for team syncs and deliver quality work, you manage your own schedule. We trust our people." },
  { icon: Sprout,  title: "Room to Grow",               description: "We are a startup — which means you will wear different hats, tackle real challenges, and grow faster than at a large company. We invest in your learning and give you ownership of your work." },
  { icon: Heart,   title: "Honest Culture",             description: "We are not going to promise perks we cannot deliver. What we can promise: meaningful work, a supportive team, fair treatment, and a genuine commitment to building something worth being part of." },
  { icon: Users,   title: "Small Team, Big Impact",     description: "Every person here matters. Your ideas will be heard, your contributions will be visible, and you will directly shape the products and the company as we grow together." },
  { icon: Laptop,  title: "Modern Tools & Practices",   description: "We work with modern tech stacks, agile workflows, and AI-powered development tools. You will be on the cutting edge — not maintaining legacy systems from 2005." },
];

// ─── Shared decorations ───────────────────────────────────────────────────────
const DotGrid = () => (
  <div className="absolute inset-0 pointer-events-none opacity-[0.042]"
    style={{ backgroundImage: "radial-gradient(circle, #4ade80 1px, transparent 1px)", backgroundSize: "34px 34px" }}
  />
);

const Eyebrow = ({ label }: { label: string }) => (
  <div className="inline-flex items-center gap-3 mb-7 px-5 py-2 rounded-full border border-green-500/25 bg-green-500/10">
    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
    <span className="text-xs font-semibold text-green-400 uppercase" style={{ letterSpacing: "0.24em" }}>{label}</span>
  </div>
);

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function CareersPageContent() {
  const rolesRef  = useRef<HTMLDivElement>(null);
  const rolesVis  = useInView(rolesRef,  { once: true, amount: 0.1 });
  const cultureRef = useRef<HTMLDivElement>(null);
  const cultureVis = useInView(cultureRef, { once: true, amount: 0.1 });

  return (
    <>
      {/* ════════════════════════════════════════════════════════════════════
          1. HERO
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden min-h-[88vh] flex items-center"
        style={{ background: "linear-gradient(160deg, #060d06 0%, #0b150b 55%, #0e1a0e 100%)" }}
      >
        <DotGrid />
        <div className="absolute -top-48 -left-48 w-[620px] h-[620px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(22,163,74,0.11) 0%, transparent 60%)", filter: "blur(80px)" }} />
        <div className="absolute -bottom-40 -right-40 w-[520px] h-[520px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(22,163,74,0.07) 0%, transparent 60%)", filter: "blur(70px)" }} />
        <motion.div className="absolute left-0 right-0 h-px pointer-events-none"
          style={{ background: "linear-gradient(to right, transparent, rgba(74,222,128,0.18), transparent)", top: "46%" }}
          animate={{ opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative z-10 container mx-auto px-4 sm:px-6 pt-28 pb-20 md:pt-36 md:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">

            {/* Left: copy */}
            <div>
              <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0}>
                <Eyebrow label="Join Our Team" />
              </motion.div>

              <motion.h1
                variants={fadeUp} initial="hidden" animate="visible" custom={1}
                className="font-extrabold text-white mb-6"
                style={{ fontSize: "clamp(2.4rem, 5.5vw, 4.4rem)", letterSpacing: "-0.03em", lineHeight: 1.06 }}
              >
                Build the Future{" "}
                <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #4ade80, #16a34a)" }}>
                  With Us
                </span>
              </motion.h1>

              <motion.p
                variants={fadeUp} initial="hidden" animate="visible" custom={2}
                className="text-gray-400 max-w-xl mb-10"
                style={{ fontSize: "1.1rem", lineHeight: 1.88, wordSpacing: "0.03em" }}
              >
                We are a remote-first software company based in Uganda, building secure,
                AI-powered solutions for businesses across East Africa. We are looking for
                curious, driven people who want to do meaningful work — from anywhere.
              </motion.p>

              <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={3} className="flex flex-wrap gap-3">
                <a
                  href="#open-roles"
                  className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-bold text-sm text-white shadow-lg shadow-green-900/50 hover:shadow-green-700/50 hover:scale-[1.02] transition-all duration-300"
                  style={{ background: "linear-gradient(135deg, #16a34a 0%, #15803d 100%)", letterSpacing: "0.03em" }}
                >
                  View Open Roles
                  <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform duration-300" />
                </a>
                <a
                  href="#culture"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm text-white border border-white/20 bg-transparent hover:border-green-500/50 hover:bg-green-500/8 transition-all duration-300"
                  style={{ letterSpacing: "0.03em" }}
                >
                  Our Culture
                </a>
              </motion.div>
            </div>

            {/* Right: image */}
            <motion.div
              initial={{ opacity: 0, x: 50, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            >
              <div className="relative">
                <motion.div
                  className="absolute inset-0 rounded-3xl border border-green-500/20"
                  style={{ background: "linear-gradient(135deg, rgba(22,163,74,0.16) 0%, rgba(22,163,74,0.03) 100%)" }}
                  animate={{ translateX: [16, 18, 16], translateY: [16, 14, 16] }}
                  transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                />
                <div className="relative rounded-3xl overflow-hidden z-10">
                  <Image
                    src="/images/programmer-working.jpg"
                    alt="Remote developer working at Zooft Technologies"
                    width={700} height={480}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="w-full object-cover"
                    style={{ height: "clamp(300px, 42vw, 480px)" }}
                    priority
                  />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(160deg, rgba(4,24,4,0.52) 0%, rgba(22,163,74,0.08) 55%, rgba(4,24,4,0.38) 100%)" }} />

                  {/* Remote badge */}
                  <motion.div
                    className="absolute bottom-5 left-5 z-20 flex items-center gap-2.5 px-4 py-2.5 rounded-xl"
                    style={{ background: "rgba(6,15,6,0.90)", backdropFilter: "blur(12px)", border: "1px solid rgba(74,222,128,0.22)" }}
                    initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.5 }}
                  >
                    <Globe size={13} className="text-green-400 flex-shrink-0" />
                    <span className="text-xs font-semibold text-white/80" style={{ letterSpacing: "0.05em" }}>Remote-First — Work From Anywhere</span>
                  </motion.div>
                </div>

                {/* Open roles badge */}
                <motion.div
                  className="absolute -bottom-4 -right-4 z-20 px-5 py-3 rounded-2xl flex flex-col items-center"
                  style={{ background: "linear-gradient(135deg, #16a34a, #15803d)", boxShadow: "0 8px 28px rgba(22,163,74,0.40)" }}
                  initial={{ opacity: 0, scale: 0.7, rotate: -6 }} animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ delay: 1.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="text-2xl font-black text-white leading-none" style={{ letterSpacing: "-0.04em" }}>2</span>
                  <span className="text-[9px] font-bold text-white/75 uppercase mt-0.5" style={{ letterSpacing: "0.12em" }}>Open Roles</span>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll cue */}
        <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 0.6 }}>
          <span className="text-[9px] text-white/30 uppercase" style={{ letterSpacing: "0.2em" }}>Scroll</span>
          <motion.div className="w-px h-7 bg-gradient-to-b from-green-600/60 to-transparent" animate={{ scaleY: [0, 1, 0], originY: 0 }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }} />
        </motion.div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          2. OPEN ROLES GRID
      ════════════════════════════════════════════════════════════════════ */}
      <section
        id="open-roles"
        aria-labelledby="roles-heading"
        className="relative overflow-hidden py-24 md:py-32"
        style={{ background: "linear-gradient(180deg, #0e1a0e 0%, #0b150b 100%)" }}
      >
        <DotGrid />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(ellipse, rgba(22,163,74,0.055) 0%, transparent 65%)", filter: "blur(70px)" }} />

        <div className="relative z-10 container mx-auto px-4 sm:px-6">
          <motion.div className="text-center mb-16" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.4 }} custom={0}>
            <Eyebrow label="Departments" />
            <h2 id="roles-heading" className="font-extrabold text-white mb-5"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.4rem)", letterSpacing: "-0.03em", lineHeight: 1.08 }}>
              Find Where You{" "}
              <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #4ade80, #16a34a)" }}>Belong</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto" style={{ lineHeight: 1.85 }}>
              Explore every department at Zooft — roles that are actively hiring are marked. Even if we are not hiring right now, we welcome speculative applications.
            </p>
          </motion.div>

          <div ref={rolesRef} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {roleCategories.map(({ slug, icon: Icon, title, tagline, openRoles, hiring }, index) => (
              <motion.div
                key={slug}
                initial={{ opacity: 0, y: 40, x: index % 2 === 0 ? -20 : 20 }}
                animate={rolesVis ? { opacity: 1, y: 0, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link href={`/careers/${slug}`} className="group block">
                  <div
                    className="relative flex items-start gap-5 p-7 rounded-2xl overflow-hidden border border-green-900/50 hover:border-green-700/50 hover:shadow-[0_16px_48px_rgba(22,163,74,0.12)] transition-all duration-400"
                    style={{ background: "linear-gradient(145deg, rgba(14,22,14,0.98) 0%, rgba(8,14,8,1) 100%)" }}
                  >
                    {/* Top sweep on hover */}
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-500/60 to-transparent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />

                    {/* Icon */}
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border border-green-500/22 group-hover:border-green-500/40 group-hover:scale-110 transition-all duration-400"
                      style={{ background: "rgba(22,163,74,0.12)" }}
                    >
                      <Icon className="h-5 w-5 text-green-400" strokeWidth={1.8} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="font-bold text-white group-hover:text-green-100 transition-colors duration-300 text-base" style={{ letterSpacing: "-0.01em" }}>
                          {title}
                        </h3>
                        <ArrowRight size={15} className="text-gray-700 group-hover:text-green-500 group-hover:translate-x-0.5 transition-all duration-200 flex-shrink-0 mt-0.5" />
                      </div>
                      <p className="text-gray-500 text-sm mb-4" style={{ lineHeight: 1.7 }}>{tagline}</p>

                      {hiring ? (
                        openRoles === -1 ? (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold text-green-400 border border-green-700/50"
                            style={{ background: "rgba(22,163,74,0.10)" }}>
                            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                            Always Open
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold text-green-400 border border-green-700/50"
                            style={{ background: "rgba(22,163,74,0.10)" }}>
                            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                            {openRoles} Open Role{openRoles > 1 ? "s" : ""}
                          </span>
                        )
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold text-gray-600 border border-white/8"
                          style={{ background: "rgba(255,255,255,0.03)" }}>
                          <span className="w-1.5 h-1.5 rounded-full bg-gray-700" />
                          No Current Openings
                        </span>
                      )}
                    </div>

                    {/* Bottom hairline */}
                    <div className="absolute bottom-0 left-6 right-6 h-px"
                      style={{ background: "linear-gradient(to right, transparent, rgba(74,222,128,0.12), transparent)" }} />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          3. CULTURE / WHY ZOOFT
      ════════════════════════════════════════════════════════════════════ */}
      <section
        id="culture"
        aria-labelledby="culture-heading"
        className="relative overflow-hidden py-24 md:py-32"
        style={{ background: "linear-gradient(180deg, #060d06 0%, #0a140a 100%)" }}
      >
        <DotGrid />
        <div className="absolute top-0 left-0 right-0 h-px"
          style={{ background: "linear-gradient(to right, transparent, rgba(74,222,128,0.18), transparent)" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(ellipse, rgba(22,163,74,0.07) 0%, transparent 65%)", filter: "blur(60px)" }} />

        <div className="relative z-10 container mx-auto px-4 sm:px-6">
          <motion.div className="text-center mb-16" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} custom={0}>
            <Eyebrow label="Why Zooft?" />
            <h2 id="culture-heading" className="font-extrabold text-white mb-5"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.4rem)", letterSpacing: "-0.03em", lineHeight: 1.08 }}>
              A Team You Actually{" "}
              <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #4ade80, #16a34a)" }}>Want to Work With</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto" style={{ lineHeight: 1.85 }}>
              We are honest about what we offer. No inflated promises — just a real company doing meaningful work with people who take it seriously.
            </p>
          </motion.div>

          <div ref={cultureRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {cultureValues.map(({ icon: Icon, title, description }, index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 48 }}
                animate={cultureVis ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="group relative flex flex-col h-full rounded-2xl overflow-hidden border border-green-900/50 hover:border-green-700/50 hover:shadow-[0_16px_48px_rgba(22,163,74,0.12)] transition-all duration-500"
                  style={{ background: "linear-gradient(145deg, rgba(14,22,14,0.98) 0%, rgba(8,14,8,1) 100%)" }}>
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-500/60 to-transparent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
                  <div className="p-8">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 border border-green-500/22 group-hover:border-green-500/40 group-hover:scale-110 transition-all duration-500"
                      style={{ background: "rgba(22,163,74,0.12)" }}>
                      <Icon className="h-5 w-5 text-green-400" strokeWidth={1.8} />
                    </div>
                    <h3 className="font-bold text-white mb-3 group-hover:text-green-100 transition-colors duration-300"
                      style={{ fontSize: "1.05rem", letterSpacing: "-0.01em" }}>
                      {title}
                    </h3>
                    <p className="text-gray-500 text-sm flex-1" style={{ lineHeight: 1.85 }}>{description}</p>
                  </div>
                  <div className="absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-green-900/70 to-transparent" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          4. INTERNSHIPS HIGHLIGHT
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden py-24 md:py-32"
        style={{ background: "linear-gradient(180deg, #0b150b 0%, #0e1a0e 100%)" }}
      >
        <DotGrid />
        <div className="absolute -bottom-32 -left-32 w-[480px] h-[480px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(22,163,74,0.08) 0%, transparent 65%)", filter: "blur(64px)" }} />

        <div className="relative z-10 container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

            {/* Left: copy */}
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} custom={0}>
              <Eyebrow label="For Students & Tech Enthusiasts" />
              <h2 className="font-extrabold text-white mb-6"
                style={{ fontSize: "clamp(2rem, 4.5vw, 3.2rem)", letterSpacing: "-0.03em", lineHeight: 1.1 }}>
                Remote{" "}
                <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #4ade80, #16a34a)" }}>Internships</span>{" "}
                & Training
              </h2>

              <p className="text-gray-400 mb-5" style={{ lineHeight: 1.88, wordSpacing: "0.03em" }}>
                Go from novice to expert with hands-on, project-based training led by our senior team. Whether you are a university student, a self-taught learner, or someone switching careers — this program is designed to give you real skills, a real portfolio, and a real head start.
              </p>
              <p className="text-gray-400 mb-6" style={{ lineHeight: 1.88 }}>
                Imagine building your own fully functional e-commerce platform, a data dashboard, or a mobile app — from zero to finish — with guidance every step of the way.
              </p>

              {/* Fee note */}
              <div className="rounded-2xl px-5 py-4 mb-7 border border-green-900/40"
                style={{ background: "rgba(22,163,74,0.06)" }}>
                <p className="text-sm text-gray-400" style={{ lineHeight: 1.75 }}>
                  Training fees range from{" "}
                  <span className="font-bold text-green-400">UGX 150,000 – 500,000</span>
                  {" "}depending on the internship period and area of study.
                </p>
              </div>

              {/* Track chips */}
              <div className="flex flex-wrap gap-2 mb-8">
                {["Software Development", "Graphics Design", "Project Management", "Data Science", "AI & ML", "Microsoft Office", "UI/UX Design", "Digital Marketing", "Cloud & DevOps"].map((track) => (
                  <span key={track}
                    className="px-3 py-1.5 text-xs font-semibold text-green-400 rounded-full border border-green-800/50"
                    style={{ background: "rgba(22,163,74,0.07)", letterSpacing: "0.04em" }}>
                    {track}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href="https://forms.gle/8gJgGx97GH4pTKWE7"
                  target="_blank" rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-bold text-sm text-white shadow-lg shadow-green-900/50 hover:shadow-green-700/50 hover:scale-[1.02] transition-all duration-300"
                  style={{ background: "linear-gradient(135deg, #16a34a 0%, #15803d 100%)", letterSpacing: "0.03em" }}
                >
                  Apply Now
                  <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform duration-300" />
                </a>
                <Link
                  href="/careers/internships-and-training"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm text-white border border-white/20 bg-transparent hover:border-green-500/50 hover:bg-green-500/8 transition-all duration-300"
                  style={{ letterSpacing: "0.03em" }}
                >
                  Learn More
                </Link>
              </div>
            </motion.div>

            {/* Right: image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="relative">
                <div className="absolute inset-0 rounded-3xl translate-x-4 translate-y-4 border border-green-500/20"
                  style={{ background: "linear-gradient(135deg, rgba(22,163,74,0.16) 0%, rgba(22,163,74,0.03) 100%)" }} />
                <div className="relative rounded-3xl overflow-hidden z-10">
                  <Image
                    src="/images/innovative-ideas.jpg"
                    alt="Students collaborating on tech projects at Zooft Technologies"
                    width={600} height={450}
                    className="w-full h-auto object-cover"
                  />
                  <div className="absolute inset-0"
                    style={{ background: "linear-gradient(160deg, rgba(4,24,4,0.50) 0%, rgba(22,163,74,0.08) 55%, rgba(4,24,4,0.35) 100%)" }} />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          5. CTA
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden py-28 md:py-36"
        style={{ background: "linear-gradient(160deg, #060d06 0%, #0a140a 50%, #071007 100%)" }}
      >
        <DotGrid />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(ellipse, rgba(22,163,74,0.11) 0%, transparent 60%)", filter: "blur(80px)" }} />
        <div className="absolute top-0 left-0 right-0 h-px"
          style={{ background: "linear-gradient(to right, transparent, rgba(74,222,128,0.22), transparent)" }} />
        {[300, 460, 620].map((size, i) => (
          <motion.div key={i}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-green-500/10 pointer-events-none hidden md:block"
            style={{ width: size, height: size }}
            animate={{ scale: [1, 1.04, 1], opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.9 }}
          />
        ))}

        <div className="relative z-10 container mx-auto px-4 sm:px-6 text-center">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} custom={0}>
            <Eyebrow label="Don't See Your Role?" />
          </motion.div>

          <motion.h2
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} custom={1}
            className="font-extrabold text-white mb-6"
            style={{ fontSize: "clamp(2rem, 5vw, 3.8rem)", letterSpacing: "-0.03em", lineHeight: 1.07 }}
          >
            We&apos;re Always Open to{" "}
            <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #4ade80, #16a34a)" }}>
              Great People
            </span>
          </motion.h2>

          <motion.p
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} custom={2}
            className="text-gray-400 max-w-2xl mx-auto mb-12"
            style={{ fontSize: "1.1rem", lineHeight: 1.88, wordSpacing: "0.04em" }}
          >
            If you believe you can contribute to what we are building, reach out. Send us your portfolio or CV and tell us how you would like to help.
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

          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} custom={4}
            className="flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-green-800" />
            <p className="text-sm font-semibold italic text-green-700" style={{ letterSpacing: "0.07em" }}>The better way to do it.</p>
            <span className="h-px w-12 bg-green-800" />
          </motion.div>
        </div>
      </section>
    </>
  );
}