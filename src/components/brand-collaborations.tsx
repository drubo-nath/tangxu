"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { BRAND_PARTNERS } from "@/data/partners";
import PartnerMarquee from "./partner-marquee";

const HOSPITALITY_PARTNERS = BRAND_PARTNERS.filter((p) => p.id !== "tripcom");

export default function BrandCollaborations() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      id="brand-collaborations"
      ref={sectionRef}
      aria-label="Existing Brand Collaborations"
      className="relative z-10 bg-[#7E1C2B] pt-10 md:pt-14 pb-4 overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto px-6 md:px-12 text-center mb-12 md:mb-14"
      />

      <PartnerMarquee partners={HOSPITALITY_PARTNERS} surface="crimson" />
    </section>
  );
}
