"use client";

import { motion } from "framer-motion";
import { Code2, Package, LineChart, FlaskConical, Check } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import Button from "@/components/ui/Button";
import CTABanner from "@/components/sections/CTABanner";
import { SERVICES } from "@/lib/constants";

const iconMap: Record<string, React.ElementType> = {
  Code2,
  Package,
  LineChart,
  FlaskConical,
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-40 pb-[120px] bg-bg-primary overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-30 pointer-events-none" aria-hidden="true" />
        <div
          className="absolute top-0 left-0 w-[600px] h-[400px] pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at top left, rgba(229,54,59,0.05) 0%, transparent 70%)",
          }}
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <SectionLabel>[ Our Services ]</SectionLabel>
          </motion.div>
          <motion.h1
            className="font-mono font-bold text-text-primary max-w-2xl leading-[1.1] mt-2"
            style={{ fontSize: "clamp(32px, 4.5vw, 56px)" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            Expert insurance technology services, end to end.
          </motion.h1>
          <motion.p
            className="text-text-secondary text-[17px] leading-relaxed max-w-xl mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
          >
            From custom platform development to strategic consulting and data research —
            InsureRTI delivers end-to-end technology services designed specifically for
            the insurance sector.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-[120px] bg-bg-primary border-t border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="space-y-0">
            {SERVICES.map((service, i) => {
              const Icon = iconMap[service.icon];
              const isEven = i % 2 === 0;
              return (
                <motion.div
                  key={service.title}
                  className="grid grid-cols-1 lg:grid-cols-2 gap-0 border-t border-border py-[80px]"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.55 }}
                >
                  {/* Content */}
                  <div className={`${isEven ? "lg:pr-16" : "lg:order-2 lg:pl-16"} flex flex-col justify-center`}>
                    <div className="flex items-center gap-4 mb-6">
                      {Icon && (
                        <div className="w-12 h-12 border border-border flex items-center justify-center flex-shrink-0 bg-bg-surface">
                          <Icon size={20} className="text-brand-red" />
                        </div>
                      )}
                      <span className="font-mono text-[12px] text-text-muted uppercase tracking-[0.15em]">
                        {String(i + 1).padStart(2, "0")} / Service
                      </span>
                    </div>
                    <h2
                      className="font-mono font-bold text-text-primary mb-5"
                      style={{ fontSize: "clamp(22px, 2.8vw, 34px)" }}
                    >
                      {service.title}
                    </h2>
                    <p className="text-text-secondary text-[16px] leading-relaxed mb-8">
                      {service.description}
                    </p>
                    <Button href="/contact" variant="ghost">
                      Discuss this service →
                    </Button>
                  </div>

                  {/* Feature list */}
                  <div
                    className={`${
                      isEven ? "" : "lg:order-1"
                    } border border-border bg-bg-surface p-8 mt-10 lg:mt-0`}
                  >
                    <p className="font-mono text-[11px] text-text-muted uppercase tracking-[0.15em] mb-6">
                      What&apos;s included
                    </p>
                    <ul className="space-y-4">
                      {service.features.map((f) => (
                        <li key={f} className="flex items-start gap-3">
                          <Check size={14} className="text-brand-red flex-shrink-0 mt-[3px]" />
                          <span className="text-text-secondary text-[15px]">{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-[120px] bg-bg-surface border-t border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <SectionLabel>[ How We Work ]</SectionLabel>
            <h2
              className="font-mono font-bold text-text-primary max-w-md"
              style={{ fontSize: "clamp(26px, 3.2vw, 40px)" }}
            >
              A precise, transparent process.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-0">
            {[
              { num: "01", title: "Discovery", desc: "Deep operational and requirements analysis with your team." },
              { num: "02", title: "Architecture", desc: "System design reviewed and approved before a single line of code." },
              { num: "03", title: "Build", desc: "Iterative development with weekly demos and transparent progress." },
              { num: "04", title: "Deploy & Support", desc: "Production deployment with ongoing maintenance and support." },
            ].map((step, i) => (
              <motion.div
                key={step.num}
                className="border-t border-border pt-8 pr-0 md:pr-8 pb-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <span className="font-mono text-[36px] font-bold text-brand-red leading-none block mb-5">
                  {step.num}
                </span>
                <h3 className="font-mono font-semibold text-text-primary text-[16px] mb-3">
                  {step.title}
                </h3>
                <p className="text-text-secondary text-[15px] leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
