"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Building2, Briefcase, Hotel, Globe2, ArrowUpRight, CheckCircle2 } from "lucide-react";

const partnerships = [
  {
    icon: Building2,
    title: "Global Travel Agencies & Advisors",
    description:
      "Full DMC ground representation in Shaanxi & Gansu. We provide white-label itineraries, net rates or tiered commissions, and turnkey operations for your discerning clientele.",
  },
  {
    icon: Briefcase,
    title: "Executive Retreats & Incentives",
    description:
      "Transformative leadership gatherings along the ancient trade arteries. Private palace buyouts, stargazing desert banquets, and confidential high-security management.",
  },
  {
    icon: Hotel,
    title: "Luxury Hotel & Resort Curations",
    description:
      "Tailor-made day excursions and private museum privileges designed exclusively for five-star hospitality partners throughout western China.",
  },
  {
    icon: Globe2,
    title: "Cultural & Museum Delegations",
    description:
      "Specialized historical tours for alumni societies, conservation institutions, and art foundations with direct archaeological clearance.",
  },
];

const benefits = [
  "Dedicated B2B trade concierge & 1-hour inquiry turnaround",
  "Tailored white-label brochures & custom client decks",
  "Vetted high-spec luxury fleet & English/multilingual master guides",
  "Comprehensive liability coverage and strict risk management",
];

export default function BeyondTraveling() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="beyond-traveling"
      ref={ref}
      className="relative bg-[#faf9f7] py-28 md:py-36 border-t border-[#e8e4de] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-20 md:mb-24"
        >
          <span className="inline-block text-[#1a1a1a] ak-label mb-4 px-3 py-1 rounded-full border border-[#e8e4de] bg-[#ffffff] shadow-sm">
            BEYOND TRAVELING
          </span>
          <h2 className="ak-h2 text-[#1a1a1a] mb-6">
            Institutional & B2B Partnerships
          </h2>
          <p className="text-[#6b6560] ak-lead">
            We operate as the premier ground partner for international tour designers,
            family offices, corporate institutions, and luxury travel networks seeking faultless
            execution along the Silk Road.
          </p>
        </motion.div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: 4 Partnership models */}
          <div className="lg:col-span-7 space-y-6">
            {partnerships.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.12,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group flex items-start gap-5 p-6 rounded-2xl bg-[#ffffff] hover:bg-[#f5f3ef] border border-[#e8e4de] hover:border-[#1a1a1a]/20 shadow-sm transition-all duration-300"
                >
                  <div className="w-12 h-12 shrink-0 rounded-xl bg-[#f5f3ef] group-hover:bg-[#ffffff] border border-[#e8e4de] flex items-center justify-center text-[#1a1a1a] transition-transform duration-300 group-hover:scale-105">
                    <Icon className="w-5 h-5 stroke-[1.5]" />
                  </div>
                  <div>
                    <h3 className="ak-h4 text-[#1a1a1a] mb-2 transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-[#6b6560] ak-small">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right Column: High-conversion Trade Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl p-8 md:p-10 bg-[#ffffff] border border-[#e8e4de] shadow-lg shadow-[#1a1a1a]/5 overflow-hidden">
              <span className="ak-label text-[#6b6560] block mb-3">
                TRADE & INDUSTRY NETWORK
              </span>

              <h3 className="ak-h3 text-[#1a1a1a] mb-4">
                Become an Approved Partner
              </h3>

              <p className="text-[#6b6560] ak-small mb-8">
                Connect with our commercial director to receive our trade confidential rate sheet,
                sample commission agreements, and our 2025/2026 Silk Road expedition catalogue.
              </p>

              {/* Checklist */}
              <div className="space-y-3 mb-8">
                {benefits.map((b) => (
                  <div key={b} className="flex items-start gap-3 ak-small text-[#1a1a1a]">
                    <CheckCircle2 className="w-4 h-4 text-[#1a1a1a] shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>

              {/* Call to action */}
              <a
                href="mailto:partners@tangxutravel.com?subject=B2B%20Partnership%20Inquiry%20-%20Tangxu%20Travel"
                className="group w-full inline-flex items-center justify-center gap-3 py-4 px-6 rounded-xl bg-[#1a1a1a] hover:bg-[#333333] text-white ak-label transition-all duration-300 shadow-sm"
              >
                <span>Request B2B Access & Rates</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <p className="text-center text-xs text-[#9a9490] mt-4">
                Typically approved within 24 business hours.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
