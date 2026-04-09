"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, ArrowRight, Satellite, Eye, Zap, PawPrint, Smartphone, Building2 } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" } as const,
  transition: { duration: 0.55, ease: EASE, delay },
});

const CAPABILITIES = [
  {
    icon: Satellite,
    title: "Satellite Risk Scoring",
    items: [
      "0–100 risk score per GPS farm polygon",
      "5-year NDVI history from Sentinel-2",
      "ISRIC soil data + SRTM elevation",
      "XGBoost model on historical loss data",
      "Powers instant premium pricing",
    ],
  },
  {
    icon: Eye,
    title: "Computer Vision Damage Detection",
    items: [
      "CNN trained on NASA Harvest & EuroSAT",
      "Flood: uniform NDVI drop detection",
      "Drought: gradual edge-in NDVI decline",
      "Pest/locust: patchy irregular pattern",
      "No field assessor required",
    ],
  },
  {
    icon: Zap,
    title: "Parametric Payout Engine",
    items: [
      "Fully automated — zero human decision",
      "Formula: Sum Insured × Damage Coeff × Crop Weight",
      "Flutterwave / Paystack integration",
      "Mobile money disbursement < 48 hours",
      "Transparent, auditable payout trail",
    ],
  },
  {
    icon: PawPrint,
    title: "Livestock Insurance Extension",
    items: [
      "Cattle, goats, and poultry coverage",
      "Pasture NDVI monitoring",
      "Land surface temperature heat stress index",
      "Rainfall drought index triggers",
      "Based on IBLI methodology (East Africa)",
    ],
  },
  {
    icon: Smartphone,
    title: "USSD + Mobile-First Access",
    items: [
      "Farmer registration via USSD — no smartphone",
      "Africa's Talking API integration",
      "SMS notifications via Termii",
      "Policy status checks via USSD",
      "Designed for low-literacy remote users",
    ],
  },
  {
    icon: Building2,
    title: "White-Label Insurer SaaS",
    items: [
      "Fully branded farmer-facing interface",
      "Insurer admin dashboard",
      "REST API + webhook integrations",
      "Multi-product policy management",
      "NAICOM compliance reporting",
    ],
  },
];

const PRICING_TIERS = [
  {
    name: "Starter",
    badge: null,
    tagline: "Pilot programmes & single-state launches",
    price: "Pricing on request",
    features: [
      "Single-state deployment",
      "Up to 5,000 farm polygons",
      "Core NDVI monitoring",
      "Standard parametric payout engine",
      "Web admin dashboard",
      "Email support",
    ],
    cta: "Request Pricing",
    featured: false,
  },
  {
    name: "Growth",
    badge: "Most Popular",
    tagline: "Multi-state insurers scaling fast",
    price: "Pricing on request",
    features: [
      "Multi-state deployment",
      "Up to 50,000 farm polygons",
      "CNN damage classification",
      "Livestock insurance module",
      "White-label farmer dashboard",
      "API access + webhooks",
      "Priority support",
    ],
    cta: "Request Pricing",
    featured: true,
  },
  {
    name: "Enterprise",
    badge: null,
    tagline: "National scale · Reinsurers · Research partners",
    price: "Custom",
    features: [
      "Unlimited farm polygons",
      "Custom AI model training",
      "Dedicated infrastructure",
      "Research & data partnership",
      "SLA guarantee",
      "Reinsurance bordereaux export",
      "Regulatory reporting suite",
      "Dedicated account manager",
    ],
    cta: "Talk to Us",
    featured: false,
  },
];

export default function ProductsPage() {
  const [waitlistEmail, setWaitlistEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleWaitlist = (e: React.FormEvent) => {
    e.preventDefault();
    if (waitlistEmail) setSubmitted(true);
  };

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative pt-40 pb-[120px] bg-bg-primary overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-30 pointer-events-none" aria-hidden="true" />
        <div
          className="absolute top-0 right-0 w-[500px] h-[500px] pointer-events-none"
          style={{ background: "radial-gradient(ellipse at top right, rgba(229,54,59,0.06) 0%, transparent 70%)" }}
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <SectionLabel>[ Our Products ]</SectionLabel>
          </motion.div>
          <motion.h1
            className="font-mono font-bold text-text-primary max-w-2xl leading-[1.1] mt-2"
            style={{ fontSize: "clamp(32px, 4.5vw, 56px)" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            Research-driven software for the insurance industry.
          </motion.h1>
          <motion.p
            className="text-text-secondary text-[17px] leading-relaxed max-w-xl mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
          >
            Every InsureRTI product is built from deep industry research — not retrofitted from
            generic SaaS. Purpose-built for the African insurance market.
          </motion.p>
        </div>
      </section>

      {/* ── AgriShield — Product Introduction ────────────────── */}
      <section className="py-[120px] bg-bg-surface border-t border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            <motion.div {...fadeUp(0)}>
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <Badge>Flagship Product</Badge>
                <span className="flex items-center gap-1.5 font-mono text-[11px] text-text-muted">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-red animate-pulse" />
                  In Development · Beta Q3 2026
                </span>
              </div>

              <h2
                className="font-mono font-bold text-text-primary mb-3 leading-[1.0]"
                style={{ fontSize: "clamp(36px, 4vw, 52px)" }}
              >
                AgriShield
              </h2>
              <p className="font-mono text-text-secondary text-[18px] mb-8 leading-snug">
                Satellite-Powered Parametric Agricultural Insurance.
              </p>
              <p className="text-text-secondary text-[16px] leading-relaxed mb-6">
                AgriShield is a B2B SaaS platform sold to licensed Nigerian insurance companies.
                It uses ESA Copernicus satellite imagery and computer vision AI to detect crop
                damage automatically — replacing the traditional (and broken) field assessor model.
              </p>
              <p className="text-text-secondary text-[16px] leading-relaxed mb-10">
                When the AI confirms damage, a parametric payout formula executes automatically and
                the farmer receives payment in their mobile money wallet within 48 hours.
                No paperwork. No site visit. No 3-month wait.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button href="/products/agrishield" variant="primary">
                  Full Product Details
                </Button>
                <Button href="/products/agrishield#waitlist" variant="secondary">
                  Join Beta Waitlist
                </Button>
              </div>
            </motion.div>

            {/* Quick stats + key facts */}
            <motion.div className="space-y-0" {...fadeUp(0.15)}>
              {[
                { val: "<1%", label: "of Nigerian farmland is currently insured", context: "the market gap AgriShield addresses" },
                { val: "14M+", label: "smallholder farmers with zero financial protection", context: "the scale of the problem" },
                { val: "48hrs", label: "from satellite confirmation to mobile money payout", context: "vs. 3–6 months traditional" },
                { val: "0", label: "field assessors required in the payout chain", context: "fully automated end-to-end" },
              ].map((item, i) => (
                <motion.div
                  key={item.val}
                  className="flex gap-5 items-start border-t border-border pt-6 pb-6 last:border-b last:border-border group"
                  {...fadeUp(0.1 + i * 0.08)}
                >
                  <span className="font-mono font-bold text-brand-red flex-shrink-0 w-20 leading-none"
                    style={{ fontSize: "clamp(22px, 3vw, 32px)" }}>
                    {item.val}
                  </span>
                  <div>
                    <p className="text-text-primary text-[15px] mb-1">{item.label}</p>
                    <p className="font-mono text-text-muted text-[12px] uppercase tracking-[0.1em]">{item.context}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Capabilities Breakdown ───────────────────────────── */}
      <section className="py-[120px] bg-bg-primary border-t border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div {...fadeUp(0)} className="mb-16">
            <SectionLabel>[ Capabilities ]</SectionLabel>
            <h2
              className="font-mono font-bold text-text-primary max-w-lg mt-2"
              style={{ fontSize: "clamp(26px, 3.2vw, 40px)" }}
            >
              Six core capabilities. Zero compromises.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
            {CAPABILITIES.map((cap, i) => {
              const Icon = cap.icon;
              return (
                <motion.div
                  key={cap.title}
                  className="bg-bg-surface p-8 group transition-all duration-200 hover:bg-bg-elevated"
                  style={{ borderLeft: "2px solid transparent" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderLeftColor = "#e5363b";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderLeftColor = "transparent";
                  }}
                  {...fadeUp(i * 0.07)}
                >
                  <Icon size={20} className="text-text-muted group-hover:text-brand-red transition-colors duration-200 mb-5" />
                  <h3 className="font-mono font-semibold text-text-primary text-[16px] mb-4">{cap.title}</h3>
                  <ul className="space-y-2">
                    {cap.items.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <Check size={13} className="text-brand-red flex-shrink-0 mt-[3px]" />
                        <span className="text-text-secondary text-[14px] leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>

          <motion.div className="mt-10 flex justify-center" {...fadeUp(0.4)}>
            <Button href="/products/agrishield" variant="ghost">
              See full product documentation →
            </Button>
          </motion.div>
        </div>
      </section>

      {/* ── Pricing ──────────────────────────────────────────── */}
      <section className="py-[120px] bg-bg-surface border-t border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div {...fadeUp(0)} className="mb-16">
            <SectionLabel>[ Pricing ]</SectionLabel>
            <h2
              className="font-mono font-bold text-text-primary mt-2 mb-4"
              style={{ fontSize: "clamp(26px, 3.2vw, 40px)" }}
            >
              Plans for every stage of growth.
            </h2>
            <p className="text-text-secondary text-[15px] max-w-lg">
              B2B SaaS subscription. Sold to licensed insurance companies.
              Pricing is based on deployment scope and polygon volume.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
            {PRICING_TIERS.map((tier, i) => (
              <motion.div
                key={tier.name}
                className={`p-8 transition-all duration-200 relative ${
                  tier.featured ? "bg-bg-elevated" : "bg-bg-surface hover:bg-bg-elevated"
                }`}
                style={{ borderTop: tier.featured ? "2px solid #e5363b" : "2px solid transparent" }}
                {...fadeUp(i * 0.1)}
              >
                {tier.badge && (
                  <span
                    className="absolute top-0 right-6 -translate-y-1/2 font-mono text-[10px] uppercase tracking-[0.1em] text-brand-red px-3 py-1 border border-brand-red/30"
                    style={{ backgroundColor: "rgba(229,54,59,0.1)" }}
                  >
                    {tier.badge}
                  </span>
                )}
                <p className="font-mono text-[11px] text-text-muted uppercase tracking-[0.15em] mb-2">{tier.name}</p>
                <p className="font-mono font-bold text-text-primary text-[20px] mb-1">{tier.price}</p>
                <p className="text-text-muted text-[13px] mb-8 leading-relaxed">{tier.tagline}</p>
                <ul className="space-y-3 mb-10">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <Check size={14} className="text-brand-red flex-shrink-0 mt-[3px]" />
                      <span className="text-text-secondary text-[14px]">{f}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  href="/products/agrishield#waitlist"
                  variant={tier.featured ? "primary" : "secondary"}
                  className="w-full justify-center"
                >
                  {tier.cta} <ArrowRight size={14} />
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── More Products Coming Soon + Waitlist ─────────────── */}
      <section className="py-[120px] bg-bg-primary border-t border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-xl">
            <SectionLabel>[ Coming Soon ]</SectionLabel>
            <h2
              className="font-mono font-bold text-text-primary mb-6"
              style={{ fontSize: "clamp(26px, 3.2vw, 40px)" }}
            >
              More products in the pipeline.
            </h2>
            <p className="text-text-secondary text-[16px] leading-relaxed mb-10">
              We are actively researching and building the next generation of insurance
              technology products. Claims automation engines, reinsurance management
              platforms, and underwriting tools are in our roadmap. Join the list to
              hear first.
            </p>

            {submitted ? (
              <motion.div
                className="border border-brand-red/30 bg-bg-surface p-6"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <p className="font-mono text-brand-red text-[13px] uppercase tracking-[0.1em]">
                  You&apos;re on the list.
                </p>
                <p className="text-text-secondary text-[15px] mt-2">
                  We&apos;ll notify you when new products launch.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleWaitlist} className="flex gap-0 max-w-md">
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={waitlistEmail}
                  onChange={(e) => setWaitlistEmail(e.target.value)}
                  required
                  className="flex-1 bg-bg-surface border border-border border-r-0 px-5 py-[14px] text-[15px] font-sans text-text-primary placeholder:text-text-muted focus:outline-none focus:border-brand-red transition-colors"
                />
                <button
                  type="submit"
                  className="bg-brand-red text-white font-mono uppercase tracking-[0.05em] text-[12px] px-6 py-[14px] hover:bg-[#cc2d32] transition-colors flex-shrink-0 cursor-pointer"
                >
                  Join Waitlist
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
