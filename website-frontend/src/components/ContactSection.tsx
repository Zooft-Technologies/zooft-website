"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Phone,
  Mail,
  MapPin,
  Globe,
  MessageCircle,
  Clock,
  Send,
  ArrowRight,
} from "lucide-react";
// (fadeUp removed — not used in this component)

// ─── Data ─────────────────────────────────────────────────────────────────────
const contactDetails = [
  {
    icon: Phone,
    label: "Call Us",
    value: "+256 773 252 651",
    secondaryValue: "+256 709 105 749",
    href: "tel:+256773252651",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "+256 773 252 651",
    href: "https://wa.me/256773252651",
    external: true,
  },
  {
    icon: Mail,
    label: "Email",
    value: "contact@zoofttechnologies.com",
    href: "mailto:contact@zoofttechnologies.com",
  },
  {
    icon: Globe,
    label: "Website",
    value: "www.zoofttechnologies.com",
    href: "https://www.zoofttechnologies.com",
    external: true,
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Nakawa, Kampala, Uganda",
  },
];

const hours = [
  { day: "Monday – Friday", time: "8:00 AM – 6:00 PM", open: true },
  { day: "Saturday",         time: "9:00 AM – 4:00 PM", open: true },
  { day: "Sunday",           time: "Closed",             open: false },
];

// ─── Label component ──────────────────────────────────────────────────────────
const FieldLabel = ({
  htmlFor,
  children,
}: {
  htmlFor: string;
  children: React.ReactNode;
}) => (
  <label
    htmlFor={htmlFor}
    className="block text-xs font-semibold text-gray-400 uppercase mb-2"
    style={{ letterSpacing: "0.14em" }}
  >
    {children}
  </label>
);

// ─── Section ──────────────────────────────────────────────────────────────────
const ContactSection = () => {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerVisible = useInView(headerRef, { once: true, amount: 0.4 });

  const formRef = useRef<HTMLDivElement>(null);
  const formVisible = useInView(formRef, { once: true, amount: 0.15 });

  const infoRef = useRef<HTMLDivElement>(null);
  const infoVisible = useInView(infoRef, { once: true, amount: 0.15 });

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, #071007 0%, #0b160b 45%, #0e1a0e 100%)",
      }}
    >
      {/* ── Background decoration ─────────────────────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        {/* Top-left orb */}
        <div
          className="absolute -top-48 -left-48 w-[560px] h-[560px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(22,163,74,0.10) 0%, transparent 65%)",
            filter: "blur(72px)",
          }}
        />
        {/* Bottom-right orb */}
        <div
          className="absolute -bottom-40 -right-40 w-[480px] h-[480px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(22,163,74,0.08) 0%, transparent 65%)",
            filter: "blur(64px)",
          }}
        />
        {/* Top hairline */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{
            background:
              "linear-gradient(to right, transparent, rgba(74,222,128,0.20), transparent)",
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
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 pt-24 pb-10">

        {/* ── Section header ────────────────────────────────────────────────── */}
        <div ref={headerRef} className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={headerVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-3 mb-7 px-5 py-2 rounded-full border border-green-500/25 bg-green-500/10"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span
              className="text-xs font-semibold text-green-400 uppercase"
              style={{ letterSpacing: "0.24em" }}
            >
              Contact Us
            </span>
          </motion.div>

          <motion.h2
            id="contact-heading"
            initial={{ opacity: 0, y: 24 }}
            animate={headerVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-extrabold text-white mb-5"
            style={{
              fontSize: "clamp(2rem, 4.8vw, 3.8rem)",
              letterSpacing: "-0.03em",
              lineHeight: 1.07,
            }}
          >
            Let&apos;s Build{" "}
            <span
              className="text-transparent bg-clip-text"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #4ade80 0%, #16a34a 100%)",
              }}
            >
              Something Great
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={headerVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="text-gray-400 max-w-xl mx-auto"
            style={{ lineHeight: 1.85, letterSpacing: "0.01em", wordSpacing: "0.04em" }}
          >
            Have a project in mind or need expert guidance? We&apos;d love to
            hear from you — let&apos;s turn your vision into reality.
          </motion.p>

          {/* Decorative rule */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={headerVisible ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="mt-8 flex items-center justify-center gap-2"
          >
            <span className="h-px w-10 bg-green-800" />
            <span className="w-1.5 h-1.5 rounded-full bg-green-600" />
            <span className="h-px w-4 bg-green-800/50" />
            <span className="w-1 h-1 rounded-full bg-green-900" />
            <span className="h-px w-10 bg-green-800" />
          </motion.div>
        </div>

        {/* ── Top row: Form + Contact Info side by side, equal height ───────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">

          {/* ── LEFT: Contact form ────────────────────────────────────────── */}
          <motion.div
            ref={formRef}
            initial={{ opacity: 0, x: -50 }}
            animate={formVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative rounded-3xl overflow-hidden border border-green-900/50 flex flex-col"
            style={{
              background:
                "linear-gradient(145deg, rgba(12,20,12,0.98) 0%, rgba(8,14,8,1) 100%)",
              boxShadow: "0 24px 80px rgba(0,0,0,0.5)",
            }}
          >
            {/* Form top accent bar */}
            <div
              className="h-0.5 w-full flex-shrink-0"
              style={{
                background:
                  "linear-gradient(to right, transparent, #16a34a, #4ade80, transparent)",
              }}
            />

            {/* Corner glow */}
            <div
              className="absolute -top-20 -right-20 w-56 h-56 rounded-full pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, rgba(22,163,74,0.12) 0%, transparent 70%)",
                filter: "blur(24px)",
              }}
            />

            <div className="relative p-7 md:p-9 flex flex-col flex-1">
              <h3
                className="font-bold text-white mb-1"
                style={{
                  fontSize: "clamp(1.2rem, 2.2vw, 1.45rem)",
                  letterSpacing: "-0.02em",
                }}
              >
                Send Us a Message
              </h3>
              <p className="text-gray-500 mb-6 text-sm" style={{ lineHeight: 1.6 }}>
                Our team responds within 24 hours on business days.
              </p>

              <form className="flex flex-col flex-1 gap-4">
                {/* Row 1 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <FieldLabel htmlFor="contact-name">Full Name *</FieldLabel>
                    <Input
                      id="contact-name"
                      name="fullName"
                      placeholder="Your full name"
                      required
                      className="bg-white/5 border-green-900/60 text-white placeholder:text-gray-600
                                 focus:border-green-500/60 focus:ring-0 focus:bg-white/8
                                 transition-colors duration-300 rounded-xl h-10"
                    />
                  </div>
                  <div>
                    <FieldLabel htmlFor="contact-email">Email Address *</FieldLabel>
                    <Input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      required
                      className="bg-white/5 border-green-900/60 text-white placeholder:text-gray-600
                                 focus:border-green-500/60 focus:ring-0 focus:bg-white/8
                                 transition-colors duration-300 rounded-xl h-10"
                    />
                  </div>
                </div>

                {/* Row 2 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <FieldLabel htmlFor="contact-phone">Phone Number</FieldLabel>
                    <Input
                      id="contact-phone"
                      name="phone"
                      placeholder="+256 XXX XXX XXX"
                      className="bg-white/5 border-green-900/60 text-white placeholder:text-gray-600
                                 focus:border-green-500/60 focus:ring-0 focus:bg-white/8
                                 transition-colors duration-300 rounded-xl h-10"
                    />
                  </div>
                  <div>
                    <FieldLabel htmlFor="contact-subject">Subject *</FieldLabel>
                    <Input
                      id="contact-subject"
                      name="subject"
                      placeholder="How can we help?"
                      required
                      className="bg-white/5 border-green-900/60 text-white placeholder:text-gray-600
                                 focus:border-green-500/60 focus:ring-0 focus:bg-white/8
                                 transition-colors duration-300 rounded-xl h-10"
                    />
                  </div>
                </div>

                {/* Message — flex-1 so it grows to fill remaining card height */}
                <div className="flex flex-col flex-1">
                  <FieldLabel htmlFor="contact-message">Message *</FieldLabel>
                  <Textarea
                    id="contact-message"
                    name="message"
                    placeholder="Tell us about your project or inquiry..."
                    required
                    className="bg-white/5 border-green-900/60 text-white placeholder:text-gray-600
                               focus:border-green-500/60 focus:ring-0 focus:bg-white/8
                               transition-colors duration-300 rounded-xl resize-none flex-1 min-h-[80px]"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="group w-full flex items-center justify-center gap-3
                             py-3.5 rounded-xl font-bold text-sm text-white
                             transition-all duration-300
                             hover:shadow-[0_8px_32px_rgba(22,163,74,0.35)]
                             hover:scale-[1.01] active:scale-[0.99]"
                  style={{
                    background:
                      "linear-gradient(135deg, #16a34a 0%, #15803d 100%)",
                    letterSpacing: "0.04em",
                  }}
                >
                  <Send
                    size={14}
                    className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform duration-300"
                  />
                  SEND MESSAGE
                  <ArrowRight
                    size={14}
                    className="group-hover:translate-x-1 transition-transform duration-300"
                  />
                </button>
              </form>
            </div>
          </motion.div>

          {/* ── RIGHT: Contact info ───────────────────────────────────────── */}
          <div ref={infoRef} className="flex flex-col">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={infoVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-3xl overflow-hidden border border-green-900/50 flex-1"
              style={{
                background:
                  "linear-gradient(145deg, rgba(12,20,12,0.98) 0%, rgba(8,14,8,1) 100%)",
                boxShadow: "0 24px 80px rgba(0,0,0,0.5)",
              }}
            >
              {/* Top bar */}
              <div
                className="h-0.5 w-full"
                style={{
                  background:
                    "linear-gradient(to right, transparent, #16a34a, #4ade80, transparent)",
                }}
              />

              <div className="p-7 md:p-9">
                <h3
                  className="font-bold text-white mb-6"
                  style={{
                    fontSize: "clamp(1.2rem, 2.2vw, 1.45rem)",
                    letterSpacing: "-0.02em",
                  }}
                >
                  Contact Information
                </h3>

                <div className="space-y-2">
                  {contactDetails.map((item) => {
                    const Icon = item.icon;
                    const inner = (
                      <div className="group flex items-start gap-3 p-3 rounded-xl
                                      border border-transparent
                                      hover:border-green-900/60 hover:bg-green-500/5
                                      transition-all duration-300">
                        <div
                          className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0
                                     border border-green-500/20 bg-green-500/10
                                     group-hover:bg-green-500/20 group-hover:border-green-500/35
                                     transition-all duration-300"
                        >
                          <Icon size={15} className="text-green-400" strokeWidth={1.8} />
                        </div>
                        <div>
                          <p
                            className="text-[10px] font-semibold text-gray-500 uppercase mb-0.5"
                            style={{ letterSpacing: "0.14em" }}
                          >
                            {item.label}
                          </p>
                          <p
                            className="text-sm font-medium text-gray-300 group-hover:text-green-300 transition-colors duration-300"
                            style={{ letterSpacing: "0.01em" }}
                          >
                            {item.value}
                          </p>
                          {item.secondaryValue && (
                            <p className="text-sm font-medium text-gray-300">
                              {item.secondaryValue}
                            </p>
                          )}
                        </div>
                      </div>
                    );

                    return item.href ? (
                      <a
                        key={item.label}
                        href={item.href}
                        {...(item.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="block"
                      >
                        {inner}
                      </a>
                    ) : (
                      <div key={item.label}>{inner}</div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* ── Full-width Business Hours bar below both cards ─────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={infoVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 relative rounded-3xl overflow-hidden border border-white/6"
          style={{
            background: "rgba(10,16,10,0.95)",
            boxShadow: "0 8px 40px rgba(0,0,0,0.35)",
          }}
        >
          {/* Top accent bar — very subtle */}
          <div
            className="h-px w-full"
            style={{
              background:
                "linear-gradient(to right, transparent, rgba(74,222,128,0.30), transparent)",
            }}
          />

          <div className="px-8 md:px-12 py-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-0">

              {/* Label column */}
              <div className="flex items-center gap-3 sm:w-52 flex-shrink-0">
                <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/8 flex items-center justify-center">
                  <Clock size={14} className="text-gray-400" strokeWidth={1.6} />
                </div>
                <span
                  className="text-xs font-semibold text-gray-500 uppercase"
                  style={{ letterSpacing: "0.2em" }}
                >
                  Business Hours
                </span>
              </div>

              {/* Divider */}
              <div className="hidden sm:block w-px h-12 bg-white/6 flex-shrink-0" />

              {/* Hours rows */}
              <div className="flex flex-col sm:flex-row sm:items-center flex-1 sm:divide-x divide-white/6">
                {hours.map((row, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between sm:flex-col sm:items-start
                               sm:px-8 py-2 sm:py-0 gap-1
                               border-b border-white/5 last:border-0 sm:border-0"
                  >
                    {/* Day */}
                    <span
                      className="text-xs font-medium text-gray-500"
                      style={{ letterSpacing: "0.03em" }}
                    >
                      {row.day}
                    </span>
                    {/* Time */}
                    <span
                      className={`text-sm font-semibold ${
                        row.open ? "text-gray-200" : "text-gray-600"
                      }`}
                      style={{ letterSpacing: "0.01em" }}
                    >
                      {row.time}
                    </span>
                  </div>
                ))}
              </div>

              {/* Divider */}
              <div className="hidden sm:block w-px h-12 bg-white/6 flex-shrink-0" />

              {/* Response badge */}
              <div className="hidden sm:flex items-center gap-2 sm:pl-8 flex-shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500/70 animate-pulse" />
                <span className="text-xs text-gray-500">
                  Replies in{" "}
                  <span className="text-gray-300 font-medium">~24h</span>
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;