"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  Check,
  Compass,
  Landmark,
  MessageSquare,
  Mountain,
  Pause,
  Play,
  RotateCcw,
  Send,
  Sparkles,
} from "lucide-react";
import type { PackageCategory } from "@/data/packages";
import {
  QUICK_CHAT_PROMPTS,
  RIBBON_TOKENS,
  WORKFLOW_STEPS,
  generateItineraryFromPrompt,
  type ChatTurn,
} from "@/data/ai-concierge";

interface AiConciergeProps {
  onOpenCurate?: (packageName?: string) => void;
  onSelectPackage?: (
    categoryId: PackageCategory["id"],
    subcategoryId?: string
  ) => void;
}

const INITIAL_CHAT_TURNS: ChatTurn[] = [
  {
    id: "intro-assistant",
    role: "assistant",
    text: "Welcome to Tangxu's native AI travel architect. Tell me your ideal duration, travel companions, or interests across Xi'an and the Qinling range—I will shape a private day-by-day tour on the spot.",
  },
];

function CrossedRibbonsBand({ paused }: { paused: boolean }) {
  const repeatedItems = [...RIBBON_TOKENS, ...RIBBON_TOKENS];

  return (
    <div
      aria-hidden="true"
      data-motion-paused={paused ? "true" : undefined}
      className="relative w-full h-36 sm:h-44 overflow-x-clip overflow-y-hidden select-none pointer-events-none"
    >
      {/* Subtle radial glow behind crossed ribbons */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(155,35,53,0.16),transparent_70%)]" />

      {/* Ribbon 1 */}
      <div className="absolute left-[-6%] right-[-6%] top-1/2 -translate-y-1/2 rotate-[3.2deg] bg-[#171211]/95 border-y border-white/10 py-2.5 shadow-lg">
        <div className="ai-ribbon-track-forward flex items-center gap-8 whitespace-nowrap">
          {repeatedItems.map((label, idx) => (
            <span
              key={`f-${idx}`}
              className="inline-flex items-center gap-8 ak-label text-white/75"
            >
              <span>{label}</span>
              <span className="h-1 w-1 rounded-full bg-[#9B2335]" />
            </span>
          ))}
        </div>
      </div>

      {/* Ribbon 2 crossing Ribbon 1 */}
      <div className="absolute left-[-6%] right-[-6%] top-1/2 -translate-y-1/2 -rotate-[3.2deg] bg-[#1e1615]/95 border-y border-[#9B2335]/35 py-2.5 shadow-xl">
        <div className="ai-ribbon-track-reverse flex items-center gap-8 whitespace-nowrap">
          {repeatedItems.map((label, idx) => (
            <span
              key={`r-${idx}`}
              className="inline-flex items-center gap-8 ak-label text-[#DFBE7D]/85"
            >
              <span>{label}</span>
              <span className="h-1 w-1 rounded-full bg-white/40" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Step01ChatStage() {
  const shouldReduce = useReducedMotion();

  return (
    <div className="ai-stage-card w-full space-y-4">
      {/* Header strip */}
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#9B2335] text-white">
            <Bot className="h-4 w-4" />
          </span>
          <div>
            <p className="ak-small text-white font-medium leading-none">
              Tangxu AI Chatbot
            </p>
            <p className="mt-1 flex items-center gap-1.5 text-[11px] text-white/55">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>Listening to your preferences</span>
            </p>
          </div>
        </div>
        <span className="rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-[#DFBE7D]">
          Stage 01
        </span>
      </div>

      {/* Animated message arrival */}
      <motion.div
        initial={shouldReduce ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="ml-auto max-w-[90%] rounded-2xl rounded-tr-sm border border-[#9B2335]/40 bg-[#9B2335]/18 px-4 py-3 text-white/95 ak-small"
      >
        &ldquo;Two of us have 3 days in Xi&apos;an—looking for quiet heritage halls,
        bamboo forest air, and a scenic mountain sanctuary.&rdquo;
      </motion.div>

      {/* AI extracting structured preference chips */}
      <div className="space-y-2.5 pt-1">
        <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.12em] text-white/45">
          <span>Detected Intent</span>
          <span className="inline-flex items-center gap-1 pl-1">
            <span className="ai-dot-bounce-1 h-1.5 w-1.5 rounded-full bg-[#DFBE7D]" />
            <span className="ai-dot-bounce-2 h-1.5 w-1.5 rounded-full bg-[#DFBE7D]" />
            <span className="ai-dot-bounce-3 h-1.5 w-1.5 rounded-full bg-[#DFBE7D]" />
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            "Duration · 3 Days",
            "Pace · Unhurried",
            "Interests · Cultural + Mountain",
            "Party · 2 Private Guests",
          ].map((tag, idx) => (
            <motion.span
              key={tag}
              initial={shouldReduce ? false : { opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.14 + idx * 0.1, duration: 0.3 }}
              className="rounded-full border border-white/12 bg-white/[0.05] px-3 py-1.5 text-[11px] text-white/85"
            >
              {tag}
            </motion.span>
          ))}
        </div>
      </div>

      {/* Mock input prompt footer */}
      <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#120e0d] px-3.5 py-2.5">
        <span className="text-xs text-white/40">
          Add dining notes or mobility pace…
        </span>
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#9B2335] text-white shadow-[0_0_16px_rgba(155,35,53,0.65)]">
          <Send className="h-3.5 w-3.5" />
        </span>
      </div>
    </div>
  );
}

function Step02AnalyzeStage() {
  const shouldReduce = useReducedMotion();

  const checks = [
    { label: "Verifying private Terracotta & museum hours", done: true },
    { label: "Mapping Qinling transfer timing & tea stops", done: true },
    { label: "Classifying: Heritage + Sanctuary Retreat", done: false },
    { label: "Optimizing unhurried daily pacing", done: false },
  ];

  return (
    <div className="ai-stage-card w-full space-y-5">
      <div className="flex flex-col items-center text-center">
        <div className="relative flex h-12 w-12 items-center justify-center">
          <span
            aria-hidden="true"
            className="ai-pulse-halo absolute inset-0 rounded-xl border border-[#DFBE7D]/55 bg-[#9B2335]/35"
          />
          <span className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-[#9B2335] text-white shadow-lg">
            <Sparkles className="h-5 w-5" />
          </span>
        </div>
        <p className="mt-3 ak-small text-white font-medium">
          Tangxu AI Architect
        </p>
        <span className="mt-1 rounded-full bg-[#9B2335]/20 border border-[#9B2335]/40 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.14em] text-[#DFBE7D]">
          Reasoning…
        </span>
      </div>

      <div className="space-y-2.5">
        {checks.map((row, idx) => (
          <motion.div
            key={row.label}
            initial={shouldReduce ? false : { opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.08 + idx * 0.12, duration: 0.35 }}
            className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 ${
              row.done
                ? "border-emerald-400/25 bg-emerald-500/[0.08]"
                : "border-white/10 bg-white/[0.03]"
            }`}
          >
            <span className="text-xs text-white/85">{row.label}</span>
            {row.done ? (
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-400/20 text-emerald-300">
                <Check className="h-3 w-3 stroke-[2.2]" />
              </span>
            ) : (
              <span className="ai-dot-bounce-2 h-2 w-2 shrink-0 rounded-full bg-[#DFBE7D]" />
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function Step03DispatchStage() {
  const shouldReduce = useReducedMotion();

  const matches = [
    {
      title: "Huanxi & Jingyu",
      subtitle: "Forest Sanctuary",
      status: "Matched",
      active: true,
      icon: Mountain,
    },
    {
      title: "City Wall & Yisu",
      subtitle: "Chang'an Evening",
      status: "Standby",
      active: false,
      icon: Landmark,
    },
    {
      title: "Terracotta Pit 1",
      subtitle: "Early Specialist",
      status: "Standby",
      active: false,
      icon: Compass,
    },
  ];

  return (
    <div className="ai-stage-card w-full">
      {/* Centered Hub Node matching ReqFix Step 03 */}
      <div className="flex flex-col items-center">
        <div className="relative flex h-12 w-12 items-center justify-center">
          <span
            aria-hidden="true"
            className="ai-pulse-halo absolute inset-0 rounded-xl border border-[#DFBE7D]/55 bg-[#9B2335]/35"
          />
          <span className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-[#9B2335] text-white shadow-lg">
            <Sparkles className="h-5 w-5" />
          </span>
        </div>

        {/* 3 Animated Connecting Stems */}
        <div className="grid w-full grid-cols-3 gap-2.5 px-4 pt-1">
          {[true, false, false].map((isActiveBranch, i) => (
            <div key={i} className="flex justify-center">
              <motion.div
                initial={shouldReduce ? false : { scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ delay: 0.1 + i * 0.08, duration: 0.35 }}
                className={`relative h-7 w-px origin-top overflow-hidden ${
                  isActiveBranch ? "bg-[#DFBE7D]/55" : "bg-white/12"
                }`}
              >
                {isActiveBranch && (
                  <span
                    aria-hidden="true"
                    className="ai-stem-pulse absolute inset-x-0 top-0 h-3 bg-white"
                  />
                )}
              </motion.div>
            </div>
          ))}
        </div>
      </div>

      {/* 3 Target Route Cards */}
      <div className="grid grid-cols-3 gap-2.5">
        {matches.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.title}
              initial={shouldReduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18 + idx * 0.1, duration: 0.35 }}
              className={`flex flex-col items-center rounded-xl border p-3 text-center transition-colors ${
                item.active
                  ? "border-[#DFBE7D]/45 bg-[#9B2335]/18 shadow-[0_0_30px_rgba(155,35,53,0.22)]"
                  : "border-white/[0.08] bg-white/[0.02] opacity-65"
              }`}
            >
              <Icon
                className={`h-4 w-4 ${
                  item.active ? "text-[#DFBE7D]" : "text-white/50"
                }`}
              />
              <p className="mt-2 text-xs font-medium text-white leading-snug">
                {item.title}
              </p>
              <p className="mt-0.5 text-[10px] text-white/50">
                {item.subtitle}
              </p>
              <span
                className={`mt-2.5 rounded-full px-2.5 py-0.5 text-[10px] font-medium ${
                  item.active
                    ? "bg-[#DFBE7D] text-[#140f0e]"
                    : "bg-white/[0.06] text-white/45"
                }`}
              >
                {item.status}
              </span>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom Confirmation Strip */}
      <motion.div
        initial={shouldReduce ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.35 }}
        className="mt-3.5 rounded-xl border border-[#DFBE7D]/30 bg-[#DFBE7D]/10 px-3.5 py-2 text-center text-[11px] font-medium text-[#DFBE7D]"
      >
        ✓ Huanxi Sanctuary + Jingyu Valley matched — private chauffeur aligned
      </motion.div>
    </div>
  );
}

function Step04BlueprintStage({
  onSwitchToChat,
}: {
  onSwitchToChat: () => void;
}) {
  const shouldReduce = useReducedMotion();

  const days = [
    {
      code: "Day 01",
      title: "Quiet Ming Ramparts & Yisu Opera Salon",
      badge: "Now Active",
      highlighted: true,
    },
    {
      code: "Day 02",
      title: "Huanxi Forest Infinity Terrace & Mountain Tea",
      badge: "Queued",
      highlighted: false,
    },
    {
      code: "Day 03",
      title: "Jingyu Bamboo Streams & Private Departure",
      badge: "Queued",
      highlighted: false,
    },
  ];

  return (
    <div className="ai-stage-card w-full space-y-3.5">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
        <span className="ak-small font-medium text-white">
          Itinerary Updates
        </span>
        <span className="text-[11px] text-[#DFBE7D]">3 days drafted</span>
      </div>

      <div className="space-y-2.5">
        {days.map((item, idx) => (
          <motion.div
            key={item.code}
            initial={shouldReduce ? false : { opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 + idx * 0.1, duration: 0.35 }}
            className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-3 ${
              item.highlighted
                ? "border-[#DFBE7D]/45 bg-[#9B2335]/18"
                : "border-white/[0.07] bg-white/[0.025] opacity-60"
            }`}
          >
            <div>
              <span className="block text-[10px] uppercase tracking-[0.14em] text-[#DFBE7D]">
                {item.code}
              </span>
              <span className="mt-0.5 block text-xs font-medium text-white">
                {item.title}
              </span>
            </div>
            <span
              className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-medium ${
                item.highlighted
                  ? "bg-[#9B2335] text-white"
                  : "bg-white/[0.06] text-white/55"
              }`}
            >
              {item.badge}
            </span>
          </motion.div>
        ))}
      </div>

      <button
        type="button"
        onClick={onSwitchToChat}
        className="w-full mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#9B2335] hover:bg-[#b52a40] px-4 py-3 text-xs font-medium uppercase tracking-[0.12em] text-white transition-colors cursor-pointer"
      >
        <MessageSquare className="h-3.5 w-3.5" />
        <span>Talk to AI Chatbot to Customize</span>
        <ArrowUpRight className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

function InteractiveChatbotPanel({
  turns,
  isThinking,
  inputValue,
  onInputChange,
  onSubmitPrompt,
  onResetChat,
  onOpenCurate,
  onSelectPackage,
  inputRef,
}: {
  turns: ChatTurn[];
  isThinking: boolean;
  inputValue: string;
  onInputChange: (val: string) => void;
  onSubmitPrompt: (text: string) => void;
  onResetChat: () => void;
  onOpenCurate?: (packageName?: string) => void;
  onSelectPackage?: (
    categoryId: PackageCategory["id"],
    subcategoryId?: string
  ) => void;
  inputRef: React.RefObject<HTMLInputElement | null>;
}) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    }
  }, [turns.length, isThinking]);

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed || isThinking) return;
    onSubmitPrompt(trimmed);
  };

  return (
    <div className="ai-stage-card w-full flex flex-col gap-3.5">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#9B2335] text-white">
            <Bot className="h-4 w-4" />
          </span>
          <div>
            <p className="ak-small text-white font-medium leading-none">
              Tangxu Native AI Planner
            </p>
            <p className="mt-1 text-[11px] text-emerald-300/90">
              Live tour ideation sandbox
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onResetChat}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/[0.1] px-3 py-1.5 text-[11px] text-white/75 hover:text-white transition-colors cursor-pointer"
        >
          <RotateCcw className="h-3 w-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* Scrollable Chat History */}
      <div
        ref={scrollContainerRef}
        className="space-y-3 max-h-[260px] overflow-y-auto pr-1"
      >
        {turns.map((turn) => (
          <div
            key={turn.id}
            className={
              turn.role === "user"
                ? "ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-[#9B2335]/85 px-4 py-2.5 text-xs text-white"
                : "mr-auto max-w-[95%] rounded-2xl rounded-tl-sm border border-white/10 bg-white/[0.05] px-4 py-3 text-xs text-white/90 space-y-3"
            }
          >
            <p className="leading-relaxed">{turn.text}</p>

            {turn.plan && (
              <div className="space-y-2.5 border-t border-white/10 pt-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-serif text-sm text-[#DFBE7D]">
                    {turn.plan.headline}
                  </span>
                  <span className="rounded-full border border-[#DFBE7D]/30 bg-[#DFBE7D]/10 px-2.5 py-0.5 text-[10px] text-[#DFBE7D]">
                    {turn.plan.recommendedCategoryLabel}
                  </span>
                </div>

                <p className="text-[11px] text-white/60">
                  Stay Pairing: {turn.plan.matchedStay}
                </p>

                <div className="space-y-1.5">
                  {turn.plan.days.map((d) => (
                    <div
                      key={d.day}
                      className="rounded-lg border border-white/[0.07] bg-black/25 px-3 py-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] uppercase tracking-[0.12em] text-[#DFBE7D]">
                          {d.day}
                        </span>
                        <span className="text-[10px] text-white/45">
                          {d.route}
                        </span>
                      </div>
                      <p className="mt-0.5 font-medium text-white">{d.title}</p>
                      <p className="mt-0.5 text-[11px] text-white/65">
                        {d.accessNote}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenCurate?.(
                        `${turn.plan?.headline} (${turn.plan?.days.map((d) => d.title).join(" -> ")})`
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#9B2335] hover:bg-[#b52a40] px-3 py-1.5 text-[11px] font-medium text-white transition-colors cursor-pointer"
                  >
                    <span>Send Brief to Concierge</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onSelectPackage?.(
                        turn.plan!.recommendedCategoryId,
                        turn.plan!.recommendedSubcategoryId
                      )
                    }
                    className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/[0.05] hover:bg-white/[0.12] px-3 py-1.5 text-[11px] text-white/85 transition-colors cursor-pointer"
                  >
                    <span>Inspect {turn.plan.recommendedCategoryLabel}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}

        {isThinking && (
          <div className="mr-auto inline-flex items-center gap-2 rounded-2xl rounded-tl-sm border border-white/10 bg-white/[0.05] px-4 py-2.5 text-xs text-white/75">
            <span>Architecting your tour</span>
            <span className="inline-flex items-center gap-1">
              <span className="ai-dot-bounce-1 h-1.5 w-1.5 rounded-full bg-[#DFBE7D]" />
              <span className="ai-dot-bounce-2 h-1.5 w-1.5 rounded-full bg-[#DFBE7D]" />
              <span className="ai-dot-bounce-3 h-1.5 w-1.5 rounded-full bg-[#DFBE7D]" />
            </span>
          </div>
        )}
      </div>

      {/* Preset Prompt Chips */}
      <div className="flex flex-wrap gap-1.5">
        {QUICK_CHAT_PROMPTS.map((preset) => (
          <button
            key={preset}
            type="button"
            disabled={isThinking}
            onClick={() => onSubmitPrompt(preset)}
            className="min-h-[28px] rounded-full border border-white/14 bg-white/[0.04] hover:bg-white/[0.12] hover:border-[#DFBE7D]/45 disabled:opacity-50 px-3 py-1 text-[11px] text-white/80 transition-colors cursor-pointer"
          >
            {preset}
          </button>
        ))}
      </div>

      {/* Chat Composer Input */}
      <form
        onSubmit={handleFormSubmit}
        className="flex items-center gap-2 rounded-xl border border-white/15 bg-[#120e0d] p-1.5 focus-within:border-[#DFBE7D]/60"
      >
        <label htmlFor="tangxu-ai-chat-input" className="sr-only">
          Describe your ideal Xi&apos;an or Shaanxi tour
        </label>
        <input
          ref={inputRef}
          id="tangxu-ai-chat-input"
          type="text"
          value={inputValue}
          onChange={(e) => onInputChange(e.target.value)}
          placeholder="e.g., 4 days in Xi'an with ancient history & quiet nature..."
          className="flex-1 bg-transparent px-3 py-2 text-xs text-white placeholder:text-white/40 focus:outline-none"
        />
        <button
          type="submit"
          disabled={isThinking || inputValue.trim().length === 0}
          aria-label="Send tour preference message"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#9B2335] hover:bg-[#b52a40] disabled:opacity-45 text-white transition-colors cursor-pointer"
        >
          <Send className="h-3.5 w-3.5" />
        </button>
      </form>
    </div>
  );
}

export default function AiConcierge({
  onOpenCurate,
  onSelectPackage,
}: AiConciergeProps) {
  const shouldReduceMotion = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);
  const [mode, setMode] = useState<"workflow" | "chat">("workflow");
  const [isMotionPaused, setIsMotionPaused] = useState(false);

  const [chatTurns, setChatTurns] = useState<ChatTurn[]>(INITIAL_CHAT_TURNS);
  const [chatInput, setChatInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [chatStatusAnnouncement, setChatStatusAnnouncement] = useState("");

  const stepRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const stageWrapperRef = useRef<HTMLDivElement>(null);
  const chatInputRef = useRef<HTMLInputElement>(null);
  const thinkingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isHoveredWorkflowRef = useRef(false);

  // Sync active workflow step naturally as the user scrolls through the 4 step triggers
  useEffect(() => {
    const nodes = stepRefs.current.filter(
      (el): el is HTMLButtonElement => el !== null
    );
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-step-idx"));
            if (!Number.isNaN(idx)) {
              setActiveStep(idx);
            }
          }
        }
      },
      {
        rootMargin: "-38% 0px -38% 0px",
        threshold: 0.1,
      }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  // Cleanup pending AI timer on unmount
  useEffect(() => {
    return () => {
      if (thinkingTimerRef.current) {
        clearTimeout(thinkingTimerRef.current);
      }
    };
  }, []);

  const handleOpenLiveChat = useCallback(() => {
    setMode("chat");
    stageWrapperRef.current?.scrollIntoView({
      behavior: shouldReduceMotion ? "auto" : "smooth",
      block: "nearest",
    });
    requestAnimationFrame(() => {
      chatInputRef.current?.focus();
    });
  }, [shouldReduceMotion]);

  const handleSubmitChatPrompt = useCallback((promptText: string) => {
    if (thinkingTimerRef.current) {
      clearTimeout(thinkingTimerRef.current);
    }

    const userTurn: ChatTurn = {
      id: `user-${Date.now()}`,
      role: "user",
      text: promptText,
    };

    setMode("chat");
    setChatInput("");
    setChatTurns((prev) => [...prev, userTurn]);
    setIsThinking(true);

    thinkingTimerRef.current = setTimeout(() => {
      const plan = generateItineraryFromPrompt(promptText);
      const assistantTurn: ChatTurn = {
        id: `ai-${Date.now()}`,
        role: "assistant",
        text: plan.summary,
        plan,
      };
      setChatTurns((prev) => [...prev, assistantTurn]);
      setIsThinking(false);
      setChatStatusAnnouncement(`AI concierge prepared: ${plan.headline}`);
      thinkingTimerRef.current = null;
    }, 620);
  }, []);

  const handleSelectStep = (idx: number) => {
    setMode("workflow");
    setActiveStep(idx);
  };

  const renderWorkflowStage = () => {
    switch (activeStep) {
      case 0:
        return <Step01ChatStage />;
      case 1:
        return <Step02AnalyzeStage />;
      case 2:
        return <Step03DispatchStage />;
      case 3:
      default:
        return <Step04BlueprintStage onSwitchToChat={handleOpenLiveChat} />;
    }
  };

  return (
    <section
      id="ai-concierge"
      aria-labelledby="ai-workflow-heading"
      data-motion-paused={isMotionPaused ? "true" : undefined}
      className="relative z-10 overflow-x-clip bg-[#0e0a09] text-white"
    >
      {/* Ambient Radial Tangxu Crimson & Gold Atmosphere matching ReqFix depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(125%_85%_at_50%_15%,rgba(155,35,53,0.18)_0%,rgba(223,190,125,0.06)_36%,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(110%_80%_at_50%_98%,rgba(126,28,43,0.34)_0%,transparent_65%)]"
      />

      {/* Crossed Infinite Marquee Transition Ribbons */}
      <CrossedRibbonsBand paused={isMotionPaused} />

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-6 md:px-10 lg:px-12 pt-10 sm:pt-14 pb-20 md:pb-28">
        {/* Centered Header + Live Controls */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-14 md:mb-20"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 ak-label text-[#DFBE7D] mb-5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Native AI Concierge</span>
          </span>

          <h2 id="ai-workflow-heading" className="ak-h2 text-white">
            Ideate Your Tour.{" "}
            <span className="text-[#DFBE7D] italic font-normal">
              Talk to Our AI Chatbot.
            </span>
          </h2>

          <p className="ak-lead text-white/75 mt-5 max-w-2xl mx-auto">
            Share your dates, travel rhythm, and curiosity in everyday
            conversation—our native AI architect builds your complete Shaanxi
            and Silk Road itinerary around private Tangxu access.
          </p>

          {/* Interactive Mode Switch & Motion Pause Control */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <div className="inline-flex rounded-full border border-white/15 bg-white/[0.04] p-1">
              <button
                type="button"
                onClick={() => setMode("workflow")}
                className={`min-h-[36px] rounded-full px-4 py-1.5 ak-label transition-colors cursor-pointer ${
                  mode === "workflow"
                    ? "bg-[#9B2335] text-white"
                    : "text-white/70 hover:text-white"
                }`}
              >
                Watch Workflow
              </button>
              <button
                type="button"
                onClick={handleOpenLiveChat}
                className={`min-h-[36px] rounded-full px-4 py-1.5 ak-label transition-colors cursor-pointer ${
                  mode === "chat"
                    ? "bg-[#9B2335] text-white"
                    : "text-white/70 hover:text-white"
                }`}
              >
                Talk to AI Chatbot
              </button>
            </div>

            <button
              type="button"
              onClick={() => setIsMotionPaused((prev) => !prev)}
              className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/[0.1] px-4 py-1.5 ak-label text-white/75 hover:text-white transition-colors cursor-pointer"
            >
              {isMotionPaused ? (
                <>
                  <Play className="h-3.5 w-3.5" />
                  <span>Play motion</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  <span>Pause motion</span>
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* ReqFix-Inspired Sticky Split-Screen Scrollytelling Grid */}
        <div
          className="max-w-6xl mx-auto flex flex-col lg:flex-row items-start gap-10 lg:gap-14"
          onMouseEnter={() => {
            isHoveredWorkflowRef.current = true;
          }}
          onMouseLeave={() => {
            isHoveredWorkflowRef.current = false;
          }}
        >
          {/* Left Column: Persistent Sticky Obsidian Stage */}
          <div
            ref={stageWrapperRef}
            className="w-full lg:w-[56%] lg:sticky lg:top-28"
          >
            {/* Mobile / Tablet compact step tabs so workflow stays operable above step copy */}
            {mode === "workflow" && (
              <div className="mb-4 flex items-center gap-2 overflow-x-auto pb-1 lg:hidden">
                {WORKFLOW_STEPS.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => handleSelectStep(s.id)}
                    className={`min-h-[34px] shrink-0 rounded-full border px-3.5 py-1 text-[11px] uppercase tracking-[0.12em] font-medium transition-colors cursor-pointer ${
                      activeStep === s.id
                        ? "border-[#DFBE7D]/55 bg-[#9B2335] text-white"
                        : "border-white/15 bg-white/[0.04] text-white/65"
                    }`}
                  >
                    {s.stepCode}
                  </button>
                ))}
              </div>
            )}

            <div className="relative overflow-hidden rounded-[28px] border border-white/12 bg-[#140f0e] p-5 sm:p-7 md:p-9 min-h-[450px] sm:min-h-[490px] flex items-center justify-center shadow-[0_32px_90px_rgba(0,0,0,0.65)]">
              {/* Subtle specular glass glint & radial crimson glow behind mockup card */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(85%_70%_at_50%_40%,rgba(155,35,53,0.16),transparent_72%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
              />

              {/* Inner Floating Dark Preview Container */}
              <div className="relative z-10 w-full max-w-[460px] rounded-[24px] border border-white/[0.08] bg-[#1c1615]/95 p-5 sm:p-6 shadow-[0_0_80px_rgba(155,35,53,0.14)]">
                {mode === "chat" ? (
                  <InteractiveChatbotPanel
                    turns={chatTurns}
                    isThinking={isThinking}
                    inputValue={chatInput}
                    onInputChange={setChatInput}
                    onSubmitPrompt={handleSubmitChatPrompt}
                    onResetChat={() => {
                      setChatTurns(INITIAL_CHAT_TURNS);
                      setChatInput("");
                    }}
                    onOpenCurate={onOpenCurate}
                    onSelectPackage={onSelectPackage}
                    inputRef={chatInputRef}
                  />
                ) : (
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeStep}
                      initial={
                        shouldReduceMotion ? false : { opacity: 0, y: 10 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        shouldReduceMotion ? undefined : { opacity: 0, y: -8 }
                      }
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {renderWorkflowStage()}
                    </motion.div>
                  </AnimatePresence>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Scrollytelling Step Triggers (4 Interactive Stages) */}
          <div className="w-full lg:w-[44%] space-y-6 lg:space-y-4">
            {WORKFLOW_STEPS.map((step) => {
              const isActive = mode === "workflow" && activeStep === step.id;
              return (
                <button
                  key={step.id}
                  ref={(el) => {
                    stepRefs.current[step.id] = el;
                  }}
                  type="button"
                  data-step-idx={step.id}
                  onClick={() => handleSelectStep(step.id)}
                  className={`group w-full text-left rounded-2xl border p-6 sm:p-7 lg:min-h-[30vh] flex flex-col justify-center transition-all duration-500 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DFBE7D] ${
                    isActive
                      ? "border-[#DFBE7D]/40 bg-white/[0.05] shadow-[0_20px_50px_rgba(0,0,0,0.4)]"
                      : "border-white/[0.06] bg-white/[0.015] opacity-65 hover:opacity-95 hover:border-white/15"
                  }`}
                >
                  <span className="font-serif italic ak-label text-[#DFBE7D]">
                    {step.stepCode} · {step.accentLabel}
                  </span>

                  <h3 className="ak-h3 text-white mt-2.5">{step.title}</h3>

                  <p className="ak-body text-white/75 mt-3">
                    {step.description}
                  </p>

                  {/* Signature underline accent from ReqFix workflow steps */}
                  <span
                    aria-hidden="true"
                    className={`mt-6 block h-[2px] origin-left rounded-full transition-all duration-500 ${
                      isActive
                        ? "w-16 bg-[#9B2335]"
                        : "w-10 bg-white/20 group-hover:bg-white/45"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Direct Invitation CTA */}
        <div className="mt-16 md:mt-20 max-w-4xl mx-auto rounded-[24px] border border-white/12 bg-white/[0.03] px-6 py-8 sm:px-10 sm:py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="ak-label text-[#DFBE7D]">
              Try It Before You Inquire
            </p>
            <h3 className="ak-h3 text-white mt-1.5">
              Tell our AI chatbot your ideal pace &amp; dream stops
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleOpenLiveChat}
              className="inline-flex items-center gap-2 rounded-[6px] bg-[#9B2335] hover:bg-[#b52a40] px-6 py-3.5 ak-label text-white transition-colors cursor-pointer"
            >
              <MessageSquare className="h-3.5 w-3.5" />
              <span>Talk to Our AI Chatbot</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenCurate?.()}
              className="inline-flex items-center gap-1.5 rounded-[6px] border border-white/25 hover:border-white/60 px-5 py-3.5 ak-label text-white/85 hover:text-white transition-colors cursor-pointer"
            >
              <span>Human Concierge</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Centralized Polite Live Region */}
        <p className="sr-only" role="status" aria-live="polite">
          {chatStatusAnnouncement}
        </p>
      </div>
    </section>
  );
}
