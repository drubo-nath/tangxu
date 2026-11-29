"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Instagram,
  Mail,
  Menu,
  Twitter,
  X,
  Youtube,
} from "lucide-react";
import { PACKAGE_CATEGORIES, type PackageCategory } from "@/data/packages";
import BrandLogo from "./brand-logo";

interface NavbarProps {
  onOpenCurate?: () => void;
  onSelectPackage?: (
    categoryId: PackageCategory["id"],
    subcategoryId?: string
  ) => void;
}

const MENU_LINKS = [
  { label: "Experiences", href: "#experiences" },
  { label: "Travel Map", href: "#travel-map" },
  { label: "Destinations", href: "#destinations" },
  { label: "Philosophy", href: "#why-us" },
  { label: "Contact", href: "#curate" },
];

export default function Navbar({ onOpenCurate, onSelectPackage }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    handleScroll();
    const rafId = window.requestAnimationFrame(handleScroll);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("pageshow", handleScroll);
    window.addEventListener("load", handleScroll);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("pageshow", handleScroll);
      window.removeEventListener("load", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      setIsMenuOpen(false);

      if (href === "#curate") {
        onOpenCurate?.();
        return;
      }

      const el = document.getElementById(href.replace("#", ""));
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    [onOpenCurate]
  );

  const handlePackageSelect = (
    categoryId: PackageCategory["id"],
    subcategoryId?: string
  ) => {
    setIsMenuOpen(false);
    onSelectPackage?.(categoryId, subcategoryId);
    const el = document.getElementById("experiences");
    if (el) {
      setTimeout(() => {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
    }
  };

  const isLightHeader = isMenuOpen || isScrolled;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isMenuOpen
            ? "bg-[#faf9f7] py-5 md:py-6"
            : isScrolled
              ? "bg-[#faf9f7]/95 backdrop-blur-md border-b border-[#e8e4de] py-4"
              : "bg-transparent py-5 md:py-6"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-6 md:px-12 lg:px-16 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
          {/* Left: Menu / Close Trigger */}
          <div className="flex items-center justify-start">
            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-expanded={isMenuOpen}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              className={`inline-flex items-center gap-2.5 ak-label transition-colors duration-300 cursor-pointer ${
                isLightHeader
                  ? "text-[#1a1a1a] hover:text-[#9B2335]"
                  : "text-white hover:text-white/75"
              }`}
            >
              {isMenuOpen ? (
                <>
                  <X className="w-4 h-4 stroke-[1.75]" />
                  <span>Close</span>
                </>
              ) : (
                <>
                  <Menu className="w-4 h-4 stroke-[1.75]" />
                  <span>Menu</span>
                </>
              )}
            </button>
          </div>

          {/* Center: Brand Logo */}
          <div className="flex items-center justify-center">
            <a
              href="#"
              aria-label="Tangxu Travel — Back to top"
              onClick={(e) => {
                e.preventDefault();
                setIsMenuOpen(false);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="group inline-flex items-center justify-center"
            >
              <BrandLogo
                tone={isLightHeader ? "crimson" : "white"}
                className={`h-7 sm:h-9 md:h-11 transition-opacity duration-300 group-hover:opacity-80 ${
                  isLightHeader ? "" : "drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]"
                }`}
              />
            </a>
          </div>

          {/* Right: Inquire CTA */}
          <div className="flex items-center justify-end">
            <button
              type="button"
              onClick={() => {
                setIsMenuOpen(false);
                onOpenCurate?.();
              }}
              className={`inline-flex items-center gap-1.5 px-3 sm:px-5 py-2 rounded-[4px] ak-label transition-all duration-300 cursor-pointer ${
                isLightHeader
                  ? "bg-[#9B2335] text-white hover:bg-[#7E1C2B] shadow-xs"
                  : "bg-white/15 backdrop-blur-sm text-white border border-white/30 hover:bg-white hover:text-[#1a1a1a]"
              }`}
            >
              <span>Inquire</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-80" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Editorial Menu Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-[#faf9f7] overflow-y-auto"
          >
            <div className="min-h-screen max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 pt-28 md:pt-32 pb-10 flex flex-col justify-between gap-12">
              {/* 3 Signature Package Category Cards */}
              <div className="my-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                  {PACKAGE_CATEGORIES.map((category) => (
                    <div key={category.id} className="flex flex-col">
                      <button
                        type="button"
                        onClick={() => handlePackageSelect(category.id)}
                        className="text-left group cursor-pointer"
                      >
                        <div className="relative aspect-[16/10] w-full bg-[#f2efe9] overflow-hidden">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={category.image}
                            alt={category.title}
                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          />
                        </div>

                        <div className="mt-4">
                          <h3 className="ak-h4 text-[#1a1a1a] group-hover:text-[#9B2335] transition-colors">
                            {category.title}
                          </h3>
                          <p className="ak-small text-[#6b6560] mt-1">
                            {category.subtitle}
                          </p>
                        </div>
                      </button>

                      {/* Clean Subcategory Links under each Category */}
                      <div className="mt-3 pt-3 border-t border-[#e8e4de] flex flex-wrap gap-x-4 gap-y-1.5">
                        {category.subcategories.map((sub) => (
                          <button
                            key={sub.id}
                            type="button"
                            onClick={() =>
                              handlePackageSelect(category.id, sub.id)
                            }
                            className="ak-small text-[#6b6560] hover:text-[#9B2335] transition-colors cursor-pointer"
                          >
                            {sub.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Navigation Links & Social Icons */}
              <div className="pt-8 border-t border-[#e8e4de] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <nav className="flex flex-wrap items-center gap-6 md:gap-10">
                  {MENU_LINKS.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className="ak-small font-normal text-[#6b6560] hover:text-[#9B2335] transition-colors"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>

                <div className="flex items-center gap-5 text-[#1a1a1a]">
                  <a
                    href="#footer"
                    onClick={(e) => {
                      e.preventDefault();
                      setIsMenuOpen(false);
                    }}
                    aria-label="Instagram"
                    className="hover:text-[#9B2335] transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href="#footer"
                    onClick={(e) => {
                      e.preventDefault();
                      setIsMenuOpen(false);
                    }}
                    aria-label="YouTube"
                    className="hover:text-[#9B2335] transition-colors"
                  >
                    <Youtube className="w-4 h-4" />
                  </a>
                  <a
                    href="#footer"
                    onClick={(e) => {
                      e.preventDefault();
                      setIsMenuOpen(false);
                    }}
                    aria-label="X"
                    className="hover:text-[#9B2335] transition-colors"
                  >
                    <Twitter className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setIsMenuOpen(false);
                      onOpenCurate?.();
                    }}
                    aria-label="Email Inquiry"
                    className="hover:text-[#9B2335] transition-colors cursor-pointer"
                  >
                    <Mail className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
