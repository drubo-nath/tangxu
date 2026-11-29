"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

const HEADLINE_SEGMENTS = [
  { text: "Experiences for the ", className: "text-[#1a1a1a]" },
  { text: "connoisseur,", className: "text-[#9B2335]/85" },
  { text: " the ", className: "text-[#1a1a1a]" },
  { text: "adventurous,", className: "text-[#8C7A74]" },
  { text: " and those looking for ", className: "text-[#1a1a1a]" },
  { text: "the extraordinary.", className: "text-[#9B2335]" },
];

export default function EditorialIntro() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(contentRef, { once: true, margin: "-60px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imageParallax = useTransform(scrollYProgress, [0, 1], [10, -14]);

  return (
    <section
      ref={sectionRef}
      aria-label="Editorial Introduction"
      className="relative z-10 overflow-hidden"
    >
      {/* Curved top edge blending the sticky hero video into the light canvas */}
      <div className="relative -mt-1 pointer-events-none leading-none">
        <svg
          viewBox="0 0 1440 94"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-[44px] md:h-[70px] lg:h-[90px] block"
          preserveAspectRatio="none"
        >
          <path
            d="M0,94 L0,90 Q720,-20 1440,90 L1440,94 Z"
            fill="#faf9f7"
          />
        </svg>
      </div>

      <div className="relative bg-[#faf9f7] -mt-[2px]">
        <div
          ref={contentRef}
          className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 pt-10 md:pt-14 lg:pt-16 pb-12 md:pb-16"
        >
          {/* Large serif statement formatted cleanly in unified display scale */}
          <h2 className="ak-display max-w-[1260px]">
            {HEADLINE_SEGMENTS.map((segment, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.7,
                  delay: 0.06 + index * 0.09,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`inline ${segment.className}`}
              >
                {segment.text}
              </motion.span>
            ))}
          </h2>

          {/* 5-column bottom row: 2/5 copy on the left, 3/5 Bell Tower artwork on the right */}
          <div className="mt-8 md:mt-12 grid grid-cols-1 md:grid-cols-5 items-center gap-8 md:gap-10">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.8,
                delay: 0.45,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="md:col-span-2 pb-1 md:pb-2"
            >
              <p className="ak-body text-[#6b6560] max-w-md align-top">
                To travel with <span className="text-[#9B2335]/85" >TANGXU</span> is to enjoy transformational journeys that
                enrich and rejuvenate your soul, connecting you privately to
                China&apos;s living heritage, sacred landscapes, and timeless
                craftsmanship.
              </p>
            </motion.div>

            {/* 3 out of 5 width: Bell Tower illustration cropped to remove baked-in top/bottom PNG whitespace */}
            <motion.div
              style={{ y: imageParallax }}
              initial={{ opacity: 0, y: 22 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.9,
                delay: 0.55,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="md:col-span-3 flex justify-end"
            >
              <div className="relative w-full max-w-[680px] lg:max-w-[740px] overflow-hidden">
                <Image
                  src="/Design_images/belltower.png"
                  alt="Illustration of Xi'an Bell Tower and Terracotta Warriors"
                  width={1152}
                  height={896}
                  className="w-full h-auto -mt-[17%] -mb-[4%] object-contain mix-blend-multiply opacity-95 select-none pointer-events-none"
                  priority={false}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
