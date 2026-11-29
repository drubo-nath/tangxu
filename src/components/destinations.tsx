"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, MapPin, Compass, BookOpen } from "lucide-react";

interface DestinationsProps {
  onOpenCurate?: () => void;
}

const DESTINATIONS = [
  {
    id: "01",
    name: "The Terracotta Army & Imperial Necropolis",
    province: "Shaanxi",
    locale: "Lintong District, Xi'an",
    dynasty: "Qin Dynasty · 221 BC",
    coordinates: "34°22'53\" N, 109°16'48\" E",
    elevation: "420m",
    image:
      "/images/sections/terracotta-pit.jpg",
    journalHeading: "The Whispering Clay of Pit One",
    journalExcerpt:
      "To stand in Pit 1 after the echoing crowds have departed is to experience the heaviest silence in China. Eight thousand individual soldiers stand in battle formation, each facial contour hand-molded with individual hair knots, fingernails, and copper rivets. In our private after-hours access, the faint cinnabar pigment still clinging to their armor becomes visible under conservation-grade lamps.",
    fieldNote: "Permits secured via direct archaeological liaison; evening access only.",
  },
  {
    id: "02",
    name: "Mogao Grottoes & The Library Cave",
    province: "Gansu",
    locale: "Dunhuang Oasis, Hexi Corridor",
    dynasty: "Northern Liang to Tang · 366 AD",
    coordinates: "40°02'14\" N, 94°48'15\" E",
    elevation: "1,140m",
    image:
      "/images/sections/mogao-dunhuang.jpg",
    journalHeading: "Sanskrit, Silk & Lapis Lazuli",
    journalExcerpt:
      "Hewn into the cliff face where the desert winds scream across the Dachaidan desert, Mogao was the spiritual threshold of Eurasian trade. Merchants knelt before fifty-foot reclining Buddhas before braving the Taklamakan. Our guests enter the sealed research caves, where 1,200-year-old lapis lazuli and malachite frescoes remain as saturated as the morning they were painted.",
    fieldNote: "Includes private access to 2 non-public research grottoes with conservator.",
  },
  {
    id: "03",
    name: "Mount Huashan Sacred Granite Ridge",
    province: "Shaanxi",
    locale: "Qinling Mountain Range",
    dynasty: "Sacred Taoist West Mountain",
    coordinates: "34°29'20\" N, 110°04'50\" E",
    elevation: "2,154m",
    image:
      "/images/sections/huashan-ridge.jpg",
    journalHeading: "Where Granite Meets Sky",
    journalExcerpt:
      "Huashan is not merely a mountain; it is a spiritual spine of vertical granite. The Taoist plank walk, suspended over an abyss of two thousand meters, was carved by monks seeking communion with the void. At sunrise on the West Peak terrace, pine trees emerge through rolling blankets of sea cloud, accompanied only by the distant chime of brass temple bells.",
    fieldNote: "Dawn cable-car ascent prior to public gate opening; private summit tea pavilion.",
  },
  {
    id: "04",
    name: "The Zhangye Danxia Rainbow Formations",
    province: "Gansu",
    locale: "Linze & Sunan Counties, Hexi Corridor",
    dynasty: "Cretaceous Strata · 24 Million Years",
    coordinates: "38°58'30\" N, 100°04'20\" E",
    elevation: "1,850m",
    image:
      "/images/sections/danxia-mountains.jpg",
    journalHeading: "The Mineral Palette of Central Eurasia",
    journalExcerpt:
      "Tectonic collisions between the Indian plate and the Eurasian landmass folded millions of years of iron oxides, sandstone, and trace minerals into surreal, undulating waves. At dusk, as the low Gobi sun hits the ridges, the mountains seem to self-illuminate in shades of terracotta, ochre, sulfur yellow, and deep jade.",
    fieldNote: "Private chartered helicopter survey followed by sunset champagne overlooking the Sunan plateau.",
  },
  {
    id: "05",
    name: "Xi'an Medieval Ramparts & South Bastion",
    province: "Shaanxi",
    locale: "Ancient Chang'an Perimeter, Xi'an",
    dynasty: "Ming Dynasty on Tang Foundations · 1370 AD",
    coordinates: "34°15'12\" N, 108°56'32\" E",
    elevation: "410m",
    image:
      "/images/sections/xian-ramparts.jpg",
    journalHeading: "Midnight on the Ramparts",
    journalExcerpt:
      "Fourteen kilometers long, twelve meters high, and eighteen meters wide at its crest, the Xi'an City Wall remains the world's most formidable surviving urban fortification. To cycle its brick surface at midnight, with the glowing red silk lanterns suspended from the watchtowers and the modern neon skyline whispering in the distance, is to straddle six centuries in a single breath.",
    fieldNote: "Private evening gate ceremonial opening with traditional Tang ceremonial escort.",
  },
];

export default function Destinations({ onOpenCurate }: DestinationsProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const dest = DESTINATIONS[selectedIdx];

  return (
    <section
      id="destinations"
      className="relative bg-[#faf9f7] py-28 md:py-36 border-t border-[#e8e4de] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="mb-16 md:mb-20">
          <div className="flex items-center gap-2 mb-3">
            <span className="ak-label text-[#1a1a1a]">
              CH. 02 / GEOGRAPHIC ARCHIVE
            </span>
            <span className="text-[#9a9490]">·</span>
            <span className="ak-label text-[#6b6560]">
              Shaanxi & Gansu Field Index
            </span>
          </div>
          <h2 className="ak-h2 text-[#1a1a1a] max-w-3xl">
            The Living Geography of the Ancient Corridor
          </h2>
        </div>

        {/* Master Asymmetric Split: Index List vs. Active Field Journal */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Interactive Archival Index */}
          <div className="lg:col-span-5 space-y-3">
            <span className="ak-label text-[#9a9490] block mb-4">
              SELECT LOCATION DOSSIER
            </span>
            {DESTINATIONS.map((item, idx) => {
              const isSelected = selectedIdx === idx;
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedIdx(idx)}
                  className={`w-full text-left p-5 rounded-xl transition-all duration-300 border ${
                    isSelected
                      ? "bg-white border-[#1a1a1a] shadow-sm"
                      : "bg-white/70 border-[#e8e4de] hover:bg-white hover:border-[#1a1a1a]/20 shadow-sm"
                  }`}
                >
                  <div className="flex items-baseline justify-between mb-1.5">
                    <span
                      className={`ak-label ${
                        isSelected ? "text-[#1a1a1a]" : "text-[#6b6560]"
                      }`}
                    >
                      LOC #{item.id} · {item.province}
                    </span>
                    <span className="ak-label text-[#9a9490]">
                      {item.elevation}
                    </span>
                  </div>

                  <h3
                    className={`ak-h4 transition-colors mb-1 ${
                      isSelected ? "text-[#1a1a1a]" : "text-[#1a1a1a]/70"
                    }`}
                  >
                    {item.name}
                  </h3>

                  <div className="flex items-center gap-2 ak-small text-[#6b6560]">
                    <MapPin className="w-3.5 h-3.5 text-[#1a1a1a]" />
                    <span>{item.locale}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Full-Spread Editorial Field Journal */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={dest.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl overflow-hidden bg-white border border-[#e8e4de] shadow-sm"
              >
                {/* Visual Header */}
                <div className="relative h-[340px] sm:h-[420px] w-full overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${dest.image})` }}
                  />

                  {/* Stamp Overlay */}
                  <div className="absolute top-6 left-6 right-6 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md border border-[#e8e4de] text-[#1a1a1a] ak-label shadow-sm">
                      {dest.dynasty}
                    </span>
                    <span className="ak-label text-[#6b6560] bg-white/90 px-3 py-1 rounded-full backdrop-blur-md border border-[#e8e4de] shadow-sm">
                      {dest.coordinates}
                    </span>
                  </div>
                </div>

                {/* Journal Content */}
                <div className="p-6 md:p-10 bg-white">
                  <div className="inline-flex items-center gap-2 text-[#1a1a1a] ak-label mb-3">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>FIELD ESSAY & DISPATCH</span>
                  </div>

                  <h3 className="ak-h3 text-[#1a1a1a] mb-4">
                    {dest.journalHeading}
                  </h3>

                  <p className="ak-body text-[#6b6560] mb-8">
                    {dest.journalExcerpt}
                  </p>

                  {/* Field Note Stamp */}
                  <div className="p-4 rounded-xl bg-[#f5f3ef] border border-[#e8e4de] flex items-start gap-3 mb-8">
                    <Compass className="w-4 h-4 text-[#1a1a1a] shrink-0 mt-0.5" />
                    <div className="ak-small">
                      <span className="text-[#1a1a1a] ak-label block mb-0.5">
                        TANGXU EXPEDITION PROTOCOL:
                      </span>
                      <span className="text-[#6b6560]">{dest.fieldNote}</span>
                    </div>
                  </div>

                  {/* Curate this location trigger */}
                  <button
                    type="button"
                    onClick={onOpenCurate}
                    className="inline-flex items-center gap-2 ak-label text-[#1a1a1a] hover:text-[#6b6560] transition-colors underline underline-offset-8"
                  >
                    <span>Incorporate {dest.name} Into Your Itinerary Brief</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
