import type { PackageCategory } from "@/data/packages";

export interface WorkflowStep {
  id: number;
  stepCode: string;
  title: string;
  description: string;
  accentLabel: string;
}

export interface GeneratedDayPlan {
  day: string;
  title: string;
  route: string;
  accessNote: string;
}

export interface AiItineraryPlan {
  headline: string;
  summary: string;
  recommendedCategoryId: PackageCategory["id"];
  recommendedCategoryLabel: string;
  recommendedSubcategoryId: string;
  matchedStay: string;
  days: GeneratedDayPlan[];
}

export interface ChatTurn {
  id: string;
  role: "user" | "assistant";
  text: string;
  plan?: AiItineraryPlan;
}

export const RIBBON_TOKENS = [
  "TALK TO OUR AI CHATBOT",
  "XI'AN PRIVATE HERITAGE",
  "QINLING SANCTUARIES",
  "BESPOKE ROUTE IDEATION",
  "DAY-BY-DAY CURATION",
  "TERRACOTTA PIT 1",
  "HUANXI MOUNTAIN",
  "MOUNT HUA",
] as const;

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    id: 0,
    stepCode: "Step 01",
    title: "Share your rhythm & preferences in plain conversation",
    description:
      "Tell our native AI chatbot how many days you have, who is traveling, and whether you crave quiet archaeology, bamboo mountain resorts, or culinary evenings—zero forms required.",
    accentLabel: "Conversational Ideation",
  },
  {
    id: 1,
    stepCode: "Step 02",
    title: "Preferences analyzed against real private access",
    description:
      "In seconds, Tangxu's planner cross-references museum timed entries, Yisu Opera matinees, Lishan cave tea tastings, and scenic transfer times across Shaanxi so no day feels rushed.",
    accentLabel: "Constraint Mapping",
  },
  {
    id: 2,
    stepCode: "Step 03",
    title: "Sanctuaries & iconic stops routed seamlessly",
    description:
      "Our AI automatically pairs boutique stays—from Tongchen poolside villas to Huanxi infinity terraces—with curated cultural stops into one cohesive journey architecture.",
    accentLabel: "Smart Matching",
  },
  {
    id: 3,
    stepCode: "Step 04",
    title: "Refine any day live & transfer to our specialists",
    description:
      "Ask the chatbot to slow a morning, add Mount Hua or calligraphy rubbings at Beilin, or hand your finished blueprint straight to a Tangxu Senior Journey Architect.",
    accentLabel: "Live Blueprint",
  },
];

export const QUICK_CHAT_PROMPTS = [
  "Plan a 3-day tranquil mountain & tea escape",
  "Suggest a 5-day Xi'an heritage & valley tour",
  "Design a 2-day private City Wall & warriors route",
] as const;

export function generateItineraryFromPrompt(rawInput: string): AiItineraryPlan {
  const input = rawInput.toLowerCase();

  const wantsGrand =
    /\b(5|6|7|8|9|10|week|grand|panorama|mount hua|huashan|long)\b/.test(
      input
    );
  const wantsMountain =
    /\b(mountain|nature|retreat|resort|pool|bamboo|jingyu|huanxi|yuchen|zen|temple|tea|quiet|escape|valley|relax|spa)\b/.test(
      input
    );
  const wantsCityShort =
    /\b(2|two|short|city|wall|food|muslim|opera|museum|brief)\b/.test(input);

  if (wantsGrand || (!wantsMountain && !wantsCityShort && input.includes("history"))) {
    const isSevenDay = /\b(6|7|8|9|week|hua|huashan)\b/.test(input);
    return {
      headline: isSevenDay
        ? "7-Day Grand Chang'an & Mount Hua Blueprint"
        : "5-Day Qinling Valleys & Imperial Legacy",
      summary:
        "I have composed an unhurried multi-destination circuit balancing Emperor Qin's Terracotta legions with secluded Qinling sanctuaries and private museum specialists.",
      recommendedCategoryId: "grand-tours",
      recommendedCategoryLabel: "Grand Tours",
      recommendedSubcategoryId: isSevenDay ? "seven-day" : "five-six-day",
      matchedStay: isSevenDay
        ? "5★ Xi'an Urban Sanctuary & Mount Hua Peak Stay"
        : "Tongchen & Yuchen Boutique Sanctuary Collection",
      days: isSevenDay
        ? [
            {
              day: "Days 1–2",
              title: "Bell Tower, Beilin Steles & Tang Paradise",
              route: "Xi'an Ancient Quarter · Private Historian Walk",
              accessNote: "Morning stone rubbing salon + evening Tang illuminations",
            },
            {
              day: "Days 3–4",
              title: "Terracotta Army Pit 1 & Lishan Cave Tea",
              route: "Lintong Archaeological Corridor",
              accessNote: "Early-entry conservation brief + cliffside gongfu tea",
            },
            {
              day: "Days 5–7",
              title: "Sacred Granite Ridges of Mount Hua",
              route: "West Peak Gondola · Taoist Horizon Trails",
              accessNote: "Sunrise ridge overlook + return private chauffeur transfer",
            },
          ]
        : [
            {
              day: "Days 1–2",
              title: "Terracotta Army & Banpo Neolithic Relics",
              route: "Eastern Xi'an Heritage Route",
              accessNote: "Dedicated specialist guide + Daming Palace private dinner",
            },
            {
              day: "Days 3–4",
              title: "Dami Buddha Temple & Buckwheat Flower Sea",
              route: "Southern Valley Sanctuary",
              accessNote: "Morning sutra copying + golden-hour meadow stroll",
            },
            {
              day: "Day 5",
              title: "Qingyukou Streams & Jingyu Bamboo Forest",
              route: "Qinling Foothills · Xi'an",
              accessNote: "Stream-side Thangka craft + bamboo rafting afternoon",
            },
          ],
    };
  }

  if (wantsMountain) {
    const isHuanxi = /\b(huanxi|pool|infinity|shiquan|karst|miao|3|three)\b/.test(
      input
    );
    return {
      headline: isHuanxi
        ? "3-Day Huanxi Mountain & Han River Escape"
        : "3-Day Jingyu Bamboo & Sanctuary Escape",
      summary:
        "Tuned for calm restoration away from crowds: mountain ridge infinity pools, bamboo valley walks, and artisan craft hosted at an unhurried rhythm.",
      recommendedCategoryId: "countryside-escapes",
      recommendedCategoryLabel: "Countryside & Escapes",
      recommendedSubcategoryId: isHuanxi ? "huanxi-three-day" : "yuchen-three-day",
      matchedStay: isHuanxi
        ? "Huanxi Mountain Forest Resort (Infinity Pool Suites)"
        : "Yuchen Mountain Sanctuary",
      days: isHuanxi
        ? [
            {
              day: "Day 1",
              title: "Cross the Qinling Range to Shiquan & Huanxi",
              route: "Han River Riverside Town -> Forest Ridge",
              accessNote: "Chauffeured transfer + dusk forest infinity pool unwind",
            },
            {
              day: "Day 2",
              title: "Qingshui Miao Heritage & Tiankeng Sinkhole",
              route: "Karst Canyon & Embroidery Workshop",
              accessNote: "Intangible heritage host visit + canyon viewing deck",
            },
            {
              day: "Day 3",
              title: "Bashan Forest Mist & Zhenba Old Street Craft",
              route: "Alpine Pine Trails -> Botanical Indigo Dye",
              accessNote: "Private botanical tie-dye session before afternoon return",
            },
          ]
        : [
            {
              day: "Day 1",
              title: "Dami Buddha Temple & Buckwheat Blossoms",
              route: "Southern Hills Sanctuary",
              accessNote: "Quiet morning meditation + brush calligraphy session",
            },
            {
              day: "Day 2",
              title: "Qingyukou Mountain Stream Picnic & Thangka Art",
              route: "Alpine Creekside Pavilion",
              accessNote: "Artisan-led mineral pigment painting + botanical spa",
            },
            {
              day: "Day 3",
              title: "Jingyu Valley Kayaking & Sumland Farewell",
              route: "Bamboo Canopy Waterways",
              accessNote: "Morning emerald gorge float + sunset chef tasting",
            },
          ],
    };
  }

  const isThreeDayCity = /\b(3|three|tongchen|huaqing|horse|equestrian)\b/.test(
    input
  );
  return {
    headline: isThreeDayCity
      ? "3-Day Chang'an Heritage & Equestrian Hosting"
      : "2-Day Icons of Xi'an Private City Route",
    summary:
      "Crafted around Chang'an's living monuments with private logistics, seamless timed museum entries, and evening cultural immersion.",
    recommendedCategoryId: "city-breaks",
    recommendedCategoryLabel: "City Breaks",
    recommendedSubcategoryId: isThreeDayCity ? "tongchen-three-day" : "two-day-city",
    matchedStay: isThreeDayCity
      ? "Tongchen Resort Xi'an"
      : "5★ South Gate Boutique Residence",
    days: isThreeDayCity
      ? [
          {
            day: "Day 1",
            title: "Qinglong Temple & Tang Paradise Lantern Dusk",
            route: "Southern Chang'an Axis",
            accessNote: "Cherry blossom courtyards + bespoke Hanfu portrait walk",
          },
          {
            day: "Day 2",
            title: "Terracotta Army, Jianshan Tea & Huaqing Drama",
            route: "Lintong Imperial Hot Springs",
            accessNote: "Reserved VIP seats for Song of Everlasting Sorrow",
          },
          {
            day: "Day 3",
            title: "Equestrian Ranch & Poolside Hosting",
            route: "Xi'an Suburb Manor",
            accessNote: "Morning trail riding + bespoke departure transfer",
          },
        ]
      : [
          {
            day: "Day 1",
            title: "Xi'an City Wall, History Museum & Yisu Opera",
            route: "Ming Fortifications -> Daming Palace",
            accessNote: "Cycling South Bastion + Chang'an royal tasting banquet",
          },
          {
            day: "Day 2",
            title: "Terracotta Warriors & Lishan Cliff Tea",
            route: "Pit 1 -> Lishan Cave Dwellings",
            accessNote: "Scholar-led excavation brief + traditional clay craft",
          },
        ],
  };
}
