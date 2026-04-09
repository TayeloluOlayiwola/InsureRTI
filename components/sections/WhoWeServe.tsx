"use client";

import { motion } from "framer-motion";
import { Building2, Handshake, RefreshCw, UserCheck } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import { WHO_WE_SERVE } from "@/lib/constants";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const iconMap: Record<string, React.ElementType> = {
  Building2,
  Handshake,
  RefreshCw,
  UserCheck,
};

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

export default function WhoWeServe() {
  return (
    <section className="py-[120px] bg-bg-primary">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <SectionLabel>[ Who We Serve ]</SectionLabel>
          <h2
            className="font-mono font-bold text-text-primary mb-16 max-w-xl"
            style={{ fontSize: "clamp(28px, 3.5vw, 48px)" }}
          >
            Built for every layer of the insurance value chain.
          </h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {WHO_WE_SERVE.map((card) => {
            const Icon = iconMap[card.icon];
            return (
              <motion.div
                key={card.title}
                variants={item}
                className="bg-bg-surface p-8 group cursor-default transition-all duration-200 hover:bg-bg-elevated relative"
                style={{ borderLeft: "2px solid transparent" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderLeftColor = "#e5363b";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderLeftColor = "transparent";
                }}
              >
                <div className="mb-5">
                  {Icon && (
                    <Icon
                      size={24}
                      className="text-text-muted group-hover:text-brand-red transition-colors duration-200"
                    />
                  )}
                </div>
                <h3 className="font-mono font-semibold text-text-primary text-[16px] mb-3 leading-snug">
                  {card.title}
                </h3>
                <p className="text-text-secondary text-[15px] leading-relaxed">
                  {card.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
