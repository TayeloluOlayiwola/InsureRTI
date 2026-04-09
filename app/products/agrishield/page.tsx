"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Satellite,
  Eye,
  Zap,
  PawPrint,
  Smartphone,
  Building2,
  Building,
  Globe,
  Landmark,
  Layers,
  Check,
  ArrowRight,
  ChevronDown,
} from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import Button from "@/components/ui/Button";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" } as const,
  transition: { duration: 0.55, ease: EASE, delay },
});

// ─── Data ──────────────────────────────────────────────────────
const PROBLEM_STATS = [
  {
    stat: "<1%",
    title: "Insured farmland",
    desc: "Less than 1% of Nigerian agricultural land carries any form of insurance coverage.",
  },
  {
    stat: "3–6 months",
    title: "Claims wait time",
    desc: "Traditional field assessors take months to verify damage and process payments — if they ever arrive.",
  },
  {
    stat: "14M+",
    title: "Uninsured farmers",
    desc: "Over 14 million Nigerian smallholder farmers have zero financial protection against climate shocks.",
  },
];

const HOW_IT_WORKS = [
  {
    num: "01",
    title: "Farm Registration",
    desc: "Farmer draws a GPS farm boundary on the mobile app or registers via USSD — no smartphone required. The system prices the policy instantly using 5 years of satellite risk data.",
  },
  {
    num: "02",
    title: "Satellite Monitoring",
    desc: "ESA Copernicus Sentinel-2 satellite imagery is pulled every 5 days. NDVI (Normalized Difference Vegetation Index) is computed for every registered farm polygon automatically.",
  },
  {
    num: "03",
    title: "AI Damage Detection",
    desc: "A trained Convolutional Neural Network analyses the satellite image and classifies the damage type: flood, drought stress, or pest invasion. No human assessor. No site visit.",
  },
  {
    num: "04",
    title: "Parametric Payout",
    desc: "When damage is confirmed, the payout is calculated automatically — Payout = Sum Insured × Damage Coefficient — and sent to the farmer's mobile money wallet in under 48 hours.",
  },
];

const CAPABILITIES = [
  {
    icon: Satellite,
    title: "Satellite Risk Scoring",
    desc: "Before a policy is issued, AgriShield computes a 0–100 risk score for any GPS farm polygon using 5-year NDVI history, soil type, elevation data, and historical weather. Powered by an XGBoost model trained on historical agricultural loss data.",
  },
  {
    icon: Eye,
    title: "Computer Vision Damage Detection",
    desc: "A CNN trained on NASA Harvest and EuroSAT datasets analyses multispectral satellite bands to detect and classify damage. Flood leaves a uniform NDVI drop. Drought shows gradual edge-in decline. Pest damage is patchy and irregular.",
  },
  {
    icon: Zap,
    title: "Parametric Payout Engine",
    desc: "No adjuster. No paperwork. When the AI confirms damage, the formula executes automatically: Payout = Sum Insured × Damage Coefficient × Crop Weight. Disbursed via Flutterwave or Paystack to the farmer's mobile money wallet.",
  },
  {
    icon: PawPrint,
    title: "Livestock Insurance Extension",
    desc: "Beyond crops, AgriShield covers range-fed cattle, goats, and poultry using pasture NDVI monitoring and climate index triggers — land surface temperature for heat stress, rainfall index for drought. Based on IBLI methodology proven across East Africa.",
  },
  {
    icon: Smartphone,
    title: "USSD + Mobile-First Access",
    desc: "Farmers without smartphones can register, track their policy, and receive claim alerts via USSD. No internet required for core functions. SMS notifications via Termii. Designed for low-literacy users in remote agricultural communities.",
  },
  {
    icon: Building2,
    title: "White-Label Insurer SaaS",
    desc: "AgriShield is not sold to farmers — it is sold to insurers. Licensed Nigerian insurance companies get a fully white-label platform: branded farmer app, insurer admin dashboard, API access, webhook integrations, and multi-product policy management.",
  },
];

const WHO_ITS_FOR = [
  {
    icon: Building,
    title: "Insurance Companies",
    desc: "The 59 NAICOM-licensed Nigerian insurers looking to launch or scale agricultural insurance products without building the satellite and AI infrastructure themselves.",
  },
  {
    icon: Globe,
    title: "Reinsurers",
    desc: "Global and pan-African reinsurers — AXA, African Re, Swiss Re — seeking granular, data-driven risk models for African agricultural exposure.",
  },
  {
    icon: Landmark,
    title: "Development Finance Organisations",
    desc: "World Bank, USAID, GIZ, and similar institutions funding inclusive agricultural insurance programmes across West Africa.",
  },
  {
    icon: Layers,
    title: "AgriFinance & Embedded Insurance",
    desc: "Agricultural lending platforms and fintechs embedding insurance into farm loans, input financing, or savings products.",
  },
];

const TECH_STACK = [
  { category: "SATELLITE DATA", value: "ESA Copernicus Sentinel-2  (10m res · 5-day revisit)" },
  { category: "GEOSPATIAL", value: "Google Earth Engine · rasterio · shapely · PostGIS" },
  { category: "AI / ML", value: "PyTorch · XGBoost · U-Net · ResNet-50" },
  { category: "BACKEND", value: "FastAPI (Python) · PostgreSQL" },
  { category: "PAYMENTS", value: "Flutterwave API · Paystack API" },
  { category: "FARMER ACCESS", value: "React PWA · USSD via Africa's Talking" },
  { category: "ALERTS", value: "Termii SMS API" },
  { category: "WEATHER DATA", value: "Open-Meteo API  (historical + forecast)" },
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

// ─── Page ───────────────────────────────────────────────────────
export default function AgriShieldPage() {
  const [email, setEmail] = useState("");
  const [org, setOrg] = useState("");
  const [role, setRole] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleWaitlist = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    setLoading(false);
    setSubmitted(true);
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* ── SECTION 1: Hero ──────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col justify-center bg-bg-primary overflow-hidden">
        {/* Dot grid */}
        <div
          className="absolute inset-0 pointer-events-none opacity-40"
          style={{
            backgroundImage: "radial-gradient(circle, #2e2e2e 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
          aria-hidden="true"
        />
        {/* Red glow */}
        <div
          className="absolute top-0 right-0 w-[700px] h-[700px] pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at top right, rgba(229,54,59,0.07) 0%, transparent 65%)",
          }}
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 w-full pt-32 pb-24">
          {/* Section label */}
          <motion.p
            className="font-mono text-[12px] text-brand-red uppercase tracking-[0.15em] mb-8"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            [ InsureRTI — Product ]
          </motion.p>

          {/* Status bar */}
          <motion.div
            className="flex flex-wrap items-center gap-x-6 gap-y-2 mb-10"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.08 }}
          >
            <span className="flex items-center gap-2 font-mono text-[12px] text-text-muted">
              <span className="font-mono text-text-muted">STATUS:</span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-red animate-pulse" />
                <span className="text-brand-red">IN DEVELOPMENT</span>
              </span>
            </span>
            <span className="text-border font-mono text-[12px]">/</span>
            <span className="font-mono text-[12px] text-text-muted">
              BETA TARGET:{" "}
              <span className="text-text-secondary">Q3 2026</span>
            </span>
            <span className="text-border font-mono text-[12px]">/</span>
            <span className="font-mono text-[12px] text-text-muted">
              VERSION:{" "}
              <span className="text-text-secondary">0.9.0-alpha</span>
            </span>
          </motion.div>

          {/* Product name */}
          <motion.h1
            className="font-mono font-bold text-text-primary leading-[1.0] mb-5"
            style={{ fontSize: "clamp(48px, 7vw, 80px)" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.15 }}
          >
            AgriShield
          </motion.h1>

          {/* Subheading */}
          <motion.p
            className="font-mono text-text-secondary mb-8 leading-snug"
            style={{ fontSize: "clamp(18px, 2.5vw, 28px)" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.22 }}
          >
            Satellite-Powered Parametric Agricultural Insurance.
          </motion.p>

          {/* Body */}
          <motion.p
            className="text-text-secondary text-[18px] leading-relaxed max-w-[540px] mb-12 font-sans"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.3 }}
          >
            The first AI-driven crop and livestock insurance platform purpose-built for
            Africa. Automated damage detection using satellite imagery and computer vision.
            No field assessors. Parametric payouts to mobile money in under 48 hours.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.38 }}
          >
            <button
              onClick={() => scrollTo("waitlist")}
              className="inline-flex items-center justify-center gap-2 bg-brand-red text-white font-mono uppercase tracking-[0.05em] text-[13px] px-7 py-[14px] hover:bg-[#cc2d32] transition-colors duration-200 cursor-pointer"
            >
              Join the Waitlist
            </button>
            <button
              onClick={() => scrollTo("how-it-works")}
              className="inline-flex items-center justify-center gap-2 bg-transparent text-brand-red border border-brand-red font-mono uppercase tracking-[0.05em] text-[13px] px-7 py-[14px] hover:bg-brand-red hover:text-white transition-all duration-200 cursor-pointer"
            >
              See How It Works
            </button>
          </motion.div>

          {/* Scroll hint */}
          <motion.div
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            aria-hidden="true"
          >
            <span className="font-mono text-[10px] text-text-muted uppercase tracking-[0.15em]">
              Scroll
            </span>
            <ChevronDown size={14} className="text-text-muted animate-bounce" />
          </motion.div>
        </div>
      </section>

      {/* ── SECTION 2: The Problem ───────────────────────────── */}
      <section className="py-[120px] bg-bg-surface border-t border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div {...fadeUp(0)}>
            <SectionLabel>[ The Problem ]</SectionLabel>
            <h2
              className="font-mono font-bold text-text-primary max-w-xl mt-2 mb-16"
              style={{ fontSize: "clamp(28px, 3.5vw, 44px)" }}
            >
              Nigerian farmers are completely exposed.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border mb-12">
            {PROBLEM_STATS.map((item, i) => (
              <motion.div
                key={item.title}
                className="bg-bg-surface p-8 group transition-all duration-200 hover:bg-bg-elevated"
                style={{ borderLeft: "2px solid transparent" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderLeftColor = "#e5363b";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderLeftColor = "transparent";
                }}
                {...fadeUp(i * 0.1)}
              >
                <span
                  className="font-mono font-bold text-brand-red block leading-none mb-4"
                  style={{ fontSize: "clamp(36px, 4.5vw, 56px)" }}
                >
                  {item.stat}
                </span>
                <h3 className="font-mono font-semibold text-text-primary text-[17px] mb-3">
                  {item.title}
                </h3>
                <p className="text-text-secondary text-[15px] leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.p
            className="font-sans text-text-secondary text-[16px] italic"
            {...fadeUp(0.35)}
          >
            When floods, droughts, and pests hit — farmers lose everything with no recourse.
          </motion.p>
        </div>
      </section>

      {/* ── SECTION 3: How It Works ──────────────────────────── */}
      <section
        id="how-it-works"
        className="py-[120px] bg-bg-primary border-t border-border"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div {...fadeUp(0)}>
            <SectionLabel>[ How It Works ]</SectionLabel>
            <h2
              className="font-mono font-bold text-text-primary max-w-xl mt-2 mb-16"
              style={{ fontSize: "clamp(28px, 3.5vw, 44px)" }}
            >
              Four steps. No assessor. 48-hour payout.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0">
            {HOW_IT_WORKS.map((step, i) => (
              <motion.div
                key={step.num}
                className="border-t-2 border-brand-red pt-8 pr-0 lg:pr-8 pb-8 group"
                {...fadeUp(i * 0.1)}
              >
                <span className="font-mono font-bold text-brand-red text-[40px] leading-none block mb-6">
                  {step.num}
                </span>
                <h3 className="font-mono font-semibold text-text-primary text-[16px] mb-4 leading-snug">
                  {step.title}
                </h3>
                <p className="text-text-secondary text-[15px] leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Formula callout */}
          <motion.div
            className="mt-16 border border-border bg-bg-surface p-6 max-w-2xl"
            {...fadeUp(0.4)}
          >
            <p className="font-mono text-[11px] text-text-muted uppercase tracking-[0.15em] mb-3">
              Payout Formula
            </p>
            <p className="font-mono text-text-primary text-[17px] tracking-wide">
              Payout{" "}
              <span className="text-brand-red">=</span>{" "}
              Sum Insured{" "}
              <span className="text-brand-red">×</span>{" "}
              Damage Coefficient{" "}
              <span className="text-brand-red">×</span>{" "}
              Crop Weight
            </p>
            <p className="text-text-muted text-[13px] font-sans mt-3">
              Fully transparent. Fully automated. No human decision in the payout chain.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── SECTION 4: Capabilities ──────────────────────────── */}
      <section className="py-[120px] bg-bg-surface border-t border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div {...fadeUp(0)}>
            <SectionLabel>[ Capabilities ]</SectionLabel>
            <h2
              className="font-mono font-bold text-text-primary max-w-lg mt-2 mb-16"
              style={{ fontSize: "clamp(28px, 3.5vw, 44px)" }}
            >
              What AgriShield can do.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
            {CAPABILITIES.map((cap, i) => {
              const Icon = cap.icon;
              return (
                <motion.div
                  key={cap.title}
                  className="bg-bg-surface p-8 group transition-all duration-200 hover:bg-bg-elevated cursor-default"
                  style={{ borderLeft: "2px solid transparent" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderLeftColor = "#e5363b";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderLeftColor = "transparent";
                  }}
                  {...fadeUp(i * 0.07)}
                >
                  <Icon
                    size={22}
                    className="text-text-muted group-hover:text-brand-red transition-colors duration-200 mb-5"
                  />
                  <h3 className="font-mono font-semibold text-text-primary text-[16px] mb-3 leading-snug">
                    {cap.title}
                  </h3>
                  <p className="text-text-secondary text-[15px] leading-relaxed">{cap.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── SECTION 5: Who It's For ──────────────────────────── */}
      <section className="py-[120px] bg-bg-primary border-t border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div {...fadeUp(0)}>
            <SectionLabel>[ Who It&apos;s For ]</SectionLabel>
            <h2
              className="font-mono font-bold text-text-primary max-w-xl mt-2 mb-16"
              style={{ fontSize: "clamp(28px, 3.5vw, 44px)" }}
            >
              Built for the insurance industry. Deployed for farmers.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-border">
            {WHO_ITS_FOR.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  className="bg-bg-surface p-8 group transition-all duration-200 hover:bg-bg-elevated cursor-default"
                  style={{ borderLeft: "2px solid transparent" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderLeftColor = "#e5363b";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderLeftColor = "transparent";
                  }}
                  {...fadeUp(i * 0.1)}
                >
                  <Icon
                    size={22}
                    className="text-text-muted group-hover:text-brand-red transition-colors duration-200 mb-5"
                  />
                  <h3 className="font-mono font-semibold text-text-primary text-[17px] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-text-secondary text-[15px] leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── SECTION 6: Technology Stack ─────────────────────── */}
      <section className="py-[120px] bg-bg-surface border-t border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div {...fadeUp(0)}>
            <SectionLabel>[ Technology ]</SectionLabel>
            <h2
              className="font-mono font-bold text-text-primary max-w-lg mt-2 mb-6"
              style={{ fontSize: "clamp(28px, 3.5vw, 44px)" }}
            >
              Built on proven, open infrastructure.
            </h2>
            <p className="text-text-secondary text-[16px] leading-relaxed max-w-2xl mb-16">
              AgriShield uses a best-in-class open data and AI stack. Satellite data is free
              from ESA&apos;s Copernicus programme. Weather data from Open-Meteo. AI models trained
              on globally available crop damage datasets. No proprietary data lock-in.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Terminal card */}
            <motion.div
              className="border border-border bg-bg-primary"
              {...fadeUp(0.1)}
            >
              {/* Terminal title bar */}
              <div className="flex items-center gap-2 px-5 py-3 border-b border-border">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                <span className="font-mono text-[12px] text-text-muted ml-3 tracking-wide">
                  agrishield — tech stack
                </span>
              </div>
              {/* Stack lines */}
              <div className="p-6 space-y-3">
                {TECH_STACK.map((item, i) => (
                  <motion.div
                    key={item.category}
                    className="flex gap-4 items-start"
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.05, duration: 0.4 }}
                  >
                    <span className="font-mono text-brand-red text-[12px] flex-shrink-0 mt-[1px]">
                      &gt;
                    </span>
                    <div className="flex flex-col sm:flex-row sm:gap-3">
                      <span className="font-mono text-[11px] text-text-muted uppercase tracking-[0.1em] w-36 flex-shrink-0">
                        {item.category}
                      </span>
                      <span className="font-mono text-[13px] text-text-secondary">
                        {item.value}
                      </span>
                    </div>
                  </motion.div>
                ))}
                <div className="pt-3 border-t border-border flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#28c840] animate-pulse" />
                  <span className="font-mono text-[11px] text-text-muted tracking-wide">
                    stack confirmed · open-source core
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Key tech claims */}
            <motion.div className="space-y-5" {...fadeUp(0.2)}>
              {[
                {
                  num: "10m",
                  label: "Satellite resolution",
                  detail:
                    "Sentinel-2 provides 10-metre resolution imagery — fine enough to detect damage on a 1-hectare smallholder farm polygon.",
                },
                {
                  num: "5-day",
                  label: "Revisit cycle",
                  detail:
                    "Every registered farm polygon is re-assessed automatically every 5 days. No scheduling. No manual triggers.",
                },
                {
                  num: "48hrs",
                  label: "Payout speed",
                  detail:
                    "From satellite damage confirmation to mobile money disbursement — fully automated, fully auditable.",
                },
                {
                  num: "0",
                  label: "Field assessors required",
                  detail:
                    "The entire damage detection and payout chain is automated. No humans in the loss verification loop.",
                },
              ].map((item, i) => (
                <div
                  key={item.label}
                  className="flex gap-5 items-start border-b border-border pb-5 last:border-0 last:pb-0"
                >
                  <span className="font-mono font-bold text-brand-red text-[26px] leading-none flex-shrink-0 w-16">
                    {item.num}
                  </span>
                  <div>
                    <p className="font-mono text-text-primary text-[14px] mb-1">{item.label}</p>
                    <p className="text-text-secondary text-[14px] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── SECTION 7: Pricing ───────────────────────────────── */}
      <section className="py-[120px] bg-bg-primary border-t border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div {...fadeUp(0)}>
            <SectionLabel>[ Pricing ]</SectionLabel>
            <h2
              className="font-mono font-bold text-text-primary mt-2 mb-4"
              style={{ fontSize: "clamp(28px, 3.5vw, 44px)" }}
            >
              Plans for every stage of growth.
            </h2>
            <p className="text-text-secondary text-[16px] mb-16 max-w-xl">
              B2B SaaS subscription model. Sold to licensed insurance companies — not to farmers.
              Contact us for pricing tailored to your portfolio size and deployment scope.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
            {PRICING_TIERS.map((tier, i) => (
              <motion.div
                key={tier.name}
                className={`p-8 relative transition-all duration-200 ${
                  tier.featured
                    ? "bg-bg-elevated"
                    : "bg-bg-surface hover:bg-bg-elevated"
                }`}
                style={{
                  borderTop: tier.featured ? "2px solid #e5363b" : "2px solid transparent",
                }}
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

                <p className="font-mono text-[11px] text-text-muted uppercase tracking-[0.15em] mb-2">
                  {tier.name}
                </p>
                <p className="font-mono font-bold text-text-primary text-[22px] mb-1">
                  {tier.price}
                </p>
                <p className="text-text-muted text-[13px] mb-8 leading-relaxed">{tier.tagline}</p>

                <ul className="space-y-3 mb-10">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <Check size={14} className="text-brand-red flex-shrink-0 mt-[3px]" />
                      <span className="text-text-secondary text-[14px] leading-relaxed">{f}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => scrollTo("waitlist")}
                  className={`w-full flex items-center justify-center gap-2 font-mono uppercase tracking-[0.05em] text-[12px] px-6 py-[14px] transition-all duration-200 cursor-pointer ${
                    tier.featured
                      ? "bg-brand-red text-white hover:bg-[#cc2d32] border border-brand-red"
                      : "bg-transparent text-brand-red border border-brand-red hover:bg-brand-red hover:text-white"
                  }`}
                >
                  {tier.cta} <ArrowRight size={13} />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 8: Beta Waitlist ─────────────────────────── */}
      <section
        id="waitlist"
        className="py-[120px] bg-bg-surface border-t border-border"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            {/* Left */}
            <motion.div {...fadeUp(0)}>
              <SectionLabel>[ Beta Programme ]</SectionLabel>
              <h2
                className="font-mono font-bold text-text-primary mt-2 mb-6"
                style={{ fontSize: "clamp(28px, 3.5vw, 44px)" }}
              >
                Join the beta waitlist.
              </h2>
              <p className="text-text-secondary text-[16px] leading-relaxed mb-8 max-w-md">
                AgriShield is targeting its first beta deployments in Q3 2026 with a small
                cohort of Nigerian insurance companies. If you are a licensed insurer,
                reinsurer, or development finance institution interested in being part of the
                first cohort, register your interest below.
              </p>
              <div className="space-y-4">
                {[
                  "Early access before public launch",
                  "Co-development input on product features",
                  "Preferential pricing locked at pilot rates",
                  "Dedicated onboarding and integration support",
                ].map((b) => (
                  <div key={b} className="flex items-start gap-3">
                    <Check size={14} className="text-brand-red flex-shrink-0 mt-[3px]" />
                    <span className="text-text-secondary text-[15px]">{b}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right — form */}
            <motion.div {...fadeUp(0.15)}>
              {submitted ? (
                <motion.div
                  className="border border-brand-red/30 bg-bg-elevated p-10 h-full flex flex-col items-center justify-center text-center"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                >
                  <span className="font-mono text-brand-red text-[40px] font-bold block mb-4">
                    ✓
                  </span>
                  <h3 className="font-mono font-bold text-text-primary text-[20px] mb-3">
                    You&apos;re on the list.
                  </h3>
                  <p className="text-text-secondary text-[15px] max-w-xs leading-relaxed">
                    We&apos;ll be in touch as we approach the beta launch. Thank you for your
                    interest in AgriShield.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleWaitlist} className="space-y-4">
                  <div>
                    <label className="block font-mono text-[11px] text-text-muted uppercase tracking-[0.12em] mb-2">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="you@yourinsurer.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-bg-elevated border border-border px-5 py-[14px] text-[15px] font-sans text-text-primary placeholder:text-text-muted focus:outline-none focus:border-brand-red transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[11px] text-text-muted uppercase tracking-[0.12em] mb-2">
                      Organisation *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="AIICO Insurance"
                      value={org}
                      onChange={(e) => setOrg(e.target.value)}
                      className="w-full bg-bg-elevated border border-border px-5 py-[14px] text-[15px] font-sans text-text-primary placeholder:text-text-muted focus:outline-none focus:border-brand-red transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[11px] text-text-muted uppercase tracking-[0.12em] mb-2">
                      Your Role
                    </label>
                    <input
                      type="text"
                      placeholder="Head of Technology"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full bg-bg-elevated border border-border px-5 py-[14px] text-[15px] font-sans text-text-primary placeholder:text-text-muted focus:outline-none focus:border-brand-red transition-colors"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-brand-red text-white font-mono uppercase tracking-[0.05em] text-[13px] py-[14px] hover:bg-[#cc2d32] disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 cursor-pointer mt-2"
                  >
                    {loading ? "Registering..." : "Register Interest"}
                  </button>
                  <p className="font-mono text-[11px] text-text-muted text-center mt-2 tracking-wide">
                    Beta cohort · Q3 2026 · Limited spots
                  </p>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Footer CTA ───────────────────────────────────────── */}
      <section className="py-[80px] bg-bg-primary border-t border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
          <div>
            <p className="font-mono text-[12px] text-text-muted uppercase tracking-[0.15em] mb-2">
              InsureRTI
            </p>
            <p
              className="font-mono font-bold text-text-primary"
              style={{ fontSize: "clamp(20px, 2.5vw, 28px)" }}
            >
              Questions? Let&apos;s talk.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Button href="/contact" variant="primary">
              Contact Us
            </Button>
            <Button href="/products" variant="secondary">
              All Products
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
