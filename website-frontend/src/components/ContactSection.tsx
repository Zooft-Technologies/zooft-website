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
import { fadeUp } from "@/lib/animations";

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

      <div className="relative z-10 container mx-auto px-4 sm:px-6 pt-24 pb-28">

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

        {/* ── Two-column layout ──────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">

          {/* ── LEFT: Contact form ────────────────────────────────────────── */}
          <motion.div
            ref={formRef}
            initial={{ opacity: 0, x: -50 }}
            animate={formVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative rounded-3xl overflow-hidden border border-green-900/50"
            style={{
              background:
                "linear-gradient(145deg, rgba(12,20,12,0.98) 0%, rgba(8,14,8,1) 100%)",
              boxShadow: "0 24px 80px rgba(0,0,0,0.5)",
            }}
          >
            {/* Form top accent bar */}
            <div
              className="h-0.5 w-full"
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

            <div className="relative p-8 md:p-10">
              <h3
                className="font-bold text-white mb-1"
                style={{
                  fontSize: "clamp(1.3rem, 2.5vw, 1.6rem)",
                  letterSpacing: "-0.02em",
                }}
              >
                Send Us a Message
              </h3>
              <p
                className="text-gray-500 mb-8 text-sm"
                style={{ lineHeight: 1.7 }}
              >
                Our team responds within 24 hours on business days.
              </p>

              <form className="space-y-5">
                {/* Row 1 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <FieldLabel htmlFor="contact-name">Full Name *</FieldLabel>
                    <Input
                      id="contact-name"
                      name="fullName"
                      placeholder="Your full name"
                      required
                      className="bg-white/5 border-green-900/60 text-white placeholder:text-gray-600
                                 focus:border-green-500/60 focus:ring-0 focus:bg-white/8
                                 transition-colors duration-300 rounded-xl h-11"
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
                                 transition-colors duration-300 rounded-xl h-11"
                    />
                  </div>
                </div>

                {/* Row 2 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <FieldLabel htmlFor="contact-phone">Phone Number</FieldLabel>
                    <Input
                      id="contact-phone"
                      name="phone"
                      placeholder="+256 XXX XXX XXX"
                      className="bg-white/5 border-green-900/60 text-white placeholder:text-gray-600
                                 focus:border-green-500/60 focus:ring-0 focus:bg-white/8
                                 transition-colors duration-300 rounded-xl h-11"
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
                                 transition-colors duration-300 rounded-xl h-11"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <FieldLabel htmlFor="contact-message">Message *</FieldLabel>
                  <Textarea
                    id="contact-message"
                    name="message"
                    placeholder="Tell us about your project or inquiry..."
                    required
                    className="bg-white/5 border-green-900/60 text-white placeholder:text-gray-600
                               focus:border-green-500/60 focus:ring-0 focus:bg-white/8
                               transition-colors duration-300 rounded-xl min-h-[130px] resize-none"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="group w-full flex items-center justify-center gap-3
                             py-4 rounded-xl font-bold text-sm text-white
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
                    size={15}
                    className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform duration-300"
                  />
                  SEND MESSAGE
                  <ArrowRight
                    size={15}
                    className="group-hover:translate-x-1 transition-transform duration-300"
                  />
                </button>
              </form>
            </div>
          </motion.div>

          {/* ── RIGHT: Info + Hours ───────────────────────────────────────── */}
          <div
            ref={infoRef}
            className="flex flex-col gap-6"
          >

            {/* Contact info card */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={infoVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-3xl overflow-hidden border border-green-900/50 flex-1"
              style={{
                background:
                  "linear-gradient(145deg, rgba(12,20,12,0.98) 0%, rgba(8,14,8,1) 100%)",
                boxShadow: "0 24px_80px rgba(0,0,0,0.5)",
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

              <div className="p-8 md:p-10">
                <h3
                  className="font-bold text-white mb-7"
                  style={{
                    fontSize: "clamp(1.2rem, 2.2vw, 1.5rem)",
                    letterSpacing: "-0.02em",
                  }}
                >
                  Contact Information
                </h3>

                <div className="space-y-4">
                  {contactDetails.map((item) => {
                    const Icon = item.icon;
                    const inner = (
                      <div className="group flex items-start gap-4 p-3 rounded-xl
                                      border border-transparent
                                      hover:border-green-900/60 hover:bg-green-500/5
                                      transition-all duration-300">
                        {/* Icon bubble */}
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0
                                     border border-green-500/20 bg-green-500/10
                                     group-hover:bg-green-500/20 group-hover:border-green-500/35
                                     transition-all duration-300"
                        >
                          <Icon size={16} className="text-green-400" strokeWidth={1.8} />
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

            {/* Business hours card */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={infoVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-3xl overflow-hidden border border-green-900/50"
              style={{
                background:
                  "linear-gradient(135deg, rgba(14,26,14,0.98) 0%, rgba(8,16,8,1) 100%)",
                boxShadow: "0 24px 80px rgba(0,0,0,0.45)",
              }}
            >
              {/* Top bar — slightly different direction for variety */}
              <div
                className="h-0.5 w-full"
                style={{
                  background:
                    "linear-gradient(to right, transparent, #4ade80, #16a34a, transparent)",
                }}
              />

              <div className="p-8 md:p-10">
                <div className="flex items-center gap-4 mb-7">
                  <div className="w-10 h-10 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                    <Clock size={16} className="text-green-400" strokeWidth={1.8} />
                  </div>
                  <h3
                    className="font-bold text-white"
                    style={{
                      fontSize: "clamp(1.2rem, 2.2vw, 1.5rem)",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    Business Hours
                  </h3>
                </div>

                <div className="space-y-1">
                  {hours.map((row, i) => (
                    <div
                      key={i}
                      className="flex justify-between items-center py-3 border-b border-white/6 last:border-0"
                    >
                      <span
                        className="text-sm text-gray-400"
                        style={{ letterSpacing: "0.01em" }}
                      >
                        {row.day}
                      </span>
                      <span
                        className={`text-sm font-semibold ${
                          row.open ? "text-green-400" : "text-gray-600"
                        }`}
                        style={{ letterSpacing: "0.01em" }}
                      >
                        {row.time}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Response time note */}
                <div
                  className="mt-6 flex items-center gap-3 px-4 py-3 rounded-xl
                             border border-green-900/50 bg-green-500/5"
                >
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse flex-shrink-0" />
                  <p className="text-xs text-gray-400" style={{ lineHeight: 1.6 }}>
                    We typically respond within{" "}
                    <span className="text-green-400 font-semibold">24 hours</span>{" "}
                    — often much sooner.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;