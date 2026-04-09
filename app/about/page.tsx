"use client";

import { motion } from "framer-motion";
import { Lightbulb, Target, Shield, Users } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import Badge from "@/components/ui/Badge";
import CTABanner from "@/components/sections/CTABanner";
import { CORE_VALUES } from "@/lib/constants";

const iconMap: Record<string, React.ElementType> = {
  Innovation: Lightbulb,
  Precision: Target,
  Trust: Shield,
  Partnership: Users,
};

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-40 pb-[120px] bg-bg-primary overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-30 pointer-events-none" aria-hidden="true" />
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at top, rgba(229,54,59,0.05) 0%, transparent 70%)",
          }}
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: EASE }}>
            <SectionLabel>[ About InsureRTI ]</SectionLabel>
          </motion.div>
          <motion.h1
            className="font-mono font-bold text-text-primary max-w-3xl leading-[1.1] mt-2"
            style={{ fontSize: "clamp(32px, 4.5vw, 56px)" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE, delay: 0.1 }}
          >
            We are building the research and technology layer for insurance in Africa.
          </motion.h1>
          <motion.p
            className="text-text-secondary text-[17px] leading-relaxed max-w-xl mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE, delay: 0.2 }}
          >
            InsureRTI is a Research & Technological Innovation company. We sit at the
            intersection of deep insurance domain knowledge and cutting-edge software
            engineering — building the infrastructure that powers the next generation of
            insurance products in Africa and beyond.
          </motion.p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-[120px] bg-bg-surface border-t border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            {/* Mission */}
            <motion.div
              className="pr-0 md:pr-16 pb-12 md:pb-0 border-b md:border-b-0 md:border-r border-border"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55 }}
            >
              <Badge className="mb-6">Mission</Badge>
              <p
                className="font-mono font-bold text-text-primary leading-snug mb-6"
                style={{ fontSize: "clamp(20px, 2.5vw, 28px)" }}
              >
                To make insurance technology accessible, precise, and transformative for
                every institution in the African insurance market.
              </p>
              <p className="text-text-secondary text-[16px] leading-relaxed">
                We do this by building research-backed software products and bespoke technology
                solutions that reduce friction, improve accuracy, and expand the reach of insurance
                across the continent.
              </p>
            </motion.div>

            {/* Vision */}
            <motion.div
              className="pl-0 md:pl-16 pt-12 md:pt-0"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: 0.1 }}
            >
              <Badge className="mb-6">Vision</Badge>
              <p
                className="font-mono font-bold text-text-primary leading-snug mb-6"
                style={{ fontSize: "clamp(20px, 2.5vw, 28px)" }}
              >
                To be the definitive technology backbone of the African insurance industry
                within the decade.
              </p>
              <p className="text-text-secondary text-[16px] leading-relaxed">
                A future where every insurer, broker, reinsurer, and agent operates on
                infrastructure built and maintained by InsureRTI — reliable, regulatory-compliant,
                and always ahead of what the market needs.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-[120px] bg-bg-primary border-t border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <SectionLabel>[ Core Values ]</SectionLabel>
            <h2
              className="font-mono font-bold text-text-primary max-w-sm"
              style={{ fontSize: "clamp(26px, 3.2vw, 40px)" }}
            >
              What we stand for.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
            {CORE_VALUES.map((value, i) => {
              const Icon = iconMap[value.title];
              return (
                <motion.div
                  key={value.title}
                  className="bg-bg-surface p-8 group transition-all duration-200 hover:bg-bg-elevated"
                  style={{ borderLeft: "2px solid transparent" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderLeftColor = "#e5363b";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderLeftColor = "transparent";
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <div className="mb-5">
                    {Icon && (
                      <Icon
                        size={22}
                        className="text-text-muted group-hover:text-brand-red transition-colors duration-200"
                      />
                    )}
                  </div>
                  <h3 className="font-mono font-semibold text-text-primary text-[16px] mb-3">
                    {value.title}
                  </h3>
                  <p className="text-text-secondary text-[15px] leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Research Focus */}
      <section className="py-[120px] bg-bg-surface border-t border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <SectionLabel>[ Research Focus ]</SectionLabel>
            <h2
              className="font-mono font-bold text-text-primary max-w-md"
              style={{ fontSize: "clamp(26px, 3.2vw, 40px)" }}
            >
              Where our research is pointed.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
            {[
              {
                num: "01",
                title: "Climate & Agricultural Risk",
                desc: "Developing actuarial models for climate-linked agricultural risks specific to African weather patterns, crop cycles, and smallholder farm structures.",
              },
              {
                num: "02",
                title: "Digital Distribution",
                desc: "Researching the most effective digital and mobile channels for insurance distribution in low-connectivity environments across rural Africa.",
              },
              {
                num: "03",
                title: "Regulatory Technology",
                desc: "Building tools that help insurers maintain compliance with evolving regulations across multiple African jurisdictions simultaneously.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.num}
                className="border-t border-border pt-10 pr-0 md:pr-10 pb-10 group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <span className="font-mono text-[40px] font-bold text-brand-red leading-none block mb-6">
                  {item.num}
                </span>
                <h3 className="font-mono font-semibold text-text-primary text-[18px] mb-4">
                  {item.title}
                </h3>
                <p className="text-text-secondary text-[15px] leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Placeholder */}
      <section className="py-[120px] bg-bg-primary border-t border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <SectionLabel className="justify-center">[ The Team ]</SectionLabel>
          <h2
            className="font-mono font-bold text-text-primary mb-6"
            style={{ fontSize: "clamp(26px, 3.2vw, 40px)" }}
          >
            The people behind InsureRTI.
          </h2>
          <p className="text-text-secondary text-[16px] max-w-xl mx-auto mb-12 leading-relaxed">
            Our team brings together expertise in actuarial science, software engineering,
            insurance operations, and product design — united by a single mission.
          </p>
          <div className="border border-border bg-bg-surface p-12 max-w-md mx-auto">
            <p className="font-mono text-text-muted text-[13px] uppercase tracking-[0.1em]">
              Team profiles coming soon
            </p>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
