"use client";

import { useEffect, useState, useSyncExternalStore, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Facebook, Instagram, X, Youtube } from "lucide-react";
import type { PackageCategory } from "@/data/packages";
import { BRAND_PARTNERS } from "@/data/partners";
import BrandLogo from "./brand-logo";
import PartnerMarquee from "./partner-marquee";

interface FooterProps {
  onOpenCurate?: () => void;
  onSelectPackage?: (
    categoryId: PackageCategory["id"],
    subcategoryId?: string
  ) => void;
}

const WHATSAPP_URL =
  "https://wa.me/60175451613?text=Hello%20Tangxu%20Travel%2C%20I%20would%20like%20to%20plan%20a%20private%20Xi%27an%20journey.";

const SOCIAL_LINKS = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/tangxu_travel",
    kind: "instagram" as const,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@TangXuTravel",
    kind: "youtube" as const,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/shaanxitangxutravel",
    kind: "facebook" as const,
  },
  {
    label: "WhatsApp",
    href: WHATSAPP_URL,
    kind: "whatsapp" as const,
  },
];

const POPULAR_DESTINATIONS = [
  "Xi'an City Wall",
  "Terracotta Army",
  "Mount Hua",
  "Bell Tower",
  "Daming Palace",
  "Huaqing Palace",
  "Shiquan Ancient Town",
  "Huanxi Mountain",
  "Buckwheat Flower Sea",
  "Dami Buddha Temple",
  "Jingyu Valley",
] as const;

const TRAVELER_STYLES = [
  "Couples",
  "Family",
  "Group",
  "Honeymoons",
  "Solo",
] as const;

const WHAT_JOURNEYS: {
  label: string;
  categoryId?: PackageCategory["id"];
  subcategoryId?: string;
}[] = [
  { label: "All Journeys" },
  { label: "City Breaks", categoryId: "city-breaks" },
  { label: "Countryside & Escapes", categoryId: "countryside-escapes" },
  { label: "Grand Tours", categoryId: "grand-tours" },
  {
    label: "Two-Day City Route",
    categoryId: "city-breaks",
    subcategoryId: "two-day-city",
  },
  {
    label: "TongChen Heritage",
    categoryId: "city-breaks",
    subcategoryId: "tongchen-three-day",
  },
  {
    label: "TongChen Escape",
    categoryId: "countryside-escapes",
    subcategoryId: "tongchen-two-day",
  },
  {
    label: "Huanxi Mountain Retreat",
    categoryId: "countryside-escapes",
    subcategoryId: "huanxi-three-day",
  },
  {
    label: "YuChen Sanctuary",
    categoryId: "countryside-escapes",
    subcategoryId: "yuchen-three-day",
  },
  {
    label: "Valley & Qin Route",
    categoryId: "grand-tours",
    subcategoryId: "five-six-day",
  },
  {
    label: "Grand Chang'an & Mount Hua",
    categoryId: "grand-tours",
    subcategoryId: "seven-day",
  },
];

type PolicyDocKey = "privacy" | "terms";

const POLICY_DOCS: Record<
  PolicyDocKey,
  { title: string; updated: string; paragraphs: string[] }
> = {
  privacy: {
    title: "Privacy Policy",
    updated: "Tangxu Travel · Private Concierge Standard",
    paragraphs: [
      "Tangxu Travel collects only the contact details, travel dates, and itinerary preferences you voluntarily share when submitting an inquiry or communicating with our Xi'an concierge desk.",
      "Your details are used solely to design and coordinate private itineraries, hospitality bookings, and requested ground logistics across Xi'an, Shaanxi, and Gansu. We never sell or share guest information with third-party marketers.",
      "For data access or deletion requests, write directly to concierge@tangxutravel.com.",
    ],
  },
  terms: {
    title: "Booking Conditions & Terms",
    updated: "Tangxu Travel · Bespoke Journey Conditions",
    paragraphs: [
      "All itineraries showcased on Tangxu Travel serve as curated frameworks and are individually tailored prior to confirmation based on season, private permit availability, and preferred accommodations.",
      "Pricing, inclusions, cancellation schedules, and private transport arrangements are confirmed in writing by your dedicated Journey Architect before any deposit or booking commitment.",
      "For full booking conditions or institutional B2B agreements, contact concierge@tangxutravel.com or partners@tangxutravel.com.",
    ],
  },
};

const emptySubscribe = () => () => {};

function useIsClient() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9.5 8.5c.3 0 .6.2.7.5l.6 1.5c.1.3 0 .6-.2.8l-.7.6a6.5 6.5 0 0 0 2.6 2.6l.6-.7c.2-.2.5-.3.8-.2l1.5.6c.3.1.5.4.5.7v1.1c0 .6-.5 1-1 1A7.5 7.5 0 0 1 8.4 9.5c0-.5.4-1 1.1-1Z" />
    </svg>
  );
}

function renderSocialIcon(kind: (typeof SOCIAL_LINKS)[number]["kind"]) {
  switch (kind) {
    case "instagram":
      return <Instagram className="w-4 h-4" />;
    case "youtube":
      return <Youtube className="w-4 h-4" />;
    case "facebook":
      return <Facebook className="w-4 h-4" />;
    case "whatsapp":
      return <WhatsAppIcon className="w-4 h-4" />;
  }
}

const FOOTER_HEADING_CLASS = "ak-label text-white mb-4";

const FOOTER_LINK_CLASS =
  "ak-small leading-[1.9] text-[#c7c2ba] hover:text-white transition-colors text-left cursor-pointer";

export default function Footer({
  onOpenCurate,
  onSelectPackage,
}: FooterProps = {}) {
  const [activePolicy, setActivePolicy] = useState<PolicyDocKey | null>(null);
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);
  const isClient = useIsClient();

  useEffect(() => {
    if (!activePolicy) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActivePolicy(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activePolicy]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleJourneyClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    categoryId?: PackageCategory["id"],
    subcategoryId?: string
  ) => {
    e.preventDefault();
    if (categoryId) {
      onSelectPackage?.(categoryId, subcategoryId);
    }
    setTimeout(() => scrollToSection("experiences"), 40);
  };

  const handleNewsletterSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned) return;
    setSubscribedEmail(cleaned);
    setFirstName("");
    setEmail("");
  };

  const policyDoc = activePolicy ? POLICY_DOCS[activePolicy] : null;
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="footer"
      className="relative z-10 bg-[#1c1c1c] text-white border-t border-white/10"
    >
      {/* 1. Newsletter Signup Bar */}
      <div className="border-b border-white/[0.1] py-8 md:py-9">
        <div className="max-w-[1240px] mx-auto px-6 lg:px-12 flex flex-col lg:flex-row items-center justify-center gap-4 lg:gap-7">
          <span className="ak-label text-white shrink-0">
            SIGN UP TO OUR NEWSLETTER
          </span>

          {subscribedEmail ? (
            <div className="flex flex-wrap items-center justify-center gap-4 ak-small text-[#d6d1c9] py-2">
              <span>
                Subscribed{" "}
                <strong className="font-medium text-white">
                  {subscribedEmail}
                </strong>{" "}
                for Xi&apos;an &amp; Silk Road dispatches.
              </span>
              <button
                type="button"
                onClick={() => setSubscribedEmail(null)}
                className="ak-label text-white/75 underline underline-offset-4 hover:text-white cursor-pointer"
              >
                Update
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleNewsletterSubmit}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full max-w-2xl lg:w-auto"
            >
              <label htmlFor="footer-newsletter-name" className="sr-only">
                First name
              </label>
              <input
                id="footer-newsletter-name"
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="First name"
                className="h-11 sm:w-[220px] px-4 bg-white text-[#1a1a1a] placeholder:text-[#7a7570] ak-small rounded-none border border-white focus:outline-none focus:ring-1 focus:ring-[#DFBE7D]"
              />
              <label htmlFor="footer-newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="youremail@example.com"
                className="h-11 sm:w-[250px] px-4 bg-white text-[#1a1a1a] placeholder:text-[#7a7570] ak-small rounded-none border border-white focus:outline-none focus:ring-1 focus:ring-[#DFBE7D]"
              />
              <button
                type="submit"
                className="h-11 px-7 bg-[#0d0d0d] border border-white/85 text-white ak-label rounded-none hover:bg-white hover:text-[#111111] transition-colors cursor-pointer shrink-0"
              >
                SUBSCRIBE
              </button>
            </form>
          )}
        </div>
      </div>

      {/* 2. Horizontally Scrolling Monochrome Hospitality Brand Strip */}
      <div className="py-8 md:py-10">
        <PartnerMarquee partners={BRAND_PARTNERS} surface="dark" />
      </div>

      {/* 3. Five-Column Editorial Directory */}
      <div className="max-w-[1240px] mx-auto px-6 lg:px-12 pt-2 pb-14 md:pb-16">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-10 gap-x-6">
          {/* Column 1: TANGXU Brand + Social Icons */}
          <div>
            <a
              href="#hero"
              aria-label="Tangxu Travel — Back to top"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("hero");
              }}
              className="inline-flex items-center h-[24px] mb-3 hover:opacity-80 transition-opacity"
            >
              <BrandLogo tone="white" className="h-[24px]" />
            </a>
            <ul className="flex flex-col items-start">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenCurate?.()}
                  className={FOOTER_LINK_CLASS}
                >
                  Speak To An Expert
                </button>
              </li>
              <li>
                <a
                  href="mailto:partners@tangxutravel.com"
                  className={FOOTER_LINK_CLASS}
                >
                  Media &amp; Partnerships
                </a>
              </li>
              <li>
                <a
                  href="https://tangxutravel.com/contact"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={FOOTER_LINK_CLASS}
                >
                  Get In Touch
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={FOOTER_LINK_CLASS}
                >
                  WhatsApp Concierge
                </a>
              </li>
            </ul>

            <div className="mt-5 flex items-center gap-4 text-[#c7c2ba]">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  title={item.label}
                  className="hover:text-white transition-colors"
                >
                  {renderSocialIcon(item.kind)}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: USEFUL INFORMATION */}
          <div>
            <h4 className={FOOTER_HEADING_CLASS}>USEFUL INFORMATION</h4>
            <ul className="flex flex-col items-start">
              <li>
                <a
                  href="https://tangxutravel.com/about-xian"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={FOOTER_LINK_CLASS}
                >
                  About Us
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActivePolicy("terms")}
                  className={FOOTER_LINK_CLASS}
                >
                  Booking Conditions
                </button>
              </li>
              <li>
                <a
                  href="https://tangxutravel.com/xian-travel-guide"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={FOOTER_LINK_CLASS}
                >
                  Xi&apos;an Travel Guide
                </a>
              </li>
              <li>
                <a
                  href="https://tangxutravel.com/faq"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={FOOTER_LINK_CLASS}
                >
                  Frequently Asked Questions
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenCurate?.()}
                  className={FOOTER_LINK_CLASS}
                >
                  Online Enquiry
                </button>
              </li>
              <li>
                <a
                  href="#about-story"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("about-story");
                  }}
                  className={FOOTER_LINK_CLASS}
                >
                  Our Philosophy
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActivePolicy("privacy")}
                  className={FOOTER_LINK_CLASS}
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <a
                  href="#travel-map"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("travel-map");
                  }}
                  className={FOOTER_LINK_CLASS}
                >
                  Shaanxi Route Map
                </a>
              </li>
              <li>
                <a
                  href="mailto:concierge@tangxutravel.com"
                  className={FOOTER_LINK_CLASS}
                >
                  Concierge Desk
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: POPULAR DESTINATIONS */}
          <div>
            <h4 className={FOOTER_HEADING_CLASS}>POPULAR DESTINATIONS</h4>
            <ul className="flex flex-col items-start">
              {POPULAR_DESTINATIONS.map((dest) => (
                <li key={dest}>
                  <a
                    href="#travel-map"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection("travel-map");
                    }}
                    className={FOOTER_LINK_CLASS}
                  >
                    {dest}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: WHO */}
          <div>
            <h4 className={FOOTER_HEADING_CLASS}>WHO</h4>
            <ul className="flex flex-col items-start">
              {TRAVELER_STYLES.map((style) => (
                <li key={style}>
                  <button
                    type="button"
                    onClick={() => onOpenCurate?.()}
                    className={FOOTER_LINK_CLASS}
                  >
                    {style}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: WHAT */}
          <div>
            <h4 className={FOOTER_HEADING_CLASS}>WHAT</h4>
            <ul className="flex flex-col items-start">
              {WHAT_JOURNEYS.map((item) => (
                <li key={item.label}>
                  <a
                    href="#experiences"
                    onClick={(e) =>
                      handleJourneyClick(e, item.categoryId, item.subcategoryId)
                    }
                    className={FOOTER_LINK_CLASS}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* 4. Centered Address & Legal Note Band */}
      <div className="border-t border-white/[0.08] py-10 md:py-12 px-6 text-center">
        <div className="max-w-2xl mx-auto space-y-1 ak-small text-[#d4cfc7]">
          <p>Beilin District, South Gate, Xi&apos;an, Shaanxi, China</p>
          <p>
            <a
              href="mailto:concierge@tangxutravel.com"
              className="hover:text-white transition-colors"
            >
              concierge@tangxutravel.com
            </a>{" "}
            ·{" "}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              +60 17-545 1613 (WhatsApp)
            </a>
          </p>
        </div>

        <div className="max-w-2xl mx-auto mt-4 font-sans text-[13.5px] md:text-[14px] leading-[1.7] text-[#a6a098]">
          <p>
            Private expeditions curated directly in Xi&apos;an with dedicated
            Silk Road historians and boutique hospitality partners.
          </p>
          <p>
            Please see our{" "}
            <button
              type="button"
              onClick={() => setActivePolicy("terms")}
              className="underline underline-offset-4 hover:text-white transition-colors cursor-pointer"
            >
              booking conditions
            </button>{" "}
            for more information. © {currentYear} Tangxu Travel.
          </p>
          <p>Private concierge arrangements tailored individually to request.</p>
        </div>
      </div>

      {/* 5. Deep Black Bottom Utility Strip */}
      <div className="bg-[#0d0d0d] py-4 px-6 lg:px-12">
        <div className="max-w-[1240px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 ak-label text-white/85">
          <span>© TANGXU TRAVEL {currentYear}</span>
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8">
            <a
              href="https://tangxutravel.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white/60 transition-colors"
            >
              TANGXUTRAVEL.COM
            </a>
            <button
              type="button"
              onClick={() => setActivePolicy("privacy")}
              className="hover:text-white/60 transition-colors cursor-pointer"
            >
              PRIVACY POLICY
            </button>
            <button
              type="button"
              onClick={() => setActivePolicy("terms")}
              className="hover:text-white/60 transition-colors cursor-pointer"
            >
              TERMS OF SERVICE
            </button>
          </div>
        </div>
      </div>

      {/* Policy Modal */}
      {isClient &&
        createPortal(
          <AnimatePresence>
            {policyDoc && (
              <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 overflow-y-auto">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setActivePolicy(null)}
                  className="fixed inset-0 bg-black/50 backdrop-blur-xs"
                />
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="footer-policy-title"
                  initial={{ opacity: 0, y: 16, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 12, scale: 0.98 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="relative z-10 w-full max-w-lg bg-[#faf9f7] text-[#1a1a1a] border border-[#e8e4de] p-6 md:p-8 shadow-2xl my-auto"
                >
                  <button
                    type="button"
                    onClick={() => setActivePolicy(null)}
                    aria-label="Close dialog"
                    className="absolute top-5 right-5 p-2 rounded-full text-[#6b6560] hover:text-[#1a1a1a] hover:bg-[#f0ece4] transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <span className="block ak-label text-[#9B2335] mb-2">
                    {policyDoc.updated}
                  </span>
                  <h3
                    id="footer-policy-title"
                    className="ak-h3 text-[#1a1a1a] mb-4"
                  >
                    {policyDoc.title}
                  </h3>
                  <div className="space-y-3 ak-small text-[#6b6560]">
                    {policyDoc.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </footer>
  );
}
