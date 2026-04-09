"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Mail, Clock } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";

const SERVICE_OPTIONS = [
  "Custom Software Development",
  "SaaS Product — AgricShield",
  "Insurance Technology Consulting",
  "Data & Research Services",
  "General Inquiry",
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    role: "",
    email: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate submit
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setSubmitted(true);
  };

  const inputClass =
    "w-full bg-bg-surface border border-border px-5 py-[14px] text-[15px] font-sans text-text-primary placeholder:text-text-muted focus:outline-none focus:border-brand-red transition-colors duration-200";

  return (
    <>
      {/* Hero */}
      <section className="relative pt-40 pb-[80px] bg-bg-primary overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-30 pointer-events-none" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <SectionLabel>[ Contact Us ]</SectionLabel>
          </motion.div>
          <motion.h1
            className="font-mono font-bold text-text-primary max-w-xl leading-[1.1] mt-2"
            style={{ fontSize: "clamp(32px, 4.5vw, 56px)" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            Let&apos;s build something together.
          </motion.h1>
          <motion.p
            className="text-text-secondary text-[17px] leading-relaxed max-w-lg mt-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
          >
            Whether you want a product demo, a project consultation, or just want to
            understand what InsureRTI can do for your organisation — we&apos;re ready to talk.
          </motion.p>
        </div>
      </section>

      {/* Form + Info */}
      <section className="py-[80px] pb-[120px] bg-bg-primary border-t border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Form */}
            <div className="lg:col-span-2">
              {submitted ? (
                <motion.div
                  className="border border-brand-red/30 bg-bg-surface p-12 text-center"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                >
                  <span className="font-mono text-brand-red text-[32px] font-bold block mb-4">✓</span>
                  <h2 className="font-mono font-bold text-text-primary text-[22px] mb-3">
                    Message received.
                  </h2>
                  <p className="text-text-secondary text-[16px] max-w-sm mx-auto">
                    We aim to respond to all inquiries within one business day. Look out for
                    a reply from our team.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  onSubmit={handleSubmit}
                  className="space-y-5"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.15 }}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-mono text-[11px] text-text-muted uppercase tracking-[0.12em] mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="John Adeyemi"
                        value={form.name}
                        onChange={handleChange}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[11px] text-text-muted uppercase tracking-[0.12em] mb-2">
                        Company *
                      </label>
                      <input
                        type="text"
                        name="company"
                        required
                        placeholder="AIICO Insurance"
                        value={form.company}
                        onChange={handleChange}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-mono text-[11px] text-text-muted uppercase tracking-[0.12em] mb-2">
                        Role / Title
                      </label>
                      <input
                        type="text"
                        name="role"
                        placeholder="Head of Technology"
                        value={form.role}
                        onChange={handleChange}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[11px] text-text-muted uppercase tracking-[0.12em] mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="john@aiico.com"
                        value={form.email}
                        onChange={handleChange}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] text-text-muted uppercase tracking-[0.12em] mb-2">
                      Service Interest
                    </label>
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className={`${inputClass} cursor-pointer`}
                      style={{ appearance: "none" }}
                    >
                      <option value="" disabled>Select a service...</option>
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-bg-surface">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] text-text-muted uppercase tracking-[0.12em] mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={6}
                      placeholder="Tell us about your project or what you're looking to achieve..."
                      value={form.message}
                      onChange={handleChange}
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="bg-brand-red text-white font-mono uppercase tracking-[0.05em] text-[13px] px-8 py-[14px] hover:bg-[#cc2d32] disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                  >
                    {loading ? "Sending..." : "Send Message"}
                  </button>
                </motion.form>
              )}
            </div>

            {/* Info sidebar */}
            <motion.div
              className="space-y-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.25 }}
            >
              <div>
                <p className="font-mono text-[11px] text-text-muted uppercase tracking-[0.15em] mb-6">
                  Company Info
                </p>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <Mail size={16} className="text-brand-red flex-shrink-0 mt-[2px]" />
                    <div>
                      <p className="font-mono text-[11px] text-text-muted uppercase tracking-[0.1em] mb-1">
                        Email
                      </p>
                      <p className="text-text-secondary text-[15px]">hello@insurerti.com</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <MapPin size={16} className="text-brand-red flex-shrink-0 mt-[2px]" />
                    <div>
                      <p className="font-mono text-[11px] text-text-muted uppercase tracking-[0.1em] mb-1">
                        Location
                      </p>
                      <p className="text-text-secondary text-[15px]">Lagos, Nigeria</p>
                      <p className="text-text-muted text-[14px]">West Africa</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Clock size={16} className="text-brand-red flex-shrink-0 mt-[2px]" />
                    <div>
                      <p className="font-mono text-[11px] text-text-muted uppercase tracking-[0.1em] mb-1">
                        Response Time
                      </p>
                      <p className="text-text-secondary text-[15px]">Within 1 business day</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-border pt-8">
                <p className="font-mono text-[11px] text-text-muted uppercase tracking-[0.15em] mb-4">
                  What happens next
                </p>
                <ul className="space-y-4">
                  {[
                    "We review your message and assign the right team member",
                    "You receive a personalised response — not a template",
                    "We schedule a discovery call at a time that works for you",
                  ].map((step, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="font-mono text-brand-red text-[11px] flex-shrink-0 mt-[2px]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-text-secondary text-[14px] leading-relaxed">
                        {step}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
