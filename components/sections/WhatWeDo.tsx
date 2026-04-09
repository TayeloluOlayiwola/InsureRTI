"use client";

import { motion } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import { WHAT_WE_DO } from "@/lib/constants";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function WhatWeDo() {
  return (
    <section className="py-[120px] bg-bg-primary border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <SectionLabel>[ What We Do ]</SectionLabel>
          <h2
            className="font-mono font-bold text-text-primary max-w-lg"
            style={{ fontSize: "clamp(28px, 3.5vw, 48px)" }}
          >
            Three ways we transform insurance operations.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
          {WHAT_WE_DO.map((item, i) => (
            <motion.div
              key={item.number}
              className="border-t border-border pt-10 pr-0 md:pr-10 pb-10 group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: EASE }}
            >
              {/* Number */}
              <span className="font-mono text-[48px] font-bold text-brand-red leading-none block mb-6">
                {item.number}
              </span>

              {/* Title */}
              <h3 className="font-mono font-semibold text-text-primary text-[20px] mb-4 leading-snug">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-text-secondary text-[15px] leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
