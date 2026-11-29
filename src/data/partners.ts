export interface BrandPartner {
  id: string;
  name: string;
  category: string;
  logo: string;
  marqueeSizeClass: string;
  footerSizeClass: string;
}

export const BRAND_PARTNERS: BrandPartner[] = [
  {
    id: "marriott",
    name: "Marriott",
    category: "Hospitality Partner",
    logo: "/images/partners/marriott.svg",
    marqueeSizeClass: "h-25 w-auto",
    footerSizeClass: "h-10 w-auto",
  },
  {
    id: "hilton",
    name: "Hilton",
    category: "Hospitality Partner",
    logo: "/images/partners/hilton.svg",
    marqueeSizeClass: "h-30 w-auto",
    footerSizeClass: "h-11 w-auto",
  },
  {
    id: "atour",
    name: "Atour",
    category: "Boutique Hospitality",
    logo: "/images/partners/atour.svg",
    marqueeSizeClass: "h-40 w-auto",
    footerSizeClass: "h-16 w-auto",
  },
  {
    id: "hyatt",
    name: "World of Hyatt",
    category: "Hospitality Partner",
    logo: "/images/partners/hyatt.svg",
    marqueeSizeClass: "h-24 w-auto",
    footerSizeClass: "h-11 w-auto",
  },
  {
    id: "yuchen",
    name: "YuChen 雨尘",
    category: "Sanctuary Resort",
    logo: "/images/partners/yuchen.png",
    marqueeSizeClass: "h-30 w-auto",
    footerSizeClass: "h-14 w-auto",
  },
  {
    id: "tripcom",
    name: "Trip.com",
    category: "Travel Distribution",
    logo: "/images/partners/tripcom.svg",
    marqueeSizeClass: "h-20 w-auto",
    footerSizeClass: "h-8 w-auto",
  },
];
