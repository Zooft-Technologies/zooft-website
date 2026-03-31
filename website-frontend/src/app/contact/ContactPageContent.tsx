"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Phone, Mail, MapPin, Globe, MessageCircle,
  Clock, Send, ArrowRight, CheckCircle2, AlertCircle,
  type LucideIcon,
} from "lucide-react";
import { EmailService } from "@/services/emailService";
import { ValidationService } from "@/utils/validation";
import { ContactFormData, FormState } from "@/types";
import { companyInfo } from "@/data/content";
import { fadeUp } from "@/lib/animations";

// ─── Shared decorations ───────────────────────────────────────────────────────
const DotGrid = () => (
  <div className="absolute inset-0 pointer-events-none opacity-[0.042]"
    style={{ backgroundImage: "radial-gradient(circle, #4ade80 1px, transparent 1px)", backgroundSize: "34px 34px" }} />
);

const Eyebrow = ({ label }: { label: string }) => (
  <div className="inline-flex items-center gap-3 mb-7 px-5 py-2 rounded-full border border-green-500/25 bg-green-500/10">
    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
    <span className="text-xs font-semibold text-green-400 uppercase" style={{ letterSpacing: "0.24em" }}>{label}</span>
  </div>
);

// Input styling — dark themed
const inputClass = (hasError: boolean) =>
  `h-12 rounded-xl text-white placeholder:text-gray-600 border text-sm transition-colors duration-200 focus-visible:ring-1 focus-visible:ring-green-500 focus-visible:ring-offset-0 ${
    hasError
      ? "border-red-500/60 bg-red-500/5 focus-visible:ring-red-500"
      : "border-green-900/50 focus-visible:border-green-600/60"
  }`;

const inputStyle = { background: "rgba(255,255,255,0.05)" };
const labelClass = "block text-xs font-semibold text-gray-400 mb-2 uppercase";
const labelStyle = { letterSpacing: "0.12em" };

export default function ContactPageContent() {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: "", email: "", phone: "", company: "",
    subject: "", message: "", inquiryType: "general",
  });

  const [formState, setFormState] = useState<FormState>({
    isSubmitting: false, errors: [], success: false,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFormState((prev) => ({ ...prev, errors: prev.errors.filter((err) => err.field !== name), success: false }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = ValidationService.validateContactForm(formData);
    if (validationErrors.length > 0) { setFormState((prev) => ({ ...prev, errors: validationErrors })); return; }
    setFormState((prev) => ({ ...prev, isSubmitting: true, errors: [] }));
    try {
      const result = await EmailService.sendContactForm(formData);
      if (result.success) {
        setFormState({ isSubmitting: false, errors: [], success: true });
        setFormData({ fullName: "", email: "", phone: "", company: "", subject: "", message: "", inquiryType: "general" });
      } else {
        setFormState((prev) => ({ ...prev, isSubmitting: false, errors: [{ field: "general", message: result.error || "Failed to send message" }] }));
      }
    } catch {
      setFormState((prev) => ({ ...prev, isSubmitting: false, errors: [{ field: "general", message: "An unexpected error occurred. Please try again." }] }));
    }
  };

  const getFieldError = (field: string) => formState.errors.find((e) => e.field === field)?.message;
  const handleFallbackContact = () => { window.location.href = EmailService.createMailtoLink(formData); };

  return (
    <>
      {/* ════════════════════════════════════════════════════════════════════
          1. HERO
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28"
        style={{ background: "linear-gradient(160deg, #060d06 0%, #0b150b 55%, #0e1a0e 100%)" }}
      >
        <DotGrid />
        <div className="absolute -top-48 -left-48 w-[620px] h-[620px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(22,163,74,0.11) 0%, transparent 60%)", filter: "blur(80px)" }} />
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(22,163,74,0.07) 0%, transparent 60%)", filter: "blur(70px)" }} />
        <motion.div className="absolute left-0 right-0 h-px pointer-events-none"
          style={{ background: "linear-gradient(to right, transparent, rgba(74,222,128,0.18), transparent)", top: "46%" }}
          animate={{ opacity: [0.2, 0.6, 0.2] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} />

        <div className="relative z-10 container mx-auto px-4 sm:px-6 text-center">
          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0}>
            <Eyebrow label="Let's Connect" />
          </motion.div>

          <motion.h1
            variants={fadeUp} initial="hidden" animate="visible" custom={1}
            className="font-extrabold text-white mb-6"
            style={{ fontSize: "clamp(2.4rem, 5.5vw, 4.4rem)", letterSpacing: "-0.03em", lineHeight: 1.06 }}
          >
            Get In{" "}
            <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #4ade80, #16a34a)" }}>
              Touch
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp} initial="hidden" animate="visible" custom={2}
            className="text-gray-400 max-w-2xl mx-auto mb-10"
            style={{ fontSize: "1.1rem", lineHeight: 1.88, wordSpacing: "0.03em" }}
          >
            Tell us about your project and we will get back to you within 24 hours.
            No pitch deck needed — just a conversation.
          </motion.p>

          {/* Quick contact chips */}
          <motion.div
            variants={fadeUp} initial="hidden" animate="visible" custom={3}
            className="flex flex-wrap justify-center gap-3"
          >
            {[
              { icon: MessageCircle, label: "WhatsApp", href: "https://wa.me/256773252651", ext: true },
              { icon: Mail,          label: "contact@zoofttechnologies.com", href: "mailto:contact@zoofttechnologies.com" },
              { icon: Phone,         label: "+256 773 252 651", href: "tel:+256773252651" },
            ].map(({ icon: Icon, label, href, ext }) => (
              <a key={label} href={href} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold text-white/75 border border-white/12 hover:border-green-500/50 hover:text-green-400 transition-all duration-200"
                style={{ background: "rgba(255,255,255,0.05)", backdropFilter: "blur(6px)", letterSpacing: "0.04em" }}>
                <Icon size={12} className="text-green-500" />
                {label}
              </a>
            ))}
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.6 }}>
          <span className="text-[9px] text-white/30 uppercase" style={{ letterSpacing: "0.2em" }}>Scroll</span>
          <motion.div className="w-px h-7 bg-gradient-to-b from-green-600/60 to-transparent"
            animate={{ scaleY: [0, 1, 0], originY: 0 }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }} />
        </motion.div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          2. CONTACT METHOD CARDS
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden py-16 md:py-20"
        style={{ background: "linear-gradient(180deg, #0e1a0e 0%, #0b150b 100%)" }}
      >
        <DotGrid />
        <div className="absolute top-0 left-0 right-0 h-px"
          style={{ background: "linear-gradient(to right, transparent, rgba(74,222,128,0.15), transparent)" }} />

        <div className="relative z-10 container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Phone,         label: "Call Us",    value: "+256 773 252 651", sub: "+256 709 105 749",              href: "tel:+256773252651",              description: "Speak directly with our team" },
              { icon: MessageCircle, label: "WhatsApp",   value: "+256 773 252 651",                                       href: "https://wa.me/256773252651",      description: "Quick messaging support",     ext: true },
              { icon: Mail,          label: "Email Us",   value: "contact@zoofttechnologies.com",                          href: "mailto:contact@zoofttechnologies.com", description: "We reply within 24 hours" },
              { icon: MapPin,        label: "Visit Us",   value: "Nakawa, Kampala, Uganda",                                                                         description: "Our office location" },
            ].map(({ icon: Icon, label, value, sub, href, description, ext }, index) => {
              const card = (
                <div className="group relative flex flex-col items-center text-center p-7 rounded-2xl overflow-hidden border border-green-900/50 hover:border-green-700/50 hover:shadow-[0_16px_40px_rgba(22,163,74,0.12)] transition-all duration-400 h-full"
                  style={{ background: "linear-gradient(145deg, rgba(14,22,14,0.98) 0%, rgba(8,14,8,1) 100%)" }}>
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-500/50 to-transparent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 border border-green-500/22 group-hover:border-green-500/40 group-hover:scale-110 transition-all duration-400"
                    style={{ background: "rgba(22,163,74,0.12)" }}>
                    <Icon className="h-5 w-5 text-green-400" strokeWidth={1.8} />
                  </div>
                  <h3 className="font-bold text-white mb-1 group-hover:text-green-100 transition-colors duration-300 text-sm" style={{ letterSpacing: "-0.01em" }}>{label}</h3>
                  <p className="text-gray-600 text-xs mb-3">{description}</p>
                  <p className="text-green-400 text-sm font-semibold" style={{ letterSpacing: "0.01em" }}>{value}</p>
                  {sub && <p className="text-green-400 text-sm font-semibold mt-0.5">{sub}</p>}
                  <div className="absolute bottom-0 left-6 right-6 h-px"
                    style={{ background: "linear-gradient(to right, transparent, rgba(74,222,128,0.12), transparent)" }} />
                </div>
              );
              return (
                <motion.div key={label} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} custom={index}>
                  {href ? (
                    <a href={href} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="block h-full" aria-label={`${label}: ${value}`}>{card}</a>
                  ) : card}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          3. FORM + SIDEBAR
      ════════════════════════════════════════════════════════════════════ */}
      <section
        aria-labelledby="contact-form-heading"
        className="relative overflow-hidden py-20 md:py-28"
        style={{ background: "linear-gradient(180deg, #060d06 0%, #0a140a 100%)" }}
      >
        <DotGrid />
        <div className="absolute top-1/2 right-0 w-[440px] h-[440px] rounded-full pointer-events-none -translate-y-1/2"
          style={{ background: "radial-gradient(circle, rgba(22,163,74,0.07) 0%, transparent 65%)", filter: "blur(60px)" }} />

        <div className="relative z-10 container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14">

            {/* ── Form ── */}
            <motion.div className="lg:col-span-3" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} custom={0}>
              <div className="relative rounded-3xl overflow-hidden border border-green-900/50"
                style={{ background: "linear-gradient(145deg, rgba(13,21,13,0.99) 0%, rgba(7,12,7,1) 100%)", boxShadow: "0 12px 60px rgba(0,0,0,0.50)" }}>
                <div className="h-0.5 w-full" style={{ background: "linear-gradient(to right, transparent, #16a34a, #4ade80, transparent)" }} />
                <div className="p-8 md:p-10">
                  <h2 id="contact-form-heading" className="font-extrabold text-white mb-2"
                    style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", letterSpacing: "-0.025em" }}>
                    Send Us a{" "}
                    <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #4ade80, #16a34a)" }}>Message</span>
                  </h2>
                  <p className="text-gray-500 text-sm mb-8">Fill in the form and our team will get back to you within 24 hours.</p>

                  {/* Success */}
                  <AnimatePresence>
                    {formState.success && (
                      <motion.div
                        className="rounded-2xl px-5 py-4 mb-6 flex items-start gap-3 border border-green-700/50"
                        style={{ background: "rgba(22,163,74,0.10)" }}
                        initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                      >
                        <CheckCircle2 size={18} className="text-green-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold text-green-400 text-sm">Message sent successfully!</p>
                          <p className="text-green-600 text-xs mt-0.5">Thank you for reaching out. We&apos;ll get back to you soon.</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* General error */}
                  <AnimatePresence>
                    {formState.errors.find((e) => e.field === "general") && (
                      <motion.div
                        className="rounded-2xl px-5 py-4 mb-6 flex items-start gap-3 border border-red-500/40"
                        style={{ background: "rgba(239,68,68,0.08)" }}
                        initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                      >
                        <AlertCircle size={18} className="text-red-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold text-red-400 text-sm">{getFieldError("general")}</p>
                          <button type="button" onClick={handleFallbackContact}
                            className="text-xs text-red-500 underline hover:no-underline mt-1">
                            Try email instead
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <form onSubmit={handleSubmit} className="space-y-5">

                    {/* Row 1: Name + Email */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="fullName" className={labelClass} style={labelStyle}>
                          Full Name <span className="text-red-400 normal-case">*</span>
                        </label>
                        <Input id="fullName" name="fullName" value={formData.fullName} onChange={handleInputChange}
                          className={inputClass(!!getFieldError("fullName"))} style={inputStyle} placeholder="Your full name" />
                        {getFieldError("fullName") && <p className="text-red-400 text-xs mt-1.5">{getFieldError("fullName")}</p>}
                      </div>
                      <div>
                        <label htmlFor="email" className={labelClass} style={labelStyle}>
                          Email Address <span className="text-red-400 normal-case">*</span>
                        </label>
                        <Input id="email" name="email" type="email" value={formData.email} onChange={handleInputChange}
                          className={inputClass(!!getFieldError("email"))} style={inputStyle} placeholder="you@example.com" />
                        {getFieldError("email") && <p className="text-red-400 text-xs mt-1.5">{getFieldError("email")}</p>}
                      </div>
                    </div>

                    {/* Row 2: Phone + Company */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="phone" className={labelClass} style={labelStyle}>
                          Phone Number <span className="text-red-400 normal-case">*</span>
                        </label>
                        <Input id="phone" name="phone" value={formData.phone} onChange={handleInputChange}
                          className={inputClass(!!getFieldError("phone"))} style={inputStyle} placeholder="+256 XXX XXX XXX" />
                        {getFieldError("phone") && <p className="text-red-400 text-xs mt-1.5">{getFieldError("phone")}</p>}
                      </div>
                      <div>
                        <label htmlFor="company" className={labelClass} style={labelStyle}>
                          Company <span className="text-gray-600 font-normal normal-case">(Optional)</span>
                        </label>
                        <Input id="company" name="company" value={formData.company} onChange={handleInputChange}
                          className={inputClass(false)} style={inputStyle} placeholder="Your company name" />
                      </div>
                    </div>

                    {/* Row 3: Inquiry type + Subject */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="inquiryType" className={labelClass} style={labelStyle}>Inquiry Type</label>
                        <select id="inquiryType" name="inquiryType" value={formData.inquiryType} onChange={handleInputChange}
                          className="w-full h-12 px-3 rounded-xl text-sm text-white border border-green-900/50 focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-transparent transition-colors duration-200"
                          style={{ background: "rgba(255,255,255,0.05)" }}>
                          <option value="general"  style={{ background: "#0b150b" }}>General Inquiry</option>
                          <option value="sales"    style={{ background: "#0b150b" }}>Project / Sales</option>
                          <option value="support"  style={{ background: "#0b150b" }}>Technical Support</option>
                          <option value="partnership" style={{ background: "#0b150b" }}>Partnership</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="subject" className={labelClass} style={labelStyle}>
                          Subject <span className="text-red-400 normal-case">*</span>
                        </label>
                        <Input id="subject" name="subject" value={formData.subject} onChange={handleInputChange}
                          className={inputClass(!!getFieldError("subject"))} style={inputStyle} placeholder="How can we help?" />
                        {getFieldError("subject") && <p className="text-red-400 text-xs mt-1.5">{getFieldError("subject")}</p>}
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="message" className={labelClass} style={labelStyle}>
                        Message <span className="text-red-400 normal-case">*</span>
                      </label>
                      <Textarea id="message" name="message" value={formData.message} onChange={handleInputChange}
                        className={`min-h-[140px] rounded-xl text-white placeholder:text-gray-600 border text-sm transition-colors duration-200 focus-visible:ring-1 focus-visible:ring-green-500 focus-visible:ring-offset-0 resize-none ${getFieldError("message") ? "border-red-500/60 bg-red-500/5" : "border-green-900/50 focus-visible:border-green-600/60"}`}
                        style={{ background: "rgba(255,255,255,0.05)" }}
                        placeholder="Tell us about your project, timeline, and any specific requirements..." />
                      {getFieldError("message") && <p className="text-red-400 text-xs mt-1.5">{getFieldError("message")}</p>}
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={formState.isSubmitting}
                      className="group w-full flex items-center justify-center gap-2.5 py-3.5 rounded-xl font-bold text-sm text-white shadow-lg shadow-green-900/50 hover:shadow-green-700/50 hover:scale-[1.01] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                      style={{ background: "linear-gradient(135deg, #16a34a 0%, #15803d 100%)", letterSpacing: "0.04em" }}
                    >
                      {formState.isSubmitting ? (
                        <>
                          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send size={15} className="group-hover:translate-x-0.5 transition-transform duration-300" />
                          Send Message
                        </>
                      )}
                    </button>
                  </form>
                </div>
              </div>
            </motion.div>

            {/* ── Sidebar ── */}
            <div className="lg:col-span-2 flex flex-col gap-5">

              {/* Contact info card */}
              <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} custom={1}
                className="relative rounded-2xl overflow-hidden border border-green-900/50"
                style={{ background: "linear-gradient(145deg, rgba(14,22,14,0.98) 0%, rgba(8,14,8,1) 100%)" }}>
                <div className="h-0.5 w-full" style={{ background: "linear-gradient(to right, transparent, #16a34a, #4ade80, transparent)" }} />
                <div className="p-7">
                  <h3 className="font-bold text-white mb-6" style={{ fontSize: "1.05rem", letterSpacing: "-0.01em" }}>Contact Information</h3>
                  <div className="flex flex-col gap-4">
                    {[
                      { icon: Phone,         label: "Phone",    value: "+256 773 252 651", sub: "+256 709 105 749",       href: "tel:+256773252651" },
                      { icon: MessageCircle, label: "WhatsApp", value: "+256 773 252 651",                                href: "https://wa.me/256773252651", ext: true },
                      { icon: Mail,          label: "Email",    value: companyInfo.contact.email,                         href: `mailto:${companyInfo.contact.email}` },
                      { icon: Globe,         label: "Website",  value: companyInfo.contact.website,                      href: `https://${companyInfo.contact.website}`, ext: true },
                      { icon: MapPin,        label: "Location", value: companyInfo.contact.address },
                    ].map((item) => {
                      const Icon = item.icon;
                      const content = (
                        <div className="group flex items-start gap-3.5 py-3.5 border-b border-white/5 last:border-0">
                          <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 border border-green-500/22 group-hover:border-green-500/40 group-hover:bg-green-500/15 transition-all duration-300"
                            style={{ background: "rgba(22,163,74,0.10)" }}>
                            <Icon size={14} className="text-green-400" strokeWidth={1.8} />
                          </div>
                          <div className="min-w-0">
                            <p className="text-[10px] font-bold uppercase text-gray-600 mb-0.5" style={{ letterSpacing: "0.16em" }}>{item.label}</p>
                            <p className="text-sm font-medium text-gray-300 group-hover:text-green-400 transition-colors duration-200 truncate">{item.value}</p>
                            {(item as any).sub && <p className="text-sm font-medium text-gray-300 mt-0.5">{(item as any).sub}</p>}
                          </div>
                        </div>
                      );
                      return item.href ? (
                        <a key={item.label} href={item.href} {...((item as any).ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{content}</a>
                      ) : <div key={item.label}>{content}</div>;
                    })}
                  </div>
                </div>
              </motion.div>

              {/* Business hours card */}
              <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} custom={2}
                className="relative rounded-2xl overflow-hidden border border-green-900/50"
                style={{ background: "linear-gradient(145deg, rgba(14,22,14,0.98) 0%, rgba(8,14,8,1) 100%)" }}>
                <div className="h-0.5 w-full" style={{ background: "linear-gradient(to right, transparent, #4ade80, #16a34a, transparent)" }} />
                <div className="p-7">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center border border-green-500/22"
                      style={{ background: "rgba(22,163,74,0.12)" }}>
                      <Clock size={14} className="text-green-400" strokeWidth={1.8} />
                    </div>
                    <h3 className="font-bold text-white" style={{ fontSize: "1.05rem", letterSpacing: "-0.01em" }}>Business Hours</h3>
                  </div>
                  <div className="flex flex-col gap-1">
                    {[
                      { day: "Monday – Friday", hours: "8:00 AM – 6:00 PM", open: true },
                      { day: "Saturday",        hours: "9:00 AM – 4:00 PM", open: true },
                      { day: "Sunday",          hours: "Closed",            open: false },
                    ].map(({ day, hours, open }) => (
                      <div key={day} className="flex justify-between items-center py-3 border-b border-white/5 last:border-0">
                        <span className="text-gray-400 text-sm">{day}</span>
                        <span className={`text-sm font-semibold ${open ? "text-green-400" : "text-gray-600"}`}>{hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* WhatsApp CTA card */}
              <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} custom={3}
                className="relative rounded-2xl overflow-hidden border border-green-900/50"
                style={{ background: "linear-gradient(145deg, rgba(14,22,14,0.98) 0%, rgba(8,14,8,1) 100%)" }}>
                <div className="p-7">
                  <h3 className="font-bold text-white mb-2" style={{ fontSize: "1rem", letterSpacing: "-0.01em" }}>Prefer a quick chat?</h3>
                  <p className="text-gray-500 text-sm mb-5" style={{ lineHeight: 1.75 }}>
                    Start a WhatsApp conversation and get a response in minutes during business hours.
                  </p>
                  <a
                    href="https://wa.me/256773252651"
                    target="_blank" rel="noopener noreferrer"
                    className="group flex items-center justify-center gap-2.5 w-full py-3.5 rounded-xl font-bold text-sm text-white transition-all duration-300 hover:scale-[1.01]"
                    style={{ background: "linear-gradient(135deg, #16a34a 0%, #128a34 100%)", letterSpacing: "0.03em", boxShadow: "0 4px 16px rgba(22,163,74,0.25)" }}
                  >
                    <MessageCircle size={15} className="group-hover:scale-110 transition-transform duration-300" />
                    Chat on WhatsApp
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          4. MAP / LOCATION
      ════════════════════════════════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden py-20 md:py-28"
        style={{ background: "linear-gradient(180deg, #0b150b 0%, #0e1a0e 100%)" }}
      >
        <DotGrid />
        <div className="absolute top-0 left-0 right-0 h-px"
          style={{ background: "linear-gradient(to right, transparent, rgba(74,222,128,0.15), transparent)" }} />

        <div className="relative z-10 container mx-auto px-4 sm:px-6">
          <motion.div className="text-center mb-12" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} custom={0}>
            <Eyebrow label="Our Location" />
            <h2 className="font-extrabold text-white mb-4"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.4rem)", letterSpacing: "-0.03em", lineHeight: 1.08 }}>
              Find Us in{" "}
              <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #4ade80, #16a34a)" }}>Kampala</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto" style={{ lineHeight: 1.85 }}>
              Visit our office in Nakawa, Kampala — or reach out online from anywhere in the world.
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} custom={1}
            className="rounded-3xl overflow-hidden border border-green-900/50"
            style={{ boxShadow: "0 16px 60px rgba(0,0,0,0.55)" }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15959.151093095697!2d32.61680544999999!3d0.3221164!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x177dbb0f5fdb0e1f%3A0x7de10f76e5f3e7d3!2sNakawa%2C%20Kampala!5e0!3m2!1sen!2sug!4v1700000000000!5m2!1sen!2sug"
              width="100%" height="400"
              style={{ border: 0, filter: "invert(90%) hue-rotate(155deg) saturate(0.6) brightness(0.85)" }}
              allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              title="Zooft Technologies Office Location — Nakawa, Kampala, Uganda"
              className="w-full block"
            />
          </motion.div>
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
            <Eyebrow label="Let's Work Together" />
          </motion.div>

          <motion.h2
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} custom={1}
            className="font-extrabold text-white mb-6"
            style={{ fontSize: "clamp(2rem, 5vw, 3.8rem)", letterSpacing: "-0.03em", lineHeight: 1.07 }}
          >
            Ready to Start Your{" "}
            <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #4ade80, #16a34a)" }}>
              Project?
            </span>
          </motion.h2>

          <motion.p
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} custom={2}
            className="text-gray-400 max-w-2xl mx-auto mb-12"
            style={{ fontSize: "1.1rem", lineHeight: 1.88, wordSpacing: "0.04em" }}
          >
            Whether you need custom software, a mobile app, or strategic IT guidance — our team is ready to help.
          </motion.p>

          <motion.div
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} custom={3}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-14"
          >
            <Link href="/services"
              className="group inline-flex items-center justify-center gap-3 px-9 py-4 rounded-xl font-bold text-sm text-white shadow-lg shadow-green-900/50 hover:shadow-green-700/50 hover:scale-[1.02] transition-all duration-300"
              style={{ background: "linear-gradient(135deg, #16a34a 0%, #15803d 100%)", letterSpacing: "0.03em" }}>
              Explore Our Services
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
            <Link href="/about"
              className="inline-flex items-center justify-center gap-3 px-9 py-4 rounded-xl font-bold text-sm text-white border border-white/20 bg-transparent hover:border-green-500/50 hover:bg-green-500/8 transition-all duration-300"
              style={{ letterSpacing: "0.03em" }}>
              Learn About Us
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