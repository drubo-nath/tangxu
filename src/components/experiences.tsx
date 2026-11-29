"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Hotel,
  MapPin,
  Tag,
  X,
} from "lucide-react";
import {
  ALL_PACKAGES,
  PACKAGE_CATEGORIES,
  type PackageCategory,
  type PackageWithCategory,
} from "@/data/packages";

export type PackageTabId = "all" | PackageCategory["id"];

interface ExperiencesProps {
  onOpenCurate?: (packageName?: string) => void;
  selectedCategoryId?: PackageTabId;
  selectedSubcategoryId?: string;
  selectionVersion?: number;
}

const TABS: { id: PackageTabId; label: string; count: number }[] = [
  { id: "all", label: "All Journeys", count: ALL_PACKAGES.length },
  ...PACKAGE_CATEGORIES.map((cat) => ({
    id: cat.id as PackageTabId,
    label: cat.title,
    count: cat.subcategories.length,
  })),
];

function PackageCard({
  pkg,
  isHighlighted,
  onSelect,
}: {
  pkg: PackageWithCategory;
  isHighlighted?: boolean;
  onSelect: (pkg: PackageWithCategory) => void;
}) {
  const isWarmSand = pkg.surfaceVariant === "warm-sand";

  return (
    <article
      className={`group relative flex flex-col h-full rounded-2xl border transition-all duration-300 ${
        isWarmSand
          ? "bg-[#D5C3A3] border-black/20 hover:border-black/45"
          : "bg-[#F5F2EB] border-black/20 hover:border-black/45"
      } ${isHighlighted ? "ring-2 ring-[#9B2335] ring-offset-2" : ""}`}
    >
      {/* Top Landscape Image + Floating Corner Badges */}
      <button
        type="button"
        onClick={() => onSelect(pkg)}
        className="relative aspect-[1.23/1] w-full rounded-2xl overflow-hidden bg-[#e6dbc1] text-left cursor-pointer"
        aria-label={`Inspect ${pkg.name}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={pkg.image}
          alt={pkg.name}
          className="w-full h-full rounded-t-2xl object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />

        {/* Top-left stacked badges matching A&K */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex flex-wrap items-center gap-1.5 z-10 pointer-events-none">
          <span
            className={`rounded-[4px] px-2.5 py-1 ak-label leading-none shadow-xs ${
              isWarmSand
                ? "bg-[#C3AA84]/95 text-[#1a1a1a]"
                : "bg-white/95 text-[#1a1a1a]"
            }`}
          >
            {pkg.badge}
          </span>

          {pkg.offerBadge && (
            <span
              className={`rounded-[4px] px-2.5 py-1 ak-label leading-none shadow-xs ${
                pkg.offerBadge.toLowerCase() === "new"
                  ? "bg-[#1a1a1a] text-white"
                  : "bg-[#9B2335] text-white"
              }`}
            >
              {pkg.offerBadge}
            </span>
          )}
        </div>
      </button>

      {/* Card Body */}
      <div className="p-5 md:p-6 flex-1 flex flex-col justify-between">
        <div>
          {/* Serif Title (2-line alignment floor) */}
          <h3 className="font-serif text-[22px] xl:text-[24px] leading-[1.25] font-normal text-[#1a1a1a] line-clamp-2 min-h-[56px] xl:min-h-[60px]">
            <button
              type="button"
              onClick={() => onSelect(pkg)}
              className="text-left hover:text-[#9B2335] transition-colors cursor-pointer"
            >
              {pkg.name}
            </button>
          </h3>

          {/* Uppercase Metadata */}
          {/* <p className="mt-2.5 ak-label text-[#1a1a1a]/80">
            {pkg.duration} {pkg.stay}
          </p> */}

          {/* Optional Accent Highlight Tag Pill */}
          {/* {pkg.promoTag && (
            <div className="mt-3">
              <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#9B2335] text-white px-2.5 py-1 ak-label leading-none">
                <Tag className="w-3 h-3 shrink-0" />
                <span>{pkg.promoTag}</span>
              </span>
            </div>
          )} */}

          {/* Itinerary Stops */}
          <div className="mt-4">
            <span className="block ak-label text-[#1a1a1a] mb-1.5">
              Itinerary
            </span>
            <p className="ak-small text-[#1a1a1a]/75">
              {pkg.itineraryStops.join(" , ")}
            </p>
          </div>
        </div>

        {/* Hairline Footer: Price + Outlined Action Button */}
        <div className="mt-6 pt-4 border-t border-black/20 flex items-center justify-between gap-3">
          <p className="ak-small text-[#1a1a1a]">
            From{" "}
            <strong className="font-semibold">
              ${pkg.priceFrom.toLocaleString()}
            </strong>{" "}
            per guest.
          </p>

          <button
            type="button"
            onClick={() => onSelect(pkg)}
            className="h-10 px-4 rounded-[4px] border border-black/25 bg-transparent hover:border-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-white ak-small font-medium text-[#1a1a1a] transition-colors duration-200 shrink-0 cursor-pointer"
          >
            {pkg.ctaLabel}
          </button>
        </div>
      </div>
    </article>
  );
}

const emptySubscribe = () => () => {};

function useIsClient() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

function JourneyDetailModal({
  pkg,
  onClose,
  onInquire,
}: {
  pkg: PackageWithCategory | null;
  onClose: () => void;
  onInquire: (packageName: string) => void;
}) {
  const isClient = useIsClient();

  useEffect(() => {
    if (!pkg) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [pkg, onClose]);

  if (!isClient) return null;

  return createPortal(
    <AnimatePresence>
      {pkg && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="journey-detail-title"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-3xl bg-white border border-black/20 shadow-2xl overflow-hidden my-auto"
          >
            {/* Hero Image Banner */}
            <div className="relative h-[220px] sm:h-[290px] w-full bg-[#e6dbc1] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={pkg.image}
                alt={pkg.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />

              <div className="absolute top-4 left-4 right-14 flex flex-wrap items-center gap-2">
                <span className="rounded-[4px] bg-white/95 text-[#1a1a1a] px-2.5 py-1 ak-label">
                  {pkg.badge}
                </span>
                {pkg.offerBadge && (
                  <span className="rounded-[4px] bg-[#9B2335] text-white px-2.5 py-1 ak-label">
                    {pkg.offerBadge}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close journey details"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/95 hover:bg-white text-[#1a1a1a] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="absolute bottom-5 left-6 right-6 text-white">
                <span className="block ak-label text-white/80 mb-1">
                  {pkg.categoryTitle}
                </span>
                <h3
                  id="journey-detail-title"
                  className="font-serif text-2xl sm:text-3xl font-normal leading-tight text-white"
                >
                  {pkg.name}
                </h3>
              </div>
            </div>

            {/* A&K-style KPI Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-black/15 bg-[#F5F2EB] border-b border-black/15">
              <div className="px-5 py-3.5 flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#9B2335] shrink-0" />
                <div>
                  <span className="block ak-label text-[#6b6560]">
                    Duration
                  </span>
                  <span className="ak-small font-medium text-[#1a1a1a]">
                    {pkg.duration}
                  </span>
                </div>
              </div>
              <div className="px-5 py-3.5 flex items-center gap-2.5">
                <Hotel className="w-4 h-4 text-[#9B2335] shrink-0" />
                <div>
                  <span className="block ak-label text-[#6b6560]">
                    Stay
                  </span>
                  <span className="ak-small font-medium text-[#1a1a1a]">
                    {pkg.stay}
                  </span>
                </div>
              </div>
              <div className="px-5 py-3.5 flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#9B2335] shrink-0" />
                <div>
                  <span className="block ak-label text-[#6b6560]">
                    Starting From
                  </span>
                  <span className="ak-small font-semibold text-[#1a1a1a]">
                    ${pkg.priceFrom.toLocaleString()} per guest
                  </span>
                </div>
              </div>
            </div>

            {/* Detailed Narrative & Highlights */}
            <div className="p-6 md:p-8 space-y-6 bg-white">
              <div>
                <span className="block ak-label text-[#9B2335] mb-2">
                  Itinerary Route
                </span>
                <p className="ak-small text-[#1a1a1a]/80">
                  {pkg.itineraryStops.join(" • ")}
                </p>
              </div>

              <p className="ak-body text-[#6b6560]">{pkg.narrative}</p>

              <div className="p-5 bg-[#F5F2EB] border border-black/12 space-y-2.5">
                <span className="block ak-label text-[#1a1a1a]">
                  Signature Inclusions & Highlights
                </span>
                {pkg.highlights.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 ak-small">
                    <span className="text-[#9B2335] font-medium">—</span>
                    <span className="text-[#1a1a1a]/80">{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-3 rounded-[4px] border border-black/20 hover:border-black/50 ak-label text-[#1a1a1a] transition-colors cursor-pointer"
                >
                  Back to Journeys
                </button>

                <button
                  type="button"
                  onClick={() => onInquire(pkg.name)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[4px] bg-[#9B2335] hover:bg-[#7E1C2B] text-white ak-label transition-colors cursor-pointer"
                >
                  <span>Inquire About This Journey</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}

export default function Experiences({
  onOpenCurate,
  selectedCategoryId,
  selectedSubcategoryId,
  selectionVersion,
}: ExperiencesProps) {
  const [activeTab, setActiveTab] = useState<PackageTabId>("all");
  const [activePackage, setActivePackage] =
    useState<PackageWithCategory | null>(null);
  const [highlightedId, setHighlightedId] = useState<string | undefined>(
    undefined
  );

  // Carousel scroll tracking (for "All Journeys" horizontal track)
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Sync external selection when user picks a package from Navbar drawer
  useEffect(() => {
    if (!selectedCategoryId) return;
    setActiveTab(selectedCategoryId);
    setHighlightedId(selectedSubcategoryId);

    if (selectedSubcategoryId) {
      const matched = ALL_PACKAGES.find((p) => p.id === selectedSubcategoryId);
      if (matched) {
        setActivePackage(matched);
      }
    }
  }, [selectedCategoryId, selectedSubcategoryId, selectionVersion]);

  const visiblePackages = useMemo(() => {
    if (activeTab === "all") return ALL_PACKAGES;
    const category = PACKAGE_CATEGORIES.find((c) => c.id === activeTab);
    if (!category) return ALL_PACKAGES;
    return category.subcategories.map((sub) => ({
      ...sub,
      categoryId: category.id,
      categoryTitle: category.title,
    }));
  }, [activeTab]);

  const isCarouselMode = activeTab === "all" && visiblePackages.length > 3;

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const current = el.scrollLeft;
    setCanScrollPrev(current > 8);
    setCanScrollNext(current < maxScroll - 8);
    setScrollProgress(maxScroll > 0 ? current / maxScroll : 0);
  }, []);

  useEffect(() => {
    if (!isCarouselMode) return;
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: 0, behavior: "auto" });
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [isCarouselMode, visiblePackages, updateScrollState]);

  const scrollByCard = (direction: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.querySelector<HTMLElement>("[data-package-slide]");
    const step = firstCard ? firstCard.offsetWidth + 24 : el.clientWidth * 0.85;
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  const handleInquire = (packageName?: string) => {
    setActivePackage(null);
    onOpenCurate?.(packageName);
  };

  return (
    <section
      id="experiences"
      className="relative z-10 bg-white border-t border-[#e8e4de] py-20 md:py-28 overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto px-6 md:px-10 lg:px-12">
        {/* A&K-Style Centered Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12">
          <h2 className="ak-h2 text-[#1a1a1a]">
            Where do you want to go?
          </h2>
        </div>

        {/* Horizontal Category Tabs with Full-Width Bottom Hairline */}
        <div className="border-b border-black/15 mb-10 md:mb-12">
          <div
            role="tablist"
            aria-label="Journey package categories"
            className="flex items-center justify-start sm:justify-center gap-6 md:gap-10 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setHighlightedId(undefined);
                  }}
                  className={`relative pb-4 text-[15px] md:text-[16px] whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? "text-[#1a1a1a] font-medium"
                      : "text-[#6b6560] hover:text-[#1a1a1a] font-normal"
                  }`}
                >
                  <span>
                    {tab.label}
                  </span>

                  {isActive && (
                    <motion.span
                      layoutId="package-tab-underline"
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#9B2335]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Package Showcase: 3-Up Carousel on "All Journeys" / 3-Col Grid on Filtered Categories */}
        {isCarouselMode ? (
          <div className="relative">
            {/* Circular Carousel Arrows (A&K Style) */}
            <button
              type="button"
              onClick={() => scrollByCard("prev")}
              disabled={!canScrollPrev}
              aria-label="Previous journeys"
              className={`hidden md:flex absolute -left-5 top-[42%] -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white border border-black/15 shadow-md items-center justify-center transition-all duration-200 cursor-pointer ${
                canScrollPrev
                  ? "text-[#1a1a1a] hover:border-[#1a1a1a] hover:scale-105 opacity-100"
                  : "text-black/25 opacity-0 pointer-events-none"
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => scrollByCard("next")}
              disabled={!canScrollNext}
              aria-label="Next journeys"
              className={`hidden md:flex absolute -right-5 top-[42%] -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white border border-black/15 shadow-md items-center justify-center transition-all duration-200 cursor-pointer ${
                canScrollNext
                  ? "text-[#1a1a1a] hover:border-[#1a1a1a] hover:scale-105 opacity-100"
                  : "text-black/25 opacity-0 pointer-events-none"
              }`}
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Horizontal 3-Column Scroll-Snap Track */}
            <div
              ref={trackRef}
              onScroll={updateScrollState}
              className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {visiblePackages.map((pkg) => (
                <div
                  key={pkg.id}
                  data-package-slide
                  className="snap-start shrink-0 w-[88%] sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)]"
                >
                  <PackageCard
                    pkg={pkg}
                    isHighlighted={highlightedId === pkg.id}
                    onSelect={setActivePackage}
                  />
                </div>
              ))}
            </div>

            {/* Subtle Mobile Arrows + Carousel Progress Hairline */}
            <div className="mt-7 flex items-center justify-between gap-4">
              <div className="flex-1 h-[2px] bg-black/10 relative overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 bg-[#9B2335] transition-all duration-200"
                  style={{
                    width: `${Math.max(28, 28 + scrollProgress * 72)}%`,
                  }}
                />
              </div>

              <div className="flex items-center gap-2 md:hidden">
                <button
                  type="button"
                  onClick={() => scrollByCard("prev")}
                  disabled={!canScrollPrev}
                  aria-label="Previous journeys"
                  className="w-9 h-9 rounded-full border border-black/20 flex items-center justify-center text-[#1a1a1a] disabled:opacity-30 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollByCard("next")}
                  disabled={!canScrollNext}
                  aria-label="Next journeys"
                  className="w-9 h-9 rounded-full border border-black/20 flex items-center justify-center text-[#1a1a1a] disabled:opacity-30 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {visiblePackages.map((pkg) => (
                <PackageCard
                  key={pkg.id}
                  pkg={pkg}
                  isHighlighted={highlightedId === pkg.id}
                  onSelect={setActivePackage}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        )}

        {/* Bottom Centered Primary CTA (A&K "VIEW ALL / JOURNEY FINDER" Style) */}
        <div className="mt-12 md:mt-14 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => handleInquire()}
            className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-[4px] bg-[#1a1a1a] hover:bg-[#333333] text-white ak-label transition-colors duration-200 cursor-pointer"
          >
            <span>Curate a Bespoke Journey</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>

          {activeTab !== "all" && (
            <button
              type="button"
              onClick={() => setActiveTab("all")}
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-[4px] border border-black/20 hover:border-[#1a1a1a] text-[#1a1a1a] ak-label transition-colors duration-200 cursor-pointer"
            >
              View All {ALL_PACKAGES.length} Journeys
            </button>
          )}
        </div>
      </div>

      {/* Package Dossier Modal */}
      <JourneyDetailModal
        pkg={activePackage}
        onClose={() => setActivePackage(null)}
        onInquire={(pkgName) => handleInquire(pkgName)}
      />
    </section>
  );
}
