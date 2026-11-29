"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Compass, ShieldCheck, Sparkles, UserCheck } from "lucide-react";

interface Pillar {
  icon: typeof Compass;
  title: string;
  description: string;
  tag: string;
}

const pillars: Pillar[] = [
  {
    icon: Compass,
    title: "Unrivalled Local Heritage",
    tag: "INSIDER ACCESS",
    description:
      "Native to Shaanxi and Gansu, our founders maintain direct relationships with master archaeologists, private curators, and Silk Road historians for access inaccessible to ordinary tourism.",
  },
  {
    icon: ShieldCheck,
    title: "Precision Logistics & Discreet Care",
    tag: "PEACE OF MIND",
    description:
      "From chartered flights and private bullet train compartments to multilingual medical support and round-the-clock concierge oversight, your comfort is orchestrated to perfection.",
  },
  {
    icon: Sparkles,
    title: "Bespoke, Never Templated",
    tag: "100% TAILOR-MADE",
    description:
      "We believe true luxury is individuality. Every itinerary is drawn on a blank canvas, reverse-engineered around your intellectual curiosity, sensory palate, and rhythm.",
  },
  {
    icon: UserCheck,
    title: "Dedicated Journey Architect",
    tag: "SINGLE POINT OF TRUST",
    description:
      "One senior specialist personally designs, fine-tunes, and oversees your journey from your very first conversation until your safe return home.",
  },
];

const stats = [
  { value: "500+", label: "Private Journeys Curated" },
  { value: "14+", label: "Years Silk Road Heritage" },
  { value: "99.6%", label: "Guest Satisfaction Rate" },
  { value: "45+", label: "Exclusive Access Sites" },
];

export default function WhyUs() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="why-us"
      ref={ref}
      className="relative bg-[#faf9f7] py-28 md:py-36 border-t border-[#e8e4de]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-20 md:mb-24"
        >
          <span className="inline-block text-[#1a1a1a] ak-label mb-4 px-3.5 py-1 rounded-full border border-[#e8e4de] bg-white">
            WHY TANGXU
          </span>
          <h2 className="ak-h2 text-[#1a1a1a] mb-6">
            The Art of Traveling Differently
          </h2>
          <p className="text-[#6b6560] ak-lead">
            We do not sell pre-packaged tours. We architect rare, transformative encounters
            steeped in two millennia of Silk Road wonder and executed with modern, uncompromising refinement.
          </p>
        </motion.div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-24">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.7,
                  delay: index * 0.15,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative bg-white p-8 md:p-10 rounded-2xl border border-[#e8e4de] hover:border-[#1a1a1a]/20 hover:shadow-lg transition-all duration-500 shadow-sm"
              >
                <div className="flex items-start justify-between mb-8">
                  <div className="w-14 h-14 rounded-xl bg-[#f5f3ef] group-hover:bg-[#1a1a1a] border border-[#e8e4de] group-hover:border-[#1a1a1a] flex items-center justify-center text-[#1a1a1a] group-hover:text-white transition-all duration-300 group-hover:scale-105">
                    <Icon className="w-6 h-6 stroke-[1.5]" />
                  </div>
                  <span className="ak-label text-[#9a9490]">
                    {pillar.tag}
                  </span>
                </div>

                <h3 className="ak-h3 text-[#1a1a1a] mb-3 transition-colors duration-300">
                  {pillar.title}
                </h3>
                <p className="text-[#6b6560] ak-body">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Stats Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl bg-white border border-[#e8e4de] p-8 md:p-12 shadow-sm"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 divide-y lg:divide-y-0 lg:divide-x divide-[#e8e4de]">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`flex flex-col items-center text-center ${
                  i !== 0 ? "pt-6 lg:pt-0 lg:pl-8" : ""
                }`}
              >
                <span className="ak-h2 font-medium text-[#1a1a1a] mb-2">
                  {stat.value}
                </span>
                <span className="ak-label text-[#6b6560]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
