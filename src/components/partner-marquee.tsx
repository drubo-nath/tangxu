import type { BrandPartner } from "@/data/partners";

interface PartnerMarqueeProps {
  partners: BrandPartner[];
  /** Matches the surrounding section background so edge fade masks blend cleanly. */
  surface: "crimson" | "dark";
}

export default function PartnerMarquee({
  partners,
  surface,
}: PartnerMarqueeProps) {
  const halfTrack = [...partners, ...partners];
  const isDark = surface === "dark";

  const fadeMaskClass = isDark ? "from-[#1c1c1c]" : "from-[#7E1C2B]";

  return (
    <div className="partner-marquee-viewport relative w-full overflow-hidden">
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 md:w-40 z-10 bg-gradient-to-r ${fadeMaskClass} to-transparent`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 md:w-40 z-10 bg-gradient-to-l ${fadeMaskClass} to-transparent`}
      />

      <div className="partner-marquee-track motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-5 motion-reduce:px-6">
        {[false, true].map((isClone) => (
          <div
            key={isClone ? "clone" : "primary"}
            aria-hidden={isClone || undefined}
            className={`flex items-center gap-6 sm:gap-10 pr-6 sm:pr-10 ${
              isClone ? "motion-reduce:hidden" : "motion-reduce:contents"
            }`}
          >
            {halfTrack.map((partner, idx) => {
              const sizeClass = isDark
                ? partner.footerSizeClass
                : partner.marqueeSizeClass;
              const toneClass = isDark
                ? partner.id === "yuchen"
                  ? "brightness-0 invert contrast-200 opacity-75 group-hover:opacity-100"
                  : "opacity-65 group-hover:opacity-95"
                : partner.id === "yuchen"
                  ? "brightness-0 invert contrast-200 opacity-90 group-hover:opacity-100"
                  : "opacity-90 group-hover:opacity-100";

              return (
                <figure
                  key={`${isClone ? "clone" : "primary"}-${partner.id}-${idx}`}
                  className={`group shrink-0 flex items-center justify-center ${
                    isDark
                      ? "w-[144px] sm:w-[172px] h-[72px]"
                      : "w-[196px] sm:w-[224px] h-[112px]"
                  } ${
                    !isClone && idx >= partners.length
                      ? "motion-reduce:hidden"
                      : ""
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    loading="eager"
                    decoding="async"
                    className={`${sizeClass} max-w-[148px] object-contain transition-opacity duration-300 select-none ${toneClass}`}
                  />
                </figure>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
