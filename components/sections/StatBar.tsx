"use client";

import { motion } from "framer-motion";
import { STATS } from "@/lib/constants";

export default function StatBar() {
  return (
    <section className="bg-bg-elevated border-t border-b border-border py-14">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-0">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              className={`flex flex-col items-center justify-center py-4 ${
                i < STATS.length - 1 ? "border-r border-border" : ""
              }`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <span
                className="font-mono font-bold text-brand-red leading-none mb-2"
                style={{ fontSize: "clamp(32px, 4vw, 48px)" }}
              >
                {stat.value}
              </span>
              <span className="font-sans text-text-secondary text-[14px] tracking-wide">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
