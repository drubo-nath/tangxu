"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight, Volume2, VolumeX } from "lucide-react";

const STORY_PILLARS = [
  {
    title: "CURATED BEYOND THE ORDINARY",
    description:
      "For over a decade we have refined private travel across Xi'an and the Silk Road. Today we design bespoke experiential journeys granting rare museum access, quiet heritage hours, and seamless logistics from start to finish.",
  },
  {
    title: "WE'VE GOT YOUR BACK",
    description:
      "Behind every Tangxu itinerary stands an on-the-ground team of dedicated travel butlers, private drivers, and 24/7 multilingual concierge specialists — handling every detail so you can travel in complete confidence.",
  },
  {
    title: "OUR PEOPLE MAKE THE JOURNEY",
    description:
      "For all of Chang'an's monumental wonders, it is our people that guests remember most. Native historians, archaeological specialists, and thoughtful hosts open hidden doors and bring living stories to life.",
  },
  {
    title: "JOURNEYS THAT PRESERVE HERITAGE",
    description:
      "We believe travel should be a force for preservation. Every expedition supports local artisans, traditional Qinling mountain sanctuaries, and mindful stewardship across Shaanxi and Gansu.",
  },
];

export default function AboutVideoStory() {
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const handleReadStory = () => {
    const el = document.getElementById("why-us");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="about-story"
      ref={sectionRef}
      aria-label="Tangxu Philosophy and Story"
      className="relative z-10 overflow-hidden bg-[#120d0a]"
    >
      {/* Top Band: Full-Bleed About Video with Centered Editorial Quote Overlay */}
      <div className="relative w-full h-[460px] sm:h-[520px] lg:h-[600px] overflow-hidden bg-[#120d0a]">
        <video
          ref={videoRef}
          src="/About_Section_Videos/about-us1.mp4"
          autoPlay
          loop
          muted={isMuted}
          playsInline
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Cinematic Dark Vignette for Crisp Typography Contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-black/40 bg-gradient-to-b from-black/35 via-black/25 to-black/50 pointer-events-none"
        />

        {/* Centered Quote Overlaid on Video */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 h-full max-w-4xl mx-auto px-6 md:px-12 flex flex-col items-center justify-center text-center"
        >
          <blockquote className="ak-display text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.5)]">
            &ldquo;We don&apos;t sell tours.
            <br />
            We curate time well spent.&rdquo;
          </blockquote>
        </motion.div>

        {/* Subtle Sound Toggle */}
        {/* <button
          type="button"
          onClick={() => setIsMuted((prev) => !prev)}
          aria-label={isMuted ? "Unmute video audio" : "Mute video audio"}
          className="absolute bottom-5 right-6 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/40 hover:bg-black/65 backdrop-blur-xs border border-white/25 text-white/85 hover:text-white text-[10px] uppercase tracking-[0.16em] transition-colors cursor-pointer"
        >
          {isMuted ? (
            <VolumeX className="w-3.5 h-3.5" />
          ) : (
            <Volume2 className="w-3.5 h-3.5" />
          )}
          <span>{isMuted ? "Sound Off" : "Sound On"}</span>
        </button> */}
      </div>

      {/* Bottom Band: Full-Bleed Scenic "Why Travel with Tangxu?" + 4 Editorial Columns */}
      <div className="relative w-full min-h-[560px] lg:min-h-[640px] overflow-hidden bg-[#16100c]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/sections/huashan-ridge.jpg"
          alt="Golden mountain ridge trail across northern China"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Warm Umber Atmospheric Gradient Scrims Matching Reference Contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#1e1209]/35 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#120d0a]/85 via-[#120d0a]/20 to-[#120d0a]/92 pointer-events-none"
        />

        <div className="relative z-10 max-w-[1360px] mx-auto px-6 md:px-10 lg:px-12 py-14 md:py-20 min-h-[560px] lg:min-h-[640px] flex flex-col justify-between gap-20 lg:gap-28">
          {/* Top Row: Eyebrow + Serif Heading on Left, Outlined CTA on Right */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="ak-display text-white">
                Why Travel with Tangxu?
              </h2>
            </div>

            <button
              type="button"
              onClick={handleReadStory}
              className="w-fit inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-[4px] border border-white/60 hover:border-white hover:bg-white hover:text-[#1a1a1a] text-white ak-label transition-all duration-200 shrink-0 cursor-pointer"
            >
              <span>Read Our Story</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Bottom Row: 4 Editorial Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {STORY_PILLARS.map((pillar) => (
              <div key={pillar.title}>
                <h3 className="ak-label text-white mb-3">
                  {pillar.title}
                </h3>
                <p className="ak-small text-white/85">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
