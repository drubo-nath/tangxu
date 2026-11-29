"use client";

import {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useInView } from "framer-motion";
import {
  SHAANXI_VIEWBOX,
  SHAANXI_REGIONS,
  XIAN_INSET_DISTRICTS,
  AGENCY_PLACES,
  type AgencyPlace,
} from "@/data/shaanxi-gansu-map";

const emptySubscribe = () => () => {};

function useIsClient() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

// Deterministic sparkle star seeds avoid SSR hydration mismatch and re-render jitter
const SPARKLE_SEEDS = [
  { top: 14, left: 18, dx: 2, dy: -2, duration: 4.2, delay: 0.1 },
  { top: 28, left: 46, dx: -2, dy: 2, duration: 5.1, delay: 0.6 },
  { top: 19, left: 72, dx: 1.5, dy: 2.5, duration: 4.6, delay: 1.1 },
  { top: 44, left: 26, dx: -1.5, dy: -2, duration: 5.4, delay: 0.3 },
  { top: 52, left: 62, dx: 2.2, dy: 1.4, duration: 4.8, delay: 0.9 },
  { top: 36, left: 84, dx: -2, dy: 1.6, duration: 5.6, delay: 0.4 },
  { top: 68, left: 38, dx: 1.8, dy: -1.8, duration: 4.4, delay: 1.3 },
  { top: 74, left: 76, dx: -1.6, dy: -2.2, duration: 5.2, delay: 0.7 },
  { top: 24, left: 58, dx: 1.2, dy: 2, duration: 4.9, delay: 1.5 },
  { top: 60, left: 15, dx: -1.8, dy: 1.5, duration: 5.5, delay: 0.2 },
] as const;

const ACETERNITY_CARD_SHELL =
  "relative isolate rounded-[22px] p-4 sm:p-5 border border-white/25 bg-[#181615]/[0.97] backdrop-blur-2xl backdrop-saturate-150 shadow-[2px_4px_20px_0px_rgba(255,255,255,0.08)_inset,0_28px_70px_rgba(16,14,13,0.45)] overflow-hidden group";

function BeamSparkles() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {SPARKLE_SEEDS.map((star, idx) => (
        <motion.span
          key={idx}
          initial={{ opacity: 0.2, scale: 0.8 }}
          animate={{
            x: [0, star.dx, 0],
            y: [0, star.dy, 0],
            opacity: [0.2, 0.95, 0.15],
            scale: [0.8, 1.35, 0.7],
          }}
          transition={{
            duration: star.duration,
            delay: star.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            top: `${star.top}%`,
            left: `${star.left}%`,
          }}
          className="absolute inline-block h-[2px] w-[2px] rounded-full bg-white shadow-[0_0_6px_rgba(223,190,125,0.9)]"
        />
      ))}
    </div>
  );
}

interface FloatingPlaceCardProps {
  place: AgencyPlace;
  svgRef: React.RefObject<SVGSVGElement | null>;
  onPinOffscreen: () => void;
}

/**
 * Adapted from Aceternity's Feature Block Animated Card (`cards-demo-3`) for destination previews:
 * padded frosted obsidian shell, radial-masked media stage with animated sweep beam & sparkles,
 * and opaque backing behind typography so map text never shows through.
 */
function PlaceCardContent({ place }: { place: AgencyPlace }) {
  return (
    <>
      {/* Subtle Apple-style top specular sheen on outer glass card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white/[0.10] to-transparent"
      />

      {/* Aceternity CardSkeletonContainer equivalent: radial-masked animated showcase stage */}
      <div className="relative z-10 h-[176px] lg:h-[192px] w-full rounded-xl bg-[#100f0e] border border-white/12 overflow-hidden flex items-center justify-center">
        {/* Destination photograph with radial vignette mask */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={place.image}
          alt={place.name}
          className="w-full h-full object-cover opacity-90 [mask-image:radial-gradient(94%_94%_at_50%_46%,white_66%,transparent_100%)]"
        />

        {/* Subtle lower vignette scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#100f0e]/65 via-transparent to-black/20"
        />

        {/* Aceternity sweeping vertical light beam + trailing sparkles */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden z-10"
        >
          <div className="relative h-full w-[1.5px] bg-gradient-to-b from-transparent via-[#DFBE7D]/95 to-transparent shadow-[0_0_12px_rgba(223,190,125,0.75)] animate-beam-sweep">
            <div className="absolute top-1/2 -translate-y-1/2 -left-10 w-16 h-32">
              <BeamSparkles />
            </div>
          </div>
        </div>
      </div>

      {/* CardTitle & CardDescription with solid deep surface behind text (no background bleed-through) */}
      <div className="relative z-10 pt-4 pb-0.5">
        <h3 className="ak-h4 text-white">
          {place.name}
        </h3>
        <p className="mt-2 ak-small text-white/80">
          {place.description}
        </p>
      </div>
    </>
  );
}

function FloatingPlaceCard({
  place,
  svgRef,
  onPinOffscreen,
}: FloatingPlaceCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const updatePosition = () => {
      const cardEl = cardRef.current;
      const svgEl = svgRef.current;
      if (!cardEl || !svgEl) return;

      const vw = document.documentElement.clientWidth || window.innerWidth;
      const vh = window.innerHeight;

      const svgRect = svgEl.getBoundingClientRect();
      let pinX = svgRect.left + (place.x / 1000) * svgRect.width;
      let pinY = svgRect.top + (place.y / 780) * svgRect.height;

      const ctm = svgEl.getScreenCTM?.();
      if (ctm) {
        const pt = svgEl.createSVGPoint();
        pt.x = place.x;
        pt.y = place.y;
        const screenPt = pt.matrixTransform(ctm);
        pinX = screenPt.x;
        pinY = screenPt.y;
      }

      if (pinY < -24 || pinY > vh + 24 || pinX < -24 || pinX > vw + 24) {
        cardEl.style.visibility = "hidden";
        onPinOffscreen();
        return;
      }

      const EDGE = 16;
      const headerEl = document.querySelector("header");
      const headerBottom = headerEl ? headerEl.getBoundingClientRect().bottom : 0;
      const safeTop = Math.max(EDGE, Math.min(headerBottom + 12, 108));
      const safeBottom = vh - EDGE;
      const safeLeft = EDGE;
      const safeRight = vw - EDGE;

      const cardW = cardEl.offsetWidth || (vw >= 1024 ? 344 : 310);
      const cardH = cardEl.offsetHeight || 355;

      // Constrain strictly within both the viewport and the frosted glass map frame
      // so the floating card stays inside the map box and avoids overlapping surrounding headings.
      const containerEl =
        svgEl.closest("[data-map-glass-frame]") ?? svgEl.parentElement;
      const containerRect = containerEl?.getBoundingClientRect();

      const webLeft = containerRect ? Math.max(safeLeft, containerRect.left + 8) : safeLeft;
      const webRight = containerRect ? Math.min(safeRight, containerRect.right - 8) : safeRight;
      const canFitInWebX = webRight - webLeft >= cardW;
      const boundLeft = canFitInWebX ? webLeft : safeLeft;
      const boundRight = canFitInWebX ? webRight : safeRight;

      const minViewportY = safeBottom - cardH >= safeTop ? safeTop : EDGE;
      const frameTop = containerRect ? Math.max(minViewportY, containerRect.top + 8) : minViewportY;
      const frameBottom = containerRect ? Math.min(safeBottom, containerRect.bottom - 8) : safeBottom;
      const canFitInFrameY = frameBottom - frameTop >= cardH;
      const boundTop = canFitInFrameY ? frameTop : minViewportY;
      const boundBottom = canFitInFrameY ? frameBottom : safeBottom;

      const clampX = (val: number) =>
        Math.max(boundLeft, Math.min(val, Math.max(boundLeft, boundRight - cardW)));
      const clampY = (val: number) =>
        Math.max(boundTop, Math.min(val, Math.max(boundTop, boundBottom - cardH)));

      const GAP_X = 24;
      const GAP_Y_TOP = 26;
      const GAP_Y_BOTTOM = 18;
      const pinVisualCenterY = pinY - 8;

      const downY = pinVisualCenterY - cardH * 0.14;
      const upY = pinVisualCenterY - cardH * 0.86;
      const fitsSideDown = downY >= boundTop && downY + cardH <= boundBottom;
      const fitsSideUp = upY >= boundTop && upY + cardH <= boundBottom;
      const idealSideY =
        place.y < 390
          ? fitsSideDown
            ? downY
            : fitsSideUp
              ? upY
              : clampY(pinVisualCenterY - cardH / 2)
          : fitsSideUp
            ? upY
            : fitsSideDown
              ? downY
              : clampY(pinVisualCenterY - cardH / 2);

      const leftCandidate = {
        x: pinX - GAP_X - cardW,
        y: idealSideY,
        fits:
          pinX - GAP_X - cardW >= boundLeft &&
          idealSideY >= boundTop &&
          idealSideY + cardH <= boundBottom,
      };
      const rightCandidate = {
        x: pinX + GAP_X,
        y: idealSideY,
        fits:
          pinX + GAP_X + cardW <= boundRight &&
          idealSideY >= boundTop &&
          idealSideY + cardH <= boundBottom,
      };
      const topCandidate = {
        x: clampX(pinX - cardW / 2),
        y: pinY - GAP_Y_TOP - cardH,
        fits: pinY - GAP_Y_TOP - cardH >= boundTop,
      };
      const bottomCandidate = {
        x: clampX(pinX - cardW / 2),
        y: pinY + GAP_Y_BOTTOM,
        fits: pinY + GAP_Y_BOTTOM + cardH <= boundBottom,
      };

      const candidates =
        place.x >= 500
          ? [leftCandidate, topCandidate, rightCandidate, bottomCandidate]
          : [rightCandidate, leftCandidate, topCandidate, bottomCandidate];

      const chosen = candidates.find((c) => c.fits) ?? candidates[0];
      const x = clampX(chosen.x);
      const y = clampY(chosen.y);

      cardEl.style.left = `${Math.round(x)}px`;
      cardEl.style.top = `${Math.round(y)}px`;
      cardEl.style.visibility = "visible";
    };

    updatePosition();

    window.addEventListener("scroll", updatePosition, { passive: true });
    window.addEventListener("resize", updatePosition, { passive: true });
    const ro = new ResizeObserver(updatePosition);
    if (cardRef.current) ro.observe(cardRef.current);

    return () => {
      window.removeEventListener("scroll", updatePosition);
      window.removeEventListener("resize", updatePosition);
      ro.disconnect();
    };
  }, [place, svgRef, onPinOffscreen]);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      className="hidden md:block pointer-events-none fixed z-40 w-[310px] lg:w-[344px]"
    >
      <motion.div
        initial={{ scale: 0.96 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.96 }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className={`${ACETERNITY_CARD_SHELL} max-h-[calc(100vh-2rem)]`}
      >
        <PlaceCardContent place={place} />
      </motion.div>
    </motion.div>
  );
}

export default function TravelMap() {
  const sectionRef = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });
  const isClient = useIsClient();

  const [hoveredPlace, setHoveredPlace] = useState<AgencyPlace | null>(null);
  const [tappedPlace, setTappedPlace] = useState<AgencyPlace | null>(null);
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);
  const [hoveredDistrict, setHoveredDistrict] = useState<string | null>(null);

  const activePlace = hoveredPlace ?? tappedPlace;

  const handlePinOffscreen = useCallback(() => {
    setHoveredPlace(null);
  }, []);

  const getLabelPlacement = (pos: AgencyPlace["labelPos"]) => {
    switch (pos) {
      case "left":
        return { dx: -10, dy: -7, anchor: "end" as const };
      case "right":
        return { dx: 10, dy: -7, anchor: "start" as const };
      case "bottom":
        return { dx: 0, dy: 14, anchor: "middle" as const };
      case "top":
      default:
        return { dx: 0, dy: -22, anchor: "middle" as const };
    }
  };

  return (
    <section
      ref={sectionRef}
      id="travel-map"
      className="relative z-10 bg-[#faf9f7] py-20 md:py-28 border-t border-[#e8e4de] overflow-hidden"
    >
      {/* Rich Silk Road atmospheric aura behind the iPhone Liquid Glass map stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Warm sunlit champagne aura refracting behind the Xi'an glass inset */}
        <div
          className="absolute top-[6%] left-[-4%] w-[680px] h-[680px] rounded-full"
          style={{
            background:
              "radial-gradient(closest-side, rgba(223,190,125,0.44), rgba(223,190,125,0.14) 55%, transparent 100%)",
          }}
        />
        {/* Deep imperial crimson silk glow behind eastern Shaanxi & Terracotta / Mount Hua */}
        <div
          className="absolute top-[10%] right-[-6%] w-[740px] h-[740px] rounded-full"
          style={{
            background:
              "radial-gradient(closest-side, rgba(155,35,53,0.24), rgba(155,35,53,0.08) 55%, transparent 100%)",
          }}
        />
        {/* Warm sandstone & twilight pearl wash across lower basin */}
        <div
          className="absolute bottom-[-4%] left-[26%] w-[760px] h-[580px] rounded-full"
          style={{
            background:
              "radial-gradient(closest-side, rgba(184,159,130,0.36), rgba(184,159,130,0.10) 58%, transparent 100%)",
          }}
        />
        {/* Seamless top & bottom parchment edge fades */}
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#faf9f7] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#faf9f7] to-transparent" />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16">
        {/* Clean Editorial Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="ak-h2 italic text-[#1a1a1a] max-w-2xl mb-8 md:mb-10"
        >
          Come with us across{" "}
          <span className="text-[#9B2335]">Shaanxi </span>
          and
          <span className="text-[#9B2335]"> Gansu</span>
        </motion.h2>

        {/* iPhone Liquid Glass Map Stage */}
        <motion.div
          data-map-glass-frame
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full rounded-[28px] md:rounded-[34px] p-4 sm:p-6 md:p-8 bg-white/40 backdrop-blur-lg backdrop-saturate-[1.85] border-[1.5px] border-white/95 ring-1 ring-[#b8ab9a]/35 shadow-[0_30px_80px_-12px_rgba(26,26,26,0.14),0_2px_10px_rgba(26,26,26,0.04),inset_0_2px_12px_rgba(255,255,255,0.95),inset_0_-2px_8px_rgba(26,26,26,0.04)] overflow-hidden"
          onClick={() => setTappedPlace(null)}
        >
          {/* Top curved iPhone Liquid Glass gloss streak */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[28%] bg-gradient-to-b from-white/70 via-white/18 to-transparent"
          />
          {/* Diagonal frosted lens refraction highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/45 via-transparent to-[#ede3d4]/25"
          />
          {/* Crisp inner bevel glass ring */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[3px] rounded-[25px] md:rounded-[31px] border border-white/60"
          />

          <div className="relative z-10 w-full">
            <svg
              ref={svgRef}
              viewBox={SHAANXI_VIEWBOX}
              className="w-full h-auto select-none overflow-visible"
              role="img"
              aria-label="Interactive travel map of places across Shaanxi"
            >
              <defs>
                <linearGradient
                  id="xianLiquidGlassFill"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#ffffff" stopOpacity={0.82} />
                  <stop offset="45%" stopColor="#faf7f2" stopOpacity={0.56} />
                  <stop offset="100%" stopColor="#efe8dc" stopOpacity={0.62} />
                </linearGradient>
                <linearGradient
                  id="xianGlassGloss"
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#ffffff" stopOpacity={0.65} />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
                </linearGradient>
                <filter
                  id="xianLiquidShadow"
                  x="-10%"
                  y="-10%"
                  width="120%"
                  height="124%"
                >
                  <feDropShadow
                    dx="0"
                    dy="10"
                    stdDeviation="12"
                    floodColor="#1a1a1a"
                    floodOpacity="0.08"
                  />
                </filter>
              </defs>

              {/* Nested iPhone Liquid Glass Xi'an City Card */}
              <rect
                x="12"
                y="124"
                width="498"
                height="376"
                rx="22"
                fill="url(#xianLiquidGlassFill)"
                stroke="#ffffff"
                strokeOpacity={0.95}
                strokeWidth="1.6"
                filter="url(#xianLiquidShadow)"
                className="transition-colors duration-300"
              />
              <rect
                x="13"
                y="125"
                width="496"
                height="110"
                rx="21"
                fill="url(#xianGlassGloss)"
                className="pointer-events-none"
              />
              <rect
                x="12"
                y="124"
                width="498"
                height="376"
                rx="22"
                fill="none"
                stroke="#b8ab9a"
                strokeOpacity={0.35}
                strokeWidth="0.8"
                className="pointer-events-none"
              />

              {/* Delicate zoom hairlines linking Xi'an inset to Xi'an province */}
              <line
                x1="510"
                y1="265"
                x2="778"
                y2="500"
                stroke="#bfb5a6"
                strokeOpacity={0.8}
                strokeWidth="1"
                strokeDasharray="4 4"
              />
              <line
                x1="510"
                y1="455"
                x2="778"
                y2="536"
                stroke="#bfb5a6"
                strokeOpacity={0.8}
                strokeWidth="1"
                strokeDasharray="4 4"
              />

              {/* Enlarged Xi'an Urban Core Districts (interactive hover) */}
              <g>
                {XIAN_INSET_DISTRICTS.map((dist) => {
                  const isDistHovered = hoveredDistrict === dist.adcode;
                  return (
                    <path
                      key={dist.adcode}
                      d={dist.d}
                      fill={isDistHovered ? "#d8b7bc" : "#e5dfd4"}
                      fillOpacity={isDistHovered ? 0.94 : 0.78}
                      stroke="#ffffff"
                      strokeOpacity={0.92}
                      strokeWidth={isDistHovered ? 1.8 : 1.25}
                      strokeLinejoin="round"
                      className="transition-colors duration-200"
                      onMouseEnter={() => setHoveredDistrict(dist.adcode)}
                      onMouseLeave={() => setHoveredDistrict(null)}
                    />
                  );
                })}
              </g>

              {/* Subtle inset title */}
              <text
                x="34"
                y="158"
                className="fill-[#7d756c] font-serif italic text-[16px] tracking-[0.12em] pointer-events-none"
              >
                Xi&apos;an City
              </text>

              {/* Enlarged Shaanxi Province Regions (interactive hover) */}
              <g>
                {SHAANXI_REGIONS.map((region) => {
                  const isActive =
                    hoveredRegion === region.adcode ||
                    activePlace?.adcode === region.adcode;
                  return (
                    <path
                      key={region.adcode}
                      d={region.d}
                      fill={isActive ? "#d8b7bc" : "#e5dfd4"}
                      fillOpacity={isActive ? 0.94 : 0.78}
                      stroke="#ffffff"
                      strokeOpacity={0.92}
                      strokeWidth={isActive ? 2 : 1.4}
                      strokeLinejoin="round"
                      className="transition-colors duration-200"
                      onMouseEnter={() => setHoveredRegion(region.adcode)}
                      onMouseLeave={() => setHoveredRegion(null)}
                    />
                  );
                })}
              </g>

              {/* Subtle Province Watermark */}
              <text
                x="705"
                y="92"
                className="fill-[#968c7f]/75 font-serif italic text-[22px] tracking-[0.22em] pointer-events-none"
              >
                SHAANXI
              </text>

              {/* All 26 Places Pins with Hover Effects */}
              <g>
                {AGENCY_PLACES.map((place) => {
                  const isActive = activePlace?.id === place.id;
                  const isDimmed = Boolean(activePlace) && !isActive;
                  const { dx, dy, anchor } = getLabelPlacement(place.labelPos);

                  return (
                    <g
                      key={place.id}
                      transform={`translate(${place.x}, ${place.y})`}
                      role="button"
                      tabIndex={0}
                      aria-label={place.name}
                      className="cursor-pointer transition-opacity duration-200 focus:outline-none"
                      style={{ opacity: isDimmed ? 0.18 : 1 }}
                      onMouseEnter={() => setHoveredPlace(place)}
                      onMouseLeave={() => setHoveredPlace(null)}
                      onFocus={() => setHoveredPlace(place)}
                      onBlur={() => setHoveredPlace(null)}
                      onClick={(e) => {
                        e.stopPropagation();
                        setTappedPlace((prev) =>
                          prev?.id === place.id ? null : place
                        );
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setTappedPlace((prev) =>
                            prev?.id === place.id ? null : place
                          );
                        }
                      }}
                    >
                      {/* Generous invisible hit area for responsive hovering */}
                      <circle cx={0} cy={-8} r={16} fill="transparent" />

                      {/* Ground shadow at pin tip */}
                      <ellipse
                        cx={0}
                        cy={0.5}
                        rx={isActive ? 6 : 4.2}
                        ry={isActive ? 2.2 : 1.5}
                        fill="#1a1a1a"
                        fillOpacity={isActive ? 0.22 : 0.14}
                        className="transition-all duration-200"
                      />

                      {/* Active ground halo rings */}
                      {isActive && (
                        <>
                          <ellipse
                            cx={0}
                            cy={0}
                            rx={13}
                            ry={5.5}
                            fill="#9B2335"
                            fillOpacity={0.14}
                          />
                          <ellipse
                            cx={0}
                            cy={0}
                            rx={8.5}
                            ry={3.5}
                            fill="none"
                            stroke="#9B2335"
                            strokeOpacity={0.5}
                            strokeWidth="1.2"
                          />
                        </>
                      )}

                      {/* Sculpted editorial map pin */}
                      <g
                        className="transition-transform duration-200 ease-out"
                        style={{
                          transformBox: "fill-box",
                          transformOrigin: "50% 100%",
                          transform: isActive
                            ? "translateY(-1.5px) scale(1.22)"
                            : "translateY(0px) scale(1)",
                        }}
                      >
                        <path
                          d="M 0 0 C -2.1 -4.4 -5.5 -7.4 -5.5 -11 A 5.5 5.5 0 0 1 5.5 -11 C 5.5 -7.4 2.1 -4.4 0 0 Z"
                          fill={isActive ? "#9B2335" : "#1a1a1a"}
                          stroke="#faf9f7"
                          strokeWidth="1.4"
                          strokeLinejoin="round"
                          className="transition-colors duration-200"
                        />
                        {place.anchor ? (
                          <path
                            d="M 0 -13.3 L 2.3 -11 L 0 -8.7 L -2.3 -11 Z"
                            fill={isActive ? "#faf9f7" : "#DFBE7D"}
                            className="transition-colors duration-200"
                          />
                        ) : (
                          <circle cx={0} cy={-11} r={1.9} fill="#faf9f7" />
                        )}
                      </g>

                      {/* Anchor labels render only while resting or active on that pin */}
                      {place.anchor && !activePlace && (
                        <text
                          x={dx}
                          y={dy}
                          textAnchor={anchor}
                          className="text-[11px] font-sans fill-[#5b554f]/85 font-normal pointer-events-none"
                          style={{
                            paintOrder: "stroke",
                            stroke: "#faf9f7",
                            strokeWidth: "3.5px",
                            strokeLinejoin: "round",
                          }}
                        >
                          {place.name}
                        </text>
                      )}
                    </g>
                  );
                })}
              </g>
            </svg>
          </div>

          {/* Desktop Hover-Only Floating Card (portaled & clamped so it never clips or touches headings) */}
          {isClient &&
            createPortal(
              <AnimatePresence>
                {activePlace && (
                  <FloatingPlaceCard
                    key={activePlace.id}
                    place={activePlace}
                    svgRef={svgRef}
                    onPinOffscreen={handlePinOffscreen}
                  />
                )}
              </AnimatePresence>,
              document.body
            )}

          {/* Mobile Tap-Only Card */}
          <AnimatePresence>
            {tappedPlace && (
              <motion.div
                key={tappedPlace.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.2 }}
                className={`z-10 md:hidden mt-6 ${ACETERNITY_CARD_SHELL}`}
                onClick={(e) => e.stopPropagation()}
              >
                <PlaceCardContent place={tappedPlace} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
