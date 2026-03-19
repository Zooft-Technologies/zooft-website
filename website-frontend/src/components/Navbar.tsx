"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

// ─── Nav links ────────────────────────────────────────────────────────────────
const navLinks = [
  { label: "Home",     href: "/" },
  { label: "About",    href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Careers",  href: "/careers" },
  { label: "Contact",  href: "/contact" },
];

// ─── Navbar ───────────────────────────────────────────────────────────────────
const Navbar = () => {
  const pathname      = usePathname();
  const [scrolled,    setScrolled]    = useState(false);
  const [menuOpen,    setMenuOpen]    = useState(false);

  // Detect scroll to switch from transparent → frosted dark
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled
            ? "rgba(6,13,6,0.88)"
            : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          borderBottom: scrolled
            ? "1px solid rgba(74,222,128,0.08)"
            : "1px solid transparent",
          boxShadow: scrolled
            ? "0 8px 32px rgba(0,0,0,0.4)"
            : "none",
        }}
      >
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 md:h-18">

            {/* ── Logo ───────────────────────────────────────────────────── */}
            <Link
              href="/"
              className="flex items-center gap-3 group flex-shrink-0"
              onClick={() => setMenuOpen(false)}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0
                           border border-green-900/50 bg-green-500/8
                           group-hover:border-green-700/60 group-hover:bg-green-500/15
                           transition-all duration-300"
              >
                <Image
                  src="/favicon.ico"
                  alt="Zooft Technologies"
                  width={22}
                  height={22}
                  priority
                  className="object-contain"
                />
              </div>
              <div className="leading-none">
                <span
                  className="block font-extrabold text-white"
                  style={{ fontSize: "1rem", letterSpacing: "-0.02em" }}
                >
                  Zooft{" "}
                  <span
                    className="text-transparent bg-clip-text"
                    style={{
                      backgroundImage: "linear-gradient(90deg, #4ade80, #16a34a)",
                    }}
                  >
                    Technologies
                  </span>
                </span>
              </div>
            </Link>

            {/* ── Desktop nav ────────────────────────────────────────────── */}
            <nav
              className="hidden md:flex items-center gap-1"
              aria-label="Primary navigation"
            >
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="relative px-4 py-2 rounded-lg text-sm font-medium
                               transition-colors duration-200 group"
                    style={{ letterSpacing: "0.01em" }}
                  >
                    {/* Text colour */}
                    <span
                      className={`relative z-10 transition-colors duration-200 ${
                        active
                          ? "text-white"
                          : "text-gray-400 group-hover:text-white"
                      }`}
                    >
                      {link.label}
                    </span>

                    {/* Active background pill */}
                    {active && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 rounded-lg"
                        style={{
                          background: "rgba(22,163,74,0.15)",
                          border: "1px solid rgba(74,222,128,0.18)",
                        }}
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}

                    {/* Hover background */}
                    {!active && (
                      <span
                        className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100
                                   transition-opacity duration-200"
                        style={{ background: "rgba(255,255,255,0.05)" }}
                      />
                    )}

                    {/* Active bottom dot */}
                    {active && (
                      <motion.span
                        layoutId="nav-active-dot"
                        className="absolute -bottom-0.5 left-1/2 -translate-x-1/2
                                   w-1 h-1 rounded-full bg-green-500"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* ── Desktop CTA ─────────────────────────────────────────────── */}
            <div className="hidden md:flex items-center gap-3">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl
                           font-semibold text-sm text-white
                           shadow-md shadow-green-950/50
                           hover:shadow-green-800/40 hover:scale-[1.02]
                           transition-all duration-300"
                style={{
                  background: "linear-gradient(135deg, #16a34a 0%, #15803d 100%)",
                  letterSpacing: "0.02em",
                }}
              >
                Get Started
                <ArrowRight
                  size={14}
                  className="group-hover:translate-x-0.5 transition-transform duration-300"
                />
              </Link>
            </div>

            {/* ── Mobile hamburger ────────────────────────────────────────── */}
            <button
              className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg
                         border border-white/10 bg-white/5 text-gray-300
                         hover:text-white hover:border-white/20 hover:bg-white/10
                         transition-all duration-200"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={menuOpen ? "x" : "menu"}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  {menuOpen ? <X size={18} /> : <Menu size={18} />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile drawer ───────────────────────────────────────────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-40 bg-black/60"
              style={{ backdropFilter: "blur(4px)" }}
              onClick={() => setMenuOpen(false)}
            />

            {/* Drawer panel */}
            <motion.div
              key="drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 flex flex-col"
              style={{
                background: "rgba(6,13,6,0.97)",
                backdropFilter: "blur(20px)",
                borderLeft: "1px solid rgba(74,222,128,0.10)",
                boxShadow: "-16px 0 60px rgba(0,0,0,0.6)",
              }}
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-white/6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg border border-green-900/50 bg-green-500/8 flex items-center justify-center">
                    <Image
                      src="/favicon.ico"
                      alt="Zooft Technologies"
                      width={20}
                      height={20}
                      className="object-contain"
                    />
                  </div>
                  <span
                    className="font-extrabold text-white text-sm"
                    style={{ letterSpacing: "-0.01em" }}
                  >
                    Zooft Technologies
                  </span>
                </div>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="w-8 h-8 flex items-center justify-center rounded-lg
                             text-gray-500 hover:text-white hover:bg-white/8
                             transition-all duration-200"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Drawer links */}
              <nav className="flex flex-col flex-1 px-4 py-6 gap-1" aria-label="Mobile navigation">
                {navLinks.map((link, i) => {
                  const active = isActive(link.href);
                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05, duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center justify-between px-4 py-3 rounded-xl
                                   transition-all duration-200"
                        style={{
                          background: active
                            ? "rgba(22,163,74,0.12)"
                            : "transparent",
                          border: active
                            ? "1px solid rgba(74,222,128,0.15)"
                            : "1px solid transparent",
                        }}
                      >
                        <span
                          className={`text-sm font-medium ${
                            active ? "text-white" : "text-gray-400"
                          }`}
                          style={{ letterSpacing: "0.01em" }}
                        >
                          {link.label}
                        </span>
                        {active && (
                          <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                        )}
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              {/* Drawer footer CTA */}
              <div className="px-4 py-6 border-t border-white/6">
                <Link
                  href="/contact"
                  onClick={() => setMenuOpen(false)}
                  className="group flex items-center justify-center gap-2
                             w-full py-3.5 rounded-xl font-bold text-sm text-white
                             shadow-lg shadow-green-950/60 transition-all duration-300"
                  style={{
                    background: "linear-gradient(135deg, #16a34a 0%, #15803d 100%)",
                    letterSpacing: "0.03em",
                  }}
                >
                  Get Started
                  <ArrowRight
                    size={14}
                    className="group-hover:translate-x-0.5 transition-transform duration-300"
                  />
                </Link>
                <p
                  className="text-center text-[10px] text-gray-600 mt-3"
                  style={{ letterSpacing: "0.05em" }}
                >
                  Free initial consultation
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;