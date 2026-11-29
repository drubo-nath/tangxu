"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, Check, ArrowRight } from "lucide-react";

interface CurateModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPackage?: string;
}

export default function CurateModal({
  isOpen,
  onClose,
  initialPackage,
}: CurateModalProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    destinations: [] as string[],
    travelStyle: "Private & Bespoke",
    duration: "5-7 Days",
    name: "",
    email: "",
    notes: "",
  });

  useEffect(() => {
    if (!isOpen) return;
    setFormData((prev) => ({
      ...prev,
      notes: initialPackage ? `Interested in: ${initialPackage}` : "",
    }));
  }, [isOpen, initialPackage]);

  const toggleDestination = (dest: string) => {
    setFormData((prev) => ({
      ...prev,
      destinations: prev.destinations.includes(dest)
        ? prev.destinations.filter((d) => d !== dest)
        : [...prev.destinations, dest],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetModal = () => {
    setSubmitted(false);
    setStep(1);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetModal}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm"
          />

          {/* Dialog Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-2xl bg-[#ffffff] border border-[#e8e4de] rounded-3xl p-6 md:p-10 shadow-2xl z-10 my-auto"
          >
            {/* Close button */}
            <button
              onClick={resetModal}
              className="absolute top-6 right-6 p-2 rounded-full text-[#9a9490] hover:text-[#1a1a1a] hover:bg-[#f5f3ef] transition-colors"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>

            {submitted ? (
              <div className="py-12 text-center">
                <div className="w-16 h-16 rounded-full bg-[#f5f3ef] border border-[#e8e4de] flex items-center justify-center text-[#1a1a1a] mx-auto mb-6">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="ak-h3 text-[#1a1a1a] mb-3">
                  Your Journey Brief is Received
                </h3>
                <p className="text-[#6b6560] ak-body max-w-md mx-auto mb-8">
                  A Tangxu Senior Journey Architect will review your parameters and prepare a private
                  preliminary itinerary within 24 hours.
                </p>
                <button
                  onClick={resetModal}
                  className="px-8 py-3 rounded-full bg-[#1a1a1a] hover:bg-[#333333] text-white ak-label transition-all"
                >
                  Return to Exploration
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <div className="inline-flex items-center gap-2 ak-label text-[#1a1a1a] mb-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>TANGXU CURATOR</span>
                  </div>
                  <h3 className="ak-h3 text-[#1a1a1a]">
                    Curate Your Silk Road Chapter
                  </h3>
                  <p className="ak-small text-[#6b6560] mt-1">
                    Tell us where your curiosity lies. We craft everything from there.
                  </p>
                </div>

                {step === 1 ? (
                  <div className="space-y-6">
                    {/* Destinations selector */}
                    <div>
                      <label className="block ak-label text-[#1a1a1a] mb-3">
                        1. Select Destinations of Interest
                      </label>
                      <div className="grid grid-cols-2 gap-2.5">
                        {[
                          "Terracotta Army (Xi'an)",
                          "Ancient City Walls",
                          "Mount Huashan",
                          "Mogao Grottoes (Dunhuang)",
                          "Zhangye Rainbow Mountains",
                          "Muslim Quarter Gastronomy",
                        ].map((dest) => {
                          const active = formData.destinations.includes(dest);
                          return (
                            <button
                              type="button"
                              key={dest}
                              onClick={() => toggleDestination(dest)}
                              className={`p-3 rounded-xl text-left ak-small transition-all border ${
                                active
                                  ? "bg-[#1a1a1a] border-[#1a1a1a] text-white shadow-sm"
                                  : "bg-[#faf9f7] border-[#e8e4de] text-[#6b6560] hover:border-[#1a1a1a]/30 hover:text-[#1a1a1a]"
                              }`}
                            >
                              {dest}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Duration & Style */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block ak-label text-[#1a1a1a] mb-2">
                          2. Duration
                        </label>
                        <select
                          value={formData.duration}
                          onChange={(e) =>
                            setFormData({ ...formData, duration: e.target.value })
                          }
                          className="w-full bg-[#faf9f7] border border-[#e8e4de] rounded-xl px-3 py-2.5 ak-small text-[#1a1a1a] focus:outline-none focus:border-[#1a1a1a] transition-colors"
                        >
                          <option>3-4 Days (Xi&apos;an Focus)</option>
                          <option>5-7 Days (Imperial + Sacred Mt)</option>
                          <option>8-12 Days (Full Silk Road Odyssey)</option>
                          <option>14+ Days (Expedition Tailored)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block ak-label text-[#1a1a1a] mb-2">
                          3. Style
                        </label>
                        <select
                          value={formData.travelStyle}
                          onChange={(e) =>
                            setFormData({ ...formData, travelStyle: e.target.value })
                          }
                          className="w-full bg-[#faf9f7] border border-[#e8e4de] rounded-xl px-3 py-2.5 ak-small text-[#1a1a1a] focus:outline-none focus:border-[#1a1a1a] transition-colors"
                        >
                          <option>Private & Bespoke</option>
                          <option>Archaeology & Scholar Led</option>
                          <option>Culinary Connoisseur</option>
                          <option>Corporate / Family Office</option>
                        </select>
                      </div>
                    </div>

                    <div className="pt-4 flex justify-end">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1a1a1a] hover:bg-[#333333] text-white ak-label transition-all"
                      >
                        <span>Next: Contact Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <label className="block ak-label text-[#1a1a1a] mb-1.5">
                        Your Full Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Lord Alistair Vance"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full bg-[#faf9f7] border border-[#e8e4de] rounded-xl px-4 py-3 ak-small text-[#1a1a1a] placeholder:text-[#9a9490] focus:outline-none focus:border-[#1a1a1a] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block ak-label text-[#1a1a1a] mb-1.5">
                        Direct Email Address
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="alistair@estate.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full bg-[#faf9f7] border border-[#e8e4de] rounded-xl px-4 py-3 ak-small text-[#1a1a1a] placeholder:text-[#9a9490] focus:outline-none focus:border-[#1a1a1a] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block ak-label text-[#1a1a1a] mb-1.5">
                        Special Requests or Vision
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Tell us about special travel dates, culinary desires, private aircraft needs..."
                        value={formData.notes}
                        onChange={(e) =>
                          setFormData({ ...formData, notes: e.target.value })
                        }
                        className="w-full bg-[#faf9f7] border border-[#e8e4de] rounded-xl px-4 py-3 ak-small text-[#1a1a1a] placeholder:text-[#9a9490] focus:outline-none focus:border-[#1a1a1a] transition-colors"
                      />
                    </div>

                    <div className="pt-4 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="ak-label text-[#6b6560] hover:text-[#1a1a1a] underline underline-offset-4 transition-colors"
                      >
                        Back
                      </button>

                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#1a1a1a] hover:bg-[#333333] text-white ak-label transition-all shadow-md hover:shadow-lg"
                      >
                        <span>Submit Brief</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
