"use client";

import { motion } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import Button from "@/components/ui/Button";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function CTABanner() {
  return (
    <section className="py-[120px] bg-bg-primary border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          className="max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <SectionLabel>[ Get Started ]</SectionLabel>
          <h2
            className="font-mono font-bold text-text-primary mb-6"
            style={{ fontSize: "clamp(28px, 3.5vw, 48px)" }}
          >
            Ready to modernize your insurance operations?
          </h2>
          <p className="text-text-secondary text-[17px] leading-relaxed mb-10 max-w-lg">
            Whether you need a custom-built platform or a ready-to-deploy SaaS product,
            InsureRTI has the expertise and the technology to get you there.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button href="/contact" variant="primary">
              Book a Demo
            </Button>
            <Button href="/products" variant="ghost">
              View Products →
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
