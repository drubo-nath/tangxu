"use client";

import {
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
  useCallback,
} from "react";
import type { PackageCategory } from "@/data/packages";

interface HeroSlide {
  id: string;
  categoryId: PackageCategory["id"];
  eyebrow: string;
  title: string;
  ctaLabel: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  imagePosition: string;
  nextUpSummary: string;
}

interface HeroProps {
  onOpenCurate?: () => void;
  onSelectCategory?: (categoryId: PackageCategory["id"]) => void;
}

const VIDEOS = [
  "/Hero_Section_Videos/heroSection1.mp4",
  "/Hero_Section_Videos/heroSection2.mp4",
];

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "city-breaks",
    categoryId: "city-breaks",
    eyebrow: "City Breaks · 2–3 Days",
    title: "Exceptional experiences connecting you to the soul of China",
    ctaLabel: "Explore City Breaks",
    image: "/images/hero/explore-tv-tower.jpg",
    imageWidth: 1800,
    imageHeight: 1225,
    imageAlt:
      "Golden sun descending behind the Xi'an Ming City Wall watchtowers and crimson banners",
    imagePosition: "object-[56%_center]",
    nextUpSummary: "Private Xi'an Ramparts & Yisu Opera Journeys",
  },
  {
    id: "countryside-escapes",
    categoryId: "countryside-escapes",
    eyebrow: "Countryside & Escapes · Qinling Highlands",
    title: "Secluded mountain sanctuaries above Silk Road valleys",
    ctaLabel: "Explore Escapes",
    image: "/images/hero/qin-01.png",
    imageWidth: 2500,
    imageHeight: 1667,
    imageAlt:
      "Infinity pool terrace overlooking forested Qinling peaks at Huanxi Mountain Resort",
    imagePosition: "object-[24%_center]",
    nextUpSummary: "Huanxi Mountain Sanctuary & Jingyu Valley Retreats",
  },
  {
    id: "grand-tours",
    categoryId: "grand-tours",
    eyebrow: "Grand Tours · 5–7 Days",
    title: "Week-long passages through millennia of living dynasty",
    ctaLabel: "Explore Grand Tours",
    image: "/images/hero/image1.png",
    imageWidth: 3840,
    imageHeight: 2560,
    imageAlt:
      "Panoramic view across Emperor Qin Shi Huang's terracotta legions in Pit 1",
    imagePosition: "object-[48%_center]",
    nextUpSummary: "Terracotta Pit 1, Lishan & Sacred Mount Hua Odyssey",
  },
];

function getVisualSlides(track: HTMLDivElement): HTMLElement[] {
  return Array.from(
    track.querySelectorAll<HTMLElement>("[data-hero-slide]")
  ).sort((a, b) => a.offsetLeft - b.offsetLeft);
}

function getSlideCenteredLeft(track: HTMLDivElement, slide: HTMLElement): number {
  return slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2;
}

function findNearestSlide(track: HTMLDivElement) {
  const slides = Array.from(
    track.querySelectorAll<HTMLElement>("[data-hero-slide]")
  );
  const trackCenter = track.scrollLeft + track.clientWidth / 2;

  let closest = slides[0];
  let minDistance = Number.POSITIVE_INFINITY;

  for (const slide of slides) {
    const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
    const distance = Math.abs(slideCenter - trackCenter);
    if (distance < minDistance) {
      minDistance = distance;
      closest = slide;
    }
  }

  return {
    slideEl: closest,
    originalIndex: Number(closest?.dataset.slideIndex ?? 0),
  };
}

export default function Hero(_props: HeroProps) {
  const [activeVideo, setActiveVideo] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);
  const [liveStatus, setLiveStatus] = useState("");
  const [isPaused, setIsPaused] = useState(false);

  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const trackRef = useRef<HTMLDivElement>(null);

  const pendingTargetRef = useRef<number | null>(null);
  const lastRequestedFromLeftRef = useRef<number | null>(null);
  const lastSettledIndexRef = useRef(0);
  const userInitiatedRef = useRef(false);
  const isDomOrderTripRef = useRef(false);
  const queuedDirectionRef = useRef<-1 | 1 | null>(null);
  const isHoveredRef = useRef(false);
  const isFocusedWithinRef = useRef(false);

  const setVideoRef = useCallback(
    (index: number) => (el: HTMLVideoElement | null) => {
      videoRefs.current[index] = el;
    },
    []
  );

  // Auto-cycle background hero videos every 9s
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveVideo((prev) => (prev + 1) % VIDEOS.length);
    }, 9000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) return;
      if (index === activeVideo) {
        video.play().catch(() => {});
      } else {
        video.pause();
        video.currentTime = 0;
      }
    });
  }, [activeVideo]);

  const prefersReducedMotion = useCallback(() => {
    return (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  const applyParkingOrder = useCallback(
    (
      track: HTMLDivElement,
      currentIndex: number | null,
      anchorSlide: HTMLElement | null | undefined,
      lockOverflow: boolean
    ) => {
      const targetAnchor = anchorSlide ?? findNearestSlide(track).slideEl;
      if (!targetAnchor) return;

      const beforeLeft = targetAnchor.offsetLeft;
      const prevCurrent = track.style.getPropertyValue("--current");
      const nextCurrent = currentIndex === null ? "" : String(currentIndex);

      if (prevCurrent === nextCurrent) return;

      const prevSnap = track.style.scrollSnapType;
      track.style.scrollSnapType = "none";

      if (lockOverflow) {
        track.style.overflowX = "hidden";
      }

      if (nextCurrent === "") {
        track.style.removeProperty("--current");
      } else {
        track.style.setProperty("--current", nextCurrent);
      }

      const afterLeft = targetAnchor.offsetLeft;
      const delta = afterLeft - beforeLeft;
      if (delta !== 0) {
        track.scrollLeft += delta;
      }

      track.style.scrollSnapType = prevSnap;

      if (lockOverflow) {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            if (trackRef.current) {
              trackRef.current.style.overflowX = "";
            }
          });
        });
      }
    },
    []
  );

  // Initialize CSS-order looping without flashing or shifting page scroll
  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    if (!CSS.supports("order: sibling-count()")) {
      track.style.setProperty("--children-count", String(HERO_SLIDES.length));
    }

    const firstSlide = track.querySelector<HTMLElement>(
      '[data-slide-index="0"]'
    );
    applyParkingOrder(track, 0, firstSlide, false);

    if (firstSlide) {
      const prevSnap = track.style.scrollSnapType;
      track.style.scrollSnapType = "none";
      track.scrollLeft = getSlideCenteredLeft(track, firstSlide);
      track.style.scrollSnapType = prevSnap;
    }

    lastSettledIndexRef.current = 0;
  }, [applyParkingOrder]);

  const stepByDirection = useCallback(
    (direction: -1 | 1, fromUser = true) => {
      const track = trackRef.current;
      if (!track) return;

      if (isDomOrderTripRef.current) {
        queuedDirectionRef.current = direction;
        return;
      }

      const visualSlides = getVisualSlides(track);
      if (visualSlides.length === 0) return;

      let baseVisualIndex: number;
      if (pendingTargetRef.current !== null) {
        const pendingIdx = visualSlides.findIndex(
          (el) => Number(el.dataset.slideIndex) === pendingTargetRef.current
        );
        baseVisualIndex =
          pendingIdx !== -1
            ? pendingIdx
            : visualSlides.indexOf(findNearestSlide(track).slideEl);
      } else {
        baseVisualIndex = visualSlides.indexOf(findNearestSlide(track).slideEl);
      }

      const nextVisualIndex = baseVisualIndex + direction;
      if (nextVisualIndex < 0 || nextVisualIndex >= visualSlides.length) {
        return;
      }

      const targetSlide = visualSlides[nextVisualIndex];
      const targetOriginalIndex = Number(targetSlide.dataset.slideIndex ?? 0);

      userInitiatedRef.current = fromUser;
      pendingTargetRef.current = targetOriginalIndex;
      lastRequestedFromLeftRef.current = track.scrollLeft;
      setActiveSlide(targetOriginalIndex);

      const currentCenter = track.scrollLeft + track.clientWidth / 2;
      const targetCenter = targetSlide.offsetLeft + targetSlide.offsetWidth / 2;

      track.scrollBy({
        left: targetCenter - currentCenter,
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    },
    [prefersReducedMotion]
  );

  const goToMarker = useCallback(
    (targetIndex: number) => {
      const track = trackRef.current;
      if (!track) return;

      const currentNearest = findNearestSlide(track);
      if (
        targetIndex === currentNearest.originalIndex &&
        pendingTargetRef.current === null
      ) {
        return;
      }

      userInitiatedRef.current = true;
      queuedDirectionRef.current = null;
      isDomOrderTripRef.current = true;
      pendingTargetRef.current = targetIndex;
      setActiveSlide(targetIndex);

      // Reset to natural DOM order cleanly before direct scroll
      applyParkingOrder(track, null, currentNearest.slideEl, false);
      lastRequestedFromLeftRef.current = track.scrollLeft;

      const targetEl = track.querySelector<HTMLElement>(
        `[data-slide-index="${targetIndex}"]`
      );
      if (!targetEl) return;

      track.scrollTo({
        left: getSlideCenteredLeft(track, targetEl),
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    },
    [applyParkingOrder, prefersReducedMotion]
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let rafId = 0;
    let fallbackTimer: ReturnType<typeof setTimeout> | undefined;
    const hasScrollEnd = "onscrollend" in window;

    const handleSettle = () => {
      if (
        pendingTargetRef.current !== null &&
        lastRequestedFromLeftRef.current !== null &&
        Math.abs(track.scrollLeft - lastRequestedFromLeftRef.current) < 2
      ) {
        return;
      }

      const settled = findNearestSlide(track);
      const settledIndex = settled.originalIndex;
      const replayDir = queuedDirectionRef.current;
      const wasDomTrip = isDomOrderTripRef.current;

      pendingTargetRef.current = null;
      lastRequestedFromLeftRef.current = null;
      isDomOrderTripRef.current = false;
      queuedDirectionRef.current = null;

      applyParkingOrder(
        track,
        settledIndex,
        settled.slideEl,
        replayDir === null
      );

      setActiveSlide(settledIndex);

      if (
        settledIndex !== lastSettledIndexRef.current &&
        userInitiatedRef.current
      ) {
        const slide = HERO_SLIDES[settledIndex];
        setLiveStatus(
          `Slide ${settledIndex + 1} of ${HERO_SLIDES.length}: ${slide.eyebrow}`
        );
      }

      lastSettledIndexRef.current = settledIndex;
      userInitiatedRef.current = false;

      if (wasDomTrip && replayDir !== null) {
        requestAnimationFrame(() => {
          stepByDirection(replayDir, true);
        });
      }
    };

    const handleScroll = () => {
      if (pendingTargetRef.current === null) {
        userInitiatedRef.current = true;
      }

      if (pendingTargetRef.current === null && rafId === 0) {
        rafId = requestAnimationFrame(() => {
          rafId = 0;
          if (!trackRef.current || pendingTargetRef.current !== null) return;
          const { originalIndex } = findNearestSlide(trackRef.current);
          setActiveSlide((prev) =>
            prev === originalIndex ? prev : originalIndex
          );
        });
      }

      if (!hasScrollEnd) {
        if (fallbackTimer) clearTimeout(fallbackTimer);
        fallbackTimer = setTimeout(handleSettle, 140);
      }
    };

    const handleResize = () => {
      if (!trackRef.current) return;
      const currentEl = trackRef.current.querySelector<HTMLElement>(
        `[data-slide-index="${lastSettledIndexRef.current}"]`
      );
      if (currentEl) {
        const prevSnap = trackRef.current.style.scrollSnapType;
        trackRef.current.style.scrollSnapType = "none";
        trackRef.current.scrollLeft = getSlideCenteredLeft(
          trackRef.current,
          currentEl
        );
        trackRef.current.style.scrollSnapType = prevSnap;
      }
    };

    track.addEventListener("scroll", handleScroll, { passive: true });
    if (hasScrollEnd) {
      track.addEventListener("scrollend", handleSettle);
    }
    window.addEventListener("resize", handleResize);

    return () => {
      track.removeEventListener("scroll", handleScroll);
      if (hasScrollEnd) {
        track.removeEventListener("scrollend", handleSettle);
      }
      window.removeEventListener("resize", handleResize);
      if (rafId) cancelAnimationFrame(rafId);
      if (fallbackTimer) clearTimeout(fallbackTimer);
    };
  }, [applyParkingOrder, stepByDirection]);

  useEffect(() => {
    const syncPause = () => {
      setIsPaused(
        isHoveredRef.current ||
          isFocusedWithinRef.current ||
          (typeof document !== "undefined" && document.hidden)
      );
    };

    document.addEventListener("visibilitychange", syncPause);
    return () => document.removeEventListener("visibilitychange", syncPause);
  }, []);

  useEffect(() => {
    if (isPaused || prefersReducedMotion()) return;

    const timer = setInterval(() => {
      if (
        isHoveredRef.current ||
        isFocusedWithinRef.current ||
        document.hidden ||
        pendingTargetRef.current !== null
      ) {
        return;
      }
      stepByDirection(1, false);
    }, 6800);

    return () => clearInterval(timer);
  }, [isPaused, prefersReducedMotion, stepByDirection]);

  return (
    <section
      id="hero"
      className="sticky top-0 min-h-[100svh] lg:h-screen w-full overflow-hidden flex flex-col justify-end z-0"
    >
      {/* Full-bleed motion video backgrounds remain wide-open and clearly visible */}
      {VIDEOS.map((src, i) => (
        <div
          key={src}
          className={`absolute inset-0 w-full h-full transition-opacity duration-[2000ms] ease-in-out ${
            activeVideo === i ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden={activeVideo !== i}
        >
          <video
            ref={setVideoRef(i)}
            src={src}
            className="absolute inset-0 w-full h-full object-cover"
            autoPlay={i === 0}
            loop
            muted
            playsInline
            preload={i === 0 || activeVideo === i ? "auto" : "metadata"}
          />
        </div>
      ))}

      {/* Delicate edge scrim matching A&K video overlay contrast without hiding motion */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/55 pointer-events-none" />

      {/* Subtle Hero Carousel Overlay */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured Tangxu Journeys"
        className="relative z-10 flex-1 w-full flex flex-col justify-between pt-24 sm:pt-28 pb-8 sm:pb-12"
        onMouseEnter={() => {
          isHoveredRef.current = true;
          setIsPaused(true);
        }}
        onMouseLeave={() => {
          isHoveredRef.current = false;
          setIsPaused(isFocusedWithinRef.current || document.hidden);
        }}
        onFocusCapture={() => {
          isFocusedWithinRef.current = true;
          setIsPaused(true);
        }}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            isFocusedWithinRef.current = false;
            setIsPaused(isHoveredRef.current || document.hidden);
          }
        }}
      >
        {/* Center Hero Track: Left Headline + Right High-Res Image over Open Video */}
        <div
          ref={trackRef}
          tabIndex={0}
          role="group"
          aria-label="Hero journey slides"
          className="hero-glass-track w-full my-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          onKeyDown={(e) => {
            if (e.target !== e.currentTarget) return;
            if (e.key === "ArrowRight") {
              e.preventDefault();
              stepByDirection(1, true);
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              stepByDirection(-1, true);
            }
          }}
        >
          {HERO_SLIDES.map((slide, index) => (
            <div
              key={slide.id}
              data-hero-slide=""
              data-slide-index={index}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${HERO_SLIDES.length}`}
              className="hero-glass-slide w-full py-2 sm:py-4"
            >
              <div className="max-w-[1400px] mx-auto px-5 sm:px-6 md:px-12 lg:px-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 sm:gap-8 lg:gap-12">
                {/* Left Column: Clean Editorial Headline aligned to Navbar & Intro */}
                <div className="w-full md:flex-1 md:max-w-[660px] lg:max-w-[740px]">
                  <h1 className="ak-hero text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.32)]">
                    {slide.title}
                  </h1>
                </div>

                {/* Right Column: Compact Screen-Responsive Image Frame */}
                <div className="self-end md:self-auto md:ml-auto w-[min(54vw,200px)] sm:w-[clamp(180px,18.5vw,290px)] shrink-0">
                  <div className="relative aspect-[4/3] sm:aspect-[0.80] w-full overflow-hidden bg-black/20">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={slide.image}
                      alt={slide.imageAlt}
                      width={slide.imageWidth}
                      height={slide.imageHeight}
                      fetchPriority={index === 0 ? "high" : "low"}
                      loading={index === 0 ? undefined : "lazy"}
                      decoding="async"
                      className={`w-full h-full object-cover ${slide.imagePosition}`}
                    />
                    <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/20" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Screen-reader live slide status (silent until user interaction settles) */}
        <p className="sr-only" role="status" aria-live="polite">
          {liveStatus}
        </p>

        {/* Subtle Three Straight Horizontal Line Slide Indicator */}
        <nav
          aria-label="Choose a hero slide"
          className="w-full max-w-[1400px] mx-auto px-5 sm:px-6 md:px-12 lg:px-16 flex items-center justify-center gap-2.5"
        >
          {HERO_SLIDES.map((slide, index) => {
            const isActive = activeSlide === index;
            return (
              <button
                key={slide.id}
                type="button"
                aria-current={isActive ? "true" : undefined}
                aria-label={`Slide ${index + 1} of ${HERO_SLIDES.length}: ${slide.eyebrow}`}
                onMouseDown={(e) => e.preventDefault()}
                onClick={(e) => {
                  if (e.detail > 0) {
                    e.currentTarget.blur();
                  }
                  goToMarker(index);
                }}
                className="group h-6 min-w-[36px] flex items-center justify-center cursor-pointer touch-manipulation focus:outline-none"
              >
                <span
                  className={`block transition-all duration-300 group-focus-visible:outline-1 group-focus-visible:outline-offset-4 group-focus-visible:outline-white/75 ${
                    isActive
                      ? "w-11 sm:w-14 h-[2px] bg-white"
                      : "w-7 sm:w-9 h-[1px] bg-white/40 group-hover:bg-white/75"
                  }`}
                />
              </button>
            );
          })}
        </nav>
      </div>
    </section>
  );
}
