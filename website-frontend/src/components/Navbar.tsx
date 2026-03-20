"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu, X, ArrowRight, ArrowUpRight,
  Home, Info, Briefcase, Users, Mail, Phone,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

// ─── Data ─────────────────────────────────────────────────────────────────────
const navLinks = [
  { label: "Home",     href: "/",         icon: Home,      num: "01" },
  { label: "About",    href: "/about",    icon: Info,      num: "02" },
  { label: "Services", href: "/services", icon: Briefcase, num: "03" },
  { label: "Careers",  href: "/careers",  icon: Users,     num: "04" },
  { label: "Contact",  href: "/contact",  icon: Mail,      num: "05" },
];

// ─── Navbar ───────────────────────────────────────────────────────────────────
const Navbar = () => {
  const pathname = usePathname();
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const activeIndex = navLinks.findIndex(({ href }) => isActive(href));

  return (
    <>
      {/* ════════════════════════════════════════════════════════════════════
          HEADER BAR
      ════════════════════════════════════════════════════════════════════ */}
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled ? "rgba(5,11,5,0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(20px) saturate(180%)" : "none",
          borderBottom: scrolled ? "1px solid rgba(74,222,128,0.08)" : "1px solid transparent",
          boxShadow: scrolled ? "0 4px 24px rgba(0,0,0,0.35), 0 1px 0 rgba(74,222,128,0.06)" : "none",
        }}
      >
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 md:h-[72px]">

            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-3 group flex-shrink-0"
              onClick={() => setMenuOpen(false)}
            >
              <div className="relative w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 border border-green-900/50 bg-green-500/8 group-hover:border-green-600/60 group-hover:bg-green-500/15 transition-all duration-300">
                <Image src="/favicon.ico" alt="Zooft Technologies" width={22} height={22} priority className="object-contain" />
                {/* Subtle inner glow on hover */}
                <span className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ boxShadow: "inset 0 0 12px rgba(74,222,128,0.15)" }} />
              </div>
              <span className="block font-extrabold text-white" style={{ fontSize: "1rem", letterSpacing: "-0.02em" }}>
                Zooft{" "}
                <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #4ade80, #16a34a)" }}>
                  Technologies
                </span>
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-1" aria-label="Primary navigation">
              {navLinks.map(({ label, href }) => {
                const active = isActive(href);
                return (
                  <Link key={href} href={href} className="relative px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 group" style={{ letterSpacing: "0.01em" }}>
                    <span className={`relative z-10 transition-colors duration-200 ${active ? "text-white" : "text-gray-400 group-hover:text-white"}`}>
                      {label}
                    </span>
                    {active && (
                      <motion.span layoutId="nav-active-pill" className="absolute inset-0 rounded-lg" style={{ background: "rgba(22,163,74,0.15)", border: "1px solid rgba(74,222,128,0.18)" }} transition={{ type: "spring", stiffness: 400, damping: 30 }} />
                    )}
                    {!active && (
                      <span className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200" style={{ background: "rgba(255,255,255,0.05)" }} />
                    )}
                    {active && (
                      <motion.span layoutId="nav-active-dot" className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-green-500" transition={{ type: "spring", stiffness: 400, damping: 30 }} />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-3">
              <Link href="/contact" className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white shadow-md shadow-green-950/50 hover:shadow-green-800/40 hover:scale-[1.02] transition-all duration-300" style={{ background: "linear-gradient(135deg, #16a34a 0%, #15803d 100%)", letterSpacing: "0.02em" }}>
                Get Started
                <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform duration-300" />
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-xl border border-white/10 bg-white/4 text-gray-400 hover:text-green-400 hover:border-green-800/60 hover:bg-green-500/8 active:scale-95 transition-all duration-200"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={menuOpen ? "x" : "menu"}
                  initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                >
                  {menuOpen ? <X size={18} /> : <Menu size={18} />}
                </motion.span>
              </AnimatePresence>
              {/* Green dot indicator when menu is closed — shows there's something here */}
              {!menuOpen && (
                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-green-500" />
              )}
            </button>

          </div>
        </div>
      </header>

      {/* ════════════════════════════════════════════════════════════════════
          MOBILE MENU
      ════════════════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28 }}
              className="fixed inset-0 z-40"
              style={{ background: "rgba(0,0,0,0.82)", backdropFilter: "blur(10px)" }}
              onClick={() => setMenuOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              key="drawer"
              initial={{ x: "100%", scale: 0.97 }}
              animate={{ x: 0, scale: 1 }}
              exit={{ x: "100%", scale: 0.97 }}
              transition={{ type: "spring", stiffness: 280, damping: 28 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-[84vw] max-w-[340px] flex flex-col overflow-hidden"
              style={{
                background: "linear-gradient(170deg, #0d1a0d 0%, #080f08 50%, #050b05 100%)",
                borderLeft: "1px solid rgba(74,222,128,0.14)",
                boxShadow: "-28px 0 100px rgba(0,0,0,0.8), inset 1px 0 0 rgba(74,222,128,0.06)",
              }}
            >

              {/* ── Background layers ── */}
              {/* Top-right orb */}
              <div className="absolute -top-16 -right-16 w-72 h-72 pointer-events-none rounded-full" style={{ background: "radial-gradient(circle, rgba(22,163,74,0.16) 0%, transparent 60%)", filter: "blur(40px)" }} />
              {/* Bottom-left orb */}
              <div className="absolute -bottom-20 -left-20 w-64 h-64 pointer-events-none rounded-full" style={{ background: "radial-gradient(circle, rgba(22,163,74,0.08) 0%, transparent 65%)", filter: "blur(36px)" }} />
              {/* Dot grid */}
              <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle, rgba(74,222,128,0.18) 1px, transparent 1px)", backgroundSize: "24px 24px", opacity: 0.04 }} />
              {/* Diagonal highlight line across top */}
              <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(to right, transparent 0%, rgba(74,222,128,0.3) 40%, rgba(74,222,128,0.12) 100%)" }} />

              {/* ── Drawer header ── */}
              <div className="relative flex items-center justify-between px-5 py-4 flex-shrink-0" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                <div className="flex items-center gap-3">
                  {/* Logo with green ring */}
                  <div className="relative">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center border border-green-700/40" style={{ background: "linear-gradient(135deg, rgba(22,163,74,0.18) 0%, rgba(22,163,74,0.06) 100%)" }}>
                      <Image src="/favicon.ico" alt="Zooft" width={24} height={24} className="object-contain" />
                    </div>
                    {/* Live green dot */}
                    <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 bg-green-500" style={{ borderColor: "#080f08" }} />
                  </div>
                  <div>
                    <span className="block text-sm font-extrabold text-white" style={{ letterSpacing: "-0.015em" }}>
                      Zooft Technologies
                    </span>
                    <span className="block text-[10px] italic font-medium text-green-600/80" style={{ letterSpacing: "0.05em" }}>
                      The better way to do it.
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setMenuOpen(false)}
                  className="w-8 h-8 flex items-center justify-center rounded-xl border border-white/8 text-gray-500 hover:text-white hover:border-green-900/50 hover:bg-green-500/8 active:scale-95 transition-all duration-200"
                >
                  <X size={15} />
                </button>
              </div>

              {/* ── Progress strip — shows which page you're on ── */}
              <div className="flex items-center gap-1 px-5 py-2.5 flex-shrink-0" style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                {navLinks.map(({ href }, i) => (
                  <div
                    key={href}
                    className="flex-1 h-0.5 rounded-full transition-all duration-500"
                    style={{
                      background: isActive(href)
                        ? "linear-gradient(90deg, #4ade80, #16a34a)"
                        : i < activeIndex
                        ? "rgba(74,222,128,0.25)"
                        : "rgba(255,255,255,0.07)",
                    }}
                  />
                ))}
              </div>

              {/* ── Nav links ── */}
              <nav className="relative flex-1 px-3 pt-4 pb-2 flex flex-col gap-1 overflow-y-auto" aria-label="Mobile navigation">
                <p className="text-[9px] font-bold text-gray-600 uppercase mb-1 px-3" style={{ letterSpacing: "0.3em" }}>
                  Navigation
                </p>

                {navLinks.map(({ label, href, icon: Icon, num }, i) => {
                  const active = isActive(href);
                  return (
                    <motion.div
                      key={href}
                      initial={{ opacity: 0, x: 40, filter: "blur(4px)" }}
                      animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                      transition={{ delay: 0.06 + i * 0.065, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Link
                        href={href}
                        onClick={() => setMenuOpen(false)}
                        className="group relative flex items-center gap-3.5 px-3 py-3 rounded-2xl overflow-hidden transition-all duration-250"
                        style={{
                          background: active
                            ? "linear-gradient(135deg, rgba(22,163,74,0.14) 0%, rgba(22,163,74,0.06) 100%)"
                            : "transparent",
                          border: active
                            ? "1px solid rgba(74,222,128,0.20)"
                            : "1px solid transparent",
                        }}
                      >
                        {/* Active left bar */}
                        {active && (
                          <motion.span
                            layoutId="mobile-active-bar"
                            className="absolute left-0 top-2.5 bottom-2.5 w-[3px] rounded-full"
                            style={{ background: "linear-gradient(to bottom, #4ade80 0%, #16a34a 100%)" }}
                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          />
                        )}

                        {/* Number badge */}
                        <span
                          className={`flex-shrink-0 text-[10px] font-black tabular-nums transition-colors duration-200 w-5 ${active ? "text-green-500" : "text-gray-700 group-hover:text-green-800"}`}
                          style={{ letterSpacing: "-0.02em" }}
                        >
                          {num}
                        </span>

                        {/* Icon bubble */}
                        <div
                          className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300"
                          style={{
                            background: active
                              ? "rgba(22,163,74,0.22)"
                              : "rgba(255,255,255,0.04)",
                            border: active
                              ? "1px solid rgba(74,222,128,0.28)"
                              : "1px solid rgba(255,255,255,0.07)",
                            boxShadow: active ? "0 0 12px rgba(74,222,128,0.15)" : "none",
                          }}
                        >
                          <Icon
                            size={15}
                            strokeWidth={active ? 2 : 1.8}
                            className={`transition-colors duration-200 ${active ? "text-green-400" : "text-gray-500 group-hover:text-green-600"}`}
                          />
                        </div>

                        {/* Label */}
                        <span
                          className={`flex-1 text-sm font-semibold transition-colors duration-200 ${active ? "text-white" : "text-gray-400 group-hover:text-gray-200"}`}
                          style={{ letterSpacing: "0.005em" }}
                        >
                          {label}
                        </span>

                        {/* Right: active dot or hover arrow */}
                        {active ? (
                          <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: "linear-gradient(135deg, #4ade80, #16a34a)", boxShadow: "0 0 6px rgba(74,222,128,0.6)" }} />
                        ) : (
                          <ArrowRight size={12} className="text-gray-700 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-green-700 transition-all duration-200 flex-shrink-0" />
                        )}

                        {/* Hover glow fill */}
                        {!active && (
                          <span className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-200" style={{ background: "rgba(74,222,128,0.03)" }} />
                        )}
                      </Link>
                    </motion.div>
                  );
                })}

                {/* ── Quick contact card ── */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-3 mx-0 p-4 rounded-2xl"
                  style={{
                    background: "rgba(255,255,255,0.025)",
                    border: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <p className="text-[9px] font-bold text-gray-600 uppercase mb-3" style={{ letterSpacing: "0.25em" }}>
                    Quick Contact
                  </p>
                  <a href="tel:+256773252651" className="group flex items-center gap-3 mb-2">
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 border border-white/6" style={{ background: "rgba(22,163,74,0.08)" }}>
                      <Phone size={11} className="text-green-600 group-hover:text-green-400 transition-colors" strokeWidth={1.8} />
                    </div>
                    <span className="text-xs text-gray-500 group-hover:text-gray-300 transition-colors" style={{ letterSpacing: "0.01em" }}>
                      +256 773 252 651
                    </span>
                  </a>
                  <a href="mailto:contact@zoofttechnologies.com" className="group flex items-center gap-3">
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 border border-white/6" style={{ background: "rgba(22,163,74,0.08)" }}>
                      <Mail size={11} className="text-green-600 group-hover:text-green-400 transition-colors" strokeWidth={1.8} />
                    </div>
                    <span className="text-xs text-gray-500 group-hover:text-gray-300 transition-colors truncate" style={{ letterSpacing: "0.01em" }}>
                      contact@zoofttechnologies.com
                    </span>
                  </a>
                </motion.div>
              </nav>

              {/* ── Footer CTA ── */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
                className="relative px-4 pt-4 pb-8 flex-shrink-0"
                style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
              >
                {/* Gradient hairline */}
                <div className="absolute top-0 left-6 right-6 h-px" style={{ background: "linear-gradient(to right, transparent, rgba(74,222,128,0.22), transparent)" }} />

                <Link
                  href="/contact"
                  onClick={() => setMenuOpen(false)}
                  className="group relative flex items-center justify-center gap-2.5 w-full py-4 rounded-2xl font-bold text-sm text-white overflow-hidden mb-3 active:scale-[0.99] transition-transform duration-150"
                  style={{ background: "linear-gradient(135deg, #16a34a 0%, #15803d 100%)", letterSpacing: "0.04em", boxShadow: "0 8px 24px rgba(22,163,74,0.3), 0 2px 8px rgba(0,0,0,0.4)" }}
                >
                  {/* Shine sweep on hover */}
                  <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.12) 50%, transparent 60%)", backgroundSize: "200% 100%" }} />
                  Get Started
                  <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                </Link>

                <div className="flex items-center justify-between px-1">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                    <p className="text-[10px] text-gray-600" style={{ letterSpacing: "0.04em" }}>
                      Free consultation
                    </p>
                  </div>
                  <p className="text-[10px] text-gray-700" style={{ letterSpacing: "0.04em" }}>
                    Replies in ~24h
                  </p>
                </div>
              </motion.div>

            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;