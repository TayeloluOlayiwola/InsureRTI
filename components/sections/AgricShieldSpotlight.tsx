"use client";

import { motion } from "framer-motion";
import { Satellite, Zap, Smartphone, Building2 } from "lucide-react";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const QUICK_FEATURES = [
  { icon: Satellite, label: "Satellite Risk Scoring", num: "01" },
  { icon: Zap, label: "Parametric Payout Engine", num: "02" },
  { icon: Smartphone, label: "USSD + Mobile-First Access", num: "03" },
  { icon: Building2, label: "White-Label Insurer SaaS", num: "04" },
];

export default function AgricShieldSpotlight() {
  return (
    <section className="bg-bg-surface border-t border-b border-border py-[120px]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

          {/* Left — product narrative */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            {/* Status + badge row */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <Badge>[ Featured Product ]</Badge>
              <span className="flex items-center gap-1.5 font-mono text-[11px] text-text-muted">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-red animate-pulse" />
                In Development · Beta Q3 2026
              </span>
            </div>

            <h2
              className="font-mono font-bold text-text-primary mb-3 leading-[1.0]"
              style={{ fontSize: "clamp(36px, 4.5vw, 56px)" }}
            >
              AgriShield
            </h2>

            <p
              className="font-mono text-text-secondary mb-8 leading-snug"
              style={{ fontSize: "clamp(15px, 1.8vw, 20px)" }}
            >
              Satellite-Powered Parametric Agricultural Insurance.
            </p>

            <p className="text-text-secondary text-[16px] leading-relaxed mb-6 max-w-md">
              The first AI-driven crop and livestock insurance platform built for Africa.
              AgriShield uses ESA satellite imagery and computer vision to detect farm
              damage automatically — no field assessors, no 3-month claims wait.
            </p>

            <p className="text-text-secondary text-[16px] leading-relaxed mb-10 max-w-md">
              Sold as white-label B2B SaaS to Nigerian insurance companies. Parametric
              payouts reach the farmer&apos;s mobile money wallet in under 48 hours.
            </p>

            <div className="flex flex-wrap gap-3">
              <Button href="/products/agrishield" variant="primary">
                Explore AgriShield
              </Button>
              <Button href="/products/agrishield#waitlist" variant="secondary">
                Join Beta Waitlist
              </Button>
            </div>
          </motion.div>

          {/* Right — terminal card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
          >
            <div className="border border-border bg-bg-elevated">
              {/* Terminal bar */}
              <div className="flex items-center gap-2 px-5 py-3 border-b border-border">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                <span className="font-mono text-[12px] text-text-muted ml-3 tracking-wide">
                  agrishield — how it works
                </span>
              </div>

              {/* 4-step flow */}
              <div className="p-6 space-y-0">
                {[
                  { num: "01", step: "Farm Registration", detail: "GPS boundary drawn on app or via USSD. Policy priced instantly." },
                  { num: "02", step: "Satellite Monitoring", detail: "Sentinel-2 imagery pulled every 5 days. NDVI computed per farm polygon." },
                  { num: "03", step: "AI Damage Detection", detail: "CNN classifies flood · drought · pest damage. No assessor." },
                  { num: "04", step: "Parametric Payout", detail: "Formula executes automatically. Mobile money in < 48 hours." },
                ].map((item, i) => (
                  <motion.div
                    key={item.num}
                    className="flex gap-4 items-start py-4 border-b border-border last:border-0 group"
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.08, duration: 0.4 }}
                  >
                    <span className="font-mono text-brand-red text-[11px] flex-shrink-0 mt-[2px] w-6">
                      {item.num}
                    </span>
                    <div>
                      <p className="font-mono text-text-primary text-[13px] mb-0.5">{item.step}</p>
                      <p className="font-mono text-text-muted text-[12px] leading-relaxed">{item.detail}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Key stats row */}
              <div className="border-t border-border grid grid-cols-3 divide-x divide-border">
                {[
                  { val: "10m", label: "Sat. resolution" },
                  { val: "48hrs", label: "Payout speed" },
                  { val: "0", label: "Field assessors" },
                ].map((s) => (
                  <div key={s.label} className="py-4 px-4 text-center">
                    <span className="font-mono font-bold text-brand-red text-[18px] block leading-none mb-1">
                      {s.val}
                    </span>
                    <span className="font-mono text-[10px] text-text-muted uppercase tracking-[0.08em]">
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick capability pills */}
            <div className="grid grid-cols-2 gap-px bg-border mt-px">
              {QUICK_FEATURES.map((feat, i) => {
                const Icon = feat.icon;
                return (
                  <motion.div
                    key={feat.num}
                    className="flex items-center gap-3 bg-bg-surface px-4 py-3 group hover:bg-bg-elevated transition-all duration-200"
                    initial={{ opacity: 0, y: 6 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 + i * 0.07, duration: 0.35 }}
                  >
                    <Icon size={14} className="text-text-muted group-hover:text-brand-red transition-colors flex-shrink-0" />
                    <span className="font-mono text-[12px] text-text-secondary group-hover:text-text-primary transition-colors">
                      {feat.label}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
