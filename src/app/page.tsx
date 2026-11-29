"use client";

import { useState } from "react";
import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import EditorialIntro from "@/components/editorial-intro";
import TravelMap from "@/components/travel-map";
import Experiences, { type PackageTabId } from "@/components/experiences";
import Destinations from "@/components/destinations";
import WhyUs from "@/components/why-us";
import BeyondTraveling from "@/components/beyond-traveling";
import AboutVideoStory from "@/components/about-video-story";
import AiConcierge from "@/components/ai-concierge";
import BrandCollaborations from "@/components/brand-collaborations";
import Footer from "@/components/footer";
import CurateModal from "@/components/curate-modal";
import type { PackageCategory } from "@/data/packages";

export default function Home() {
  const [isCurateOpen, setIsCurateOpen] = useState(false);
  const [curatePackageName, setCuratePackageName] = useState<
    string | undefined
  >(undefined);
  const [selectedCategoryId, setSelectedCategoryId] =
    useState<PackageTabId>("all");
  const [selectedSubcategoryId, setSelectedSubcategoryId] = useState<
    string | undefined
  >(undefined);
  const [selectionVersion, setSelectionVersion] = useState(0);

  const handleOpenCurate = (packageName?: string) => {
    setCuratePackageName(packageName);
    setIsCurateOpen(true);
  };

  const handleSelectPackage = (
    categoryId: PackageCategory["id"],
    subcategoryId?: string
  ) => {
    setSelectedCategoryId(categoryId);
    setSelectedSubcategoryId(subcategoryId);
    setSelectionVersion((v) => v + 1);
  };

  return (
    <div className="relative min-h-screen bg-[#faf9f7] text-[#1a1a1a]">
      {/* Fixed Luxury Navigation */}
      <Navbar
        onOpenCurate={() => handleOpenCurate()}
        onSelectPackage={handleSelectPackage}
      />

      {/* Main Page Flow */}
      <main>
        <Hero
          onOpenCurate={() => handleOpenCurate()}
          onSelectCategory={(categoryId) => {
            handleSelectPackage(categoryId);
            document
              .getElementById("experiences")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
        />
        <EditorialIntro />
        <TravelMap />
        <Experiences
          onOpenCurate={handleOpenCurate}
          selectedCategoryId={selectedCategoryId}
          selectedSubcategoryId={selectedSubcategoryId}
          selectionVersion={selectionVersion}
        />
        {/* <Destinations onOpenCurate={() => handleOpenCurate()} /> */}
        {/* <WhyUs /> */}
        {/* <BeyondTraveling /> */}
        <AboutVideoStory />
        {/* <AiConcierge
          onOpenCurate={handleOpenCurate}
          onSelectPackage={(categoryId, subcategoryId) => {
            handleSelectPackage(categoryId, subcategoryId);
            document
              .getElementById("experiences")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
        /> */}
        {/* <BrandCollaborations /> */}
      </main>

      {/* Footer */}
      <Footer
        onOpenCurate={() => handleOpenCurate()}
        onSelectPackage={handleSelectPackage}
      />

      {/* Interactive Trip Curator Modal */}
      <CurateModal
        isOpen={isCurateOpen}
        onClose={() => setIsCurateOpen(false)}
        initialPackage={curatePackageName}
      />
    </div>
  );
}
