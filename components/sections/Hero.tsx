"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import MarqueeTicker from "@/components/layout/MarqueeTicker";

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col bg-bg-primary overflow-hidden">
      {/* Dot grid texture */}
      <div className="absolute inset-0 dot-grid opacity-40 pointer-events-none" aria-hidden="true" />

      {/* Subtle red gradient in corner */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at top right, rgba(229,54,59,0.06) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* Main hero content */}
      <div className="relative flex-1 flex flex-col justify-center max-w-7xl mx-auto px-6 lg:px-8 w-full pt-28 pb-16">
        {/* Version label */}
        <motion.p
          className="font-mono text-[12px] text-brand-red uppercase tracking-[0.15em] mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE }}
        >
          [ InsureRTI — v1.0 ]
        </motion.p>

        {/* Headline */}
        <motion.h1
          className="font-mono font-bold text-text-primary leading-[1.1] max-w-4xl mb-8"
          style={{ fontSize: "clamp(38px, 5.5vw, 64px)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE, delay: 0.1 }}
        >
          The Technology Infrastructure
          <br />
          for the Insurance Industry.
        </motion.h1>

        {/* Subheading */}
        <motion.p
          className="text-text-secondary text-[18px] leading-relaxed max-w-[540px] mb-12 font-sans"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE, delay: 0.2 }}
        >
          InsureRTI builds research-driven software products and custom technology
          solutions for insurers, brokers, reinsurers, and agents across Africa.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-wrap gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE, delay: 0.3 }}
        >
          <Button href="/products" variant="primary">
            Explore Products
          </Button>
          <Button href="/contact" variant="secondary">
            Talk to Us
          </Button>
        </motion.div>

        {/* Decorative line */}
        <motion.div
          className="mt-20 w-16 h-px bg-brand-red"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          style={{ transformOrigin: "left" }}
        />
      </div>

      {/* Marquee ticker at bottom */}
      <div className="relative w-full mt-auto">
        <MarqueeTicker />
      </div>
    </section>
  );
}
