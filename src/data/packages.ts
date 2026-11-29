export type PackageSurfaceVariant = "linen" | "warm-sand";

export interface TourSubcategory {
  id: string;
  name: string;
  duration: string;
  stay: string;
  image: string;
  routeSummary: string;
  itineraryStops: string[];
  priceFrom: number;
  badge: string;
  offerBadge?: string;
  promoTag?: string;
  surfaceVariant: PackageSurfaceVariant;
  ctaLabel: "View Journey" | "Refine Journey";
  narrative: string;
  highlights: string[];
}

export interface PackageCategory {
  id: "city-breaks" | "countryside-escapes" | "grand-tours";
  title: string;
  subtitle: string;
  image: string;
  subcategories: TourSubcategory[];
}

export interface PackageWithCategory extends TourSubcategory {
  categoryId: PackageCategory["id"];
  categoryTitle: string;
}

export const PACKAGE_CATEGORIES: PackageCategory[] = [
  {
    id: "city-breaks",
    title: "City Breaks",
    subtitle: "2–3 day city and cultural trips",
    image: "/images/places/city-wall.jpg",
    subcategories: [
      {
        id: "two-day-city",
        name: "Two-Day City Route",
        duration: "2 Days / 1 Night",
        stay: "4–5★ Xi'an City Hotel",
        image: "/images/places/city-wall.jpg",
        routeSummary: "Xi'an City Wall · Terracotta Army · Lishan",
        itineraryStops: [
          "Xi'an City Wall",
          "Shaanxi History Museum",
          "Yisu Society",
          "Daming Palace",
          "Terracotta Army",
          "Lishan Cave Dwellings",
        ],
        priceFrom: 425,
        badge: "Private Ready-to-Book",
        offerBadge: "Signature",
        promoTag: "Private Cultural Access",
        surfaceVariant: "linen",
        ctaLabel: "View Journey",
        narrative:
          "Cycle along Xi'an's ancient Ming ramparts, explore imperial treasures inside Shaanxi History Museum, experience Qinqiang opera and shadow puppetry at Yisu Society, dine at an immersive Daming Palace royal banquet, and stand before the Terracotta Army before enjoying tea at Lishan Cave Dwellings.",
        highlights: [
          "Xi'an City Wall, Shaanxi History Museum & Yisu Society",
          "Daming Palace immersive Tang-style banquet",
          "Terracotta Warriors tour, clay DIY & Lishan Cave tea culture",
        ],
      },
      {
        id: "tongchen-three-day",
        name: "TongChen Three-Day Heritage",
        duration: "3 Days / 2 Nights",
        stay: "Tongchen Hotel Xi'an",
        image: "/images/places/tang-paradise.jpg",
        routeSummary: "Qinglong Temple · Terracotta Army · Huaqing Palace",
        itineraryStops: [
          "Qinglong Temple",
          "Tang Paradise",
          "Terracotta Army",
          "Jianshan Tea House",
          "Huaqing Palace",
          "Equestrian Ranch",
        ],
        priceFrom: 679,
        badge: "Private Ready-to-Book",
        promoTag: "Resort & Equestrian Hosting",
        surfaceVariant: "linen",
        ctaLabel: "View Journey",
        narrative:
          "Blend Tang Dynasty heritage with slow resort hosting — from Qinglong Temple and Hanfu photography in Tang Paradise to the Terracotta Warriors, Jianshan Tea House, Huaqing Palace, the Song of Everlasting Sorrow evening drama, and a private equestrian morning.",
        highlights: [
          "Qinglong Temple & Tang Paradise Hanfu experience",
          "Terracotta Warriors, Huaqing Palace & Song of Everlasting Sorrow",
          "Tongchen evening poolside gathering & equestrian riding",
        ],
      },
    ],
  },
  {
    id: "countryside-escapes",
    title: "Countryside & Escapes",
    subtitle: "Mountain retreats, scenic valleys and nature getaways",
    image: "/images/places/huanxi-mountain.jpeg",
    subcategories: [
      {
        id: "tongchen-two-day",
        name: "TongChen Two-Day Escape",
        duration: "2 Days / 1 Night",
        stay: "Tongchen Hotel Xi'an",
        image: "/images/places/jingyu-valley.png",
        routeSummary: "Banpo Museum · Jingyu Valley · Equestrian Ranch",
        itineraryStops: [
          "Banpo Museum",
          "Jingyu Valley Bamboo Forest",
          "Tongchen Poolside",
          "Equestrian Ranch",
        ],
        priceFrom: 399,
        badge: "Countryside Escape",
        surfaceVariant: "linen",
        ctaLabel: "View Journey",
        narrative:
          "A restorative countryside rhythm pairing prehistoric Yangshao relics at Banpo Museum with misty walks and boating through Jingyu Valley Bamboo Forest, relaxed sunset hospitality poolside, and guided morning riding at a suburban equestrian ranch.",
        highlights: [
          "Banpo prehistoric museum & Jingyu Valley bamboo walk",
          "Sunset poolside social & local specialty dining",
          "Private horse-riding lesson & ranch visit",
        ],
      },
      {
        id: "huanxi-three-day",
        name: "Huanxi Mountain Three-Day Retreat",
        duration: "3 Days / 2 Nights",
        stay: "Huanxi Mountain Forest Resort",
        image: "/images/places/huanxi-mountain.jpeg",
        routeSummary: "Shiquan Ancient Town · Huanxi Mountain · Hanzhong",
        itineraryStops: [
          "Shiquan Ancient Town",
          "Huanxi Mountain",
          "Qingshui Miao Village",
          "Tiankeng Sinkhole",
          "Bashan Forest",
          "Zhenba Old Street",
        ],
        priceFrom: 699,
        badge: "Countryside Escape",
        offerBadge: "Limited Groups",
        promoTag: "Qinling Mountain Sanctuary",
        surfaceVariant: "linen",
        ctaLabel: "View Journey",
        narrative:
          "Journey south across the Qinling range to Han River-side Shiquan Ancient Town and Huanxi Mountain Forest Resort. Immerse in Qingshui Miao village heritage, explore the monumental Tiankeng karst sinkhole, stroll Bashan forest trails, and practice tie-dye folk craft in Zhenba.",
        highlights: [
          "Han River Shiquan Ancient Town & Huanxi forest stay",
          "Qingshui Miao village embroidery & Tiankeng karst caves",
          "Lixiping valley, Bashan forest & Zhenba Old Street tie-dye",
        ],
      },
      {
        id: "yuchen-three-day",
        name: "YuChen Three-Day Sanctuary",
        duration: "3 Days / 2 Nights",
        stay: "Yuchen Hotel",
        image: "/images/places/buckwheat-flower-sea.png",
        routeSummary: "Dami Temple · Buckwheat Sea · Qingyukou",
        itineraryStops: [
          "Dami Buddha Temple",
          "Buckwheat Flower Sea",
          "Qingyukou Streams",
          "Jingyu Valley",
          "Sumland Island",
        ],
        priceFrom: 689,
        badge: "Countryside Escape",
        offerBadge: "New",
        surfaceVariant: "linen",
        ctaLabel: "View Journey",
        narrative:
          "Designed for calm spiritual and scenic immersion: hand-copy scriptures at tranquil Dami Buddha Temple, wander golden-hour Buckwheat Flower Sea, paint traditional Thangka art beside mountain streams in Qingyukou, and kayak through Jingyu Valley.",
        highlights: [
          "Dami Buddha Temple sutra copying & Buckwheat Flower Sea",
          "Qingyukou stream picnic, Thangka painting & spa massage",
          "Jingyu Valley kayaking & Sumland Island farewell dinner",
        ],
      },
    ],
  },
  {
    id: "grand-tours",
    title: "Grand Tours",
    subtitle: "Longer journeys exploring multiple destinations",
    image: "/images/places/mount-hua.jpg",
    subcategories: [
      {
        id: "five-six-day",
        name: "Multi-Day Valley & Qin Route",
        duration: "5–6 Days",
        stay: "Handpicked 4–5★ Hotels & Boutique Resorts",
        image: "/images/places/terracotta-army.jpg",
        routeSummary: "Terracotta Army · Dami Temple · Jingyu Valley",
        itineraryStops: [
          "Terracotta Army",
          "Banpo Museum",
          "Dami Buddha Temple",
          "Buckwheat Flower Sea",
          "Qingyukou Valley",
          "Jingyu Bamboo Forest",
        ],
        priceFrom: 1411,
        badge: "Tailormade Journey",
        surfaceVariant: "warm-sand",
        ctaLabel: "Refine Journey",
        narrative:
          "An unhurried multi-destination circuit uniting Xi'an's defining Qin dynasty Terracotta Army and Neolithic Banpo heritage with secluded mountain valleys, Dami Buddha Temple, Buckwheat Flower Sea, Qingyukou streams, and Jingyu Bamboo Forest.",
        highlights: [
          "Terracotta Army Museum guided tour & Banpo Museum",
          "Dami Buddha Temple & northern Buckwheat Flower Sea",
          "Qingyukou mountain valleys & Jingyu Bamboo Forest",
        ],
      },
      {
        id: "seven-day",
        name: "Seven-Day Grand Chang'an & Mount Hua",
        duration: "7 Days / 6 Nights",
        stay: "Handpicked 4–5★ Hotels & Mountain Stays",
        image: "/images/places/mount-hua.jpg",
        routeSummary: "Xi'an Icons · Terracotta & Lishan · Mount Hua",
        itineraryStops: [
          "Bell Tower",
          "Beilin Museum",
          "DaCi'en Temple",
          "Tang Paradise",
          "Terracotta Army",
          "Lishan Cave",
          "Mount Hua",
        ],
        priceFrom: 1699,
        badge: "Tailormade Journey",
        offerBadge: "Flagship",
        surfaceVariant: "warm-sand",
        ctaLabel: "Refine Journey",
        narrative:
          "Our flagship week-long odyssey linking Xi'an's living urban landmarks — Bell Tower, Beilin Forest of Steles, DaCi'en Temple, and Tang Paradise — with the Terracotta Army, quiet Lishan Cave Dwellings, and sacred Taoist peaks on Mount Hua.",
        highlights: [
          "Bell Tower, Beilin Museum, DaCi'en Temple & Tang Paradise",
          "Terracotta Army & Lishan Mountain Cave Dwellings",
          "Sacred Taoist granite ridges of Mount Hua",
        ],
      },
    ],
  },
];

const PACKAGE_BY_ID: Record<string, PackageWithCategory> = Object.fromEntries(
  PACKAGE_CATEGORIES.flatMap((category) =>
    category.subcategories.map((sub) => [
      sub.id,
      {
        ...sub,
        categoryId: category.id,
        categoryTitle: category.title,
      },
    ])
  )
);

/**
 * Curated order for the "All Journeys" view so the first 3 visible cards
 * showcase all three journey styles (City Breaks, Countryside, and Tailormade Grand Tour).
 */
const FEATURED_ORDER = [
  "two-day-city",
  "huanxi-three-day",
  "seven-day",
  "tongchen-three-day",
  "yuchen-three-day",
  "five-six-day",
  "tongchen-two-day",
];

export const ALL_PACKAGES: PackageWithCategory[] = FEATURED_ORDER.map(
  (id) => PACKAGE_BY_ID[id]
).filter(Boolean);
