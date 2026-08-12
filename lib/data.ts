export const hotel = {
  name: "The Moon Kampot Boutique",
  tagline: "Riverside rooms under a Kampot moon",
  rating: 4.2,
  reviewCount: 35,
  stars: 3,
  address: "Riverside, Kampot 07451, Krong Kampot, Cambodia",
  phone1: "077 324 889",
  phone2: "088 895 7888",
  email: "rs.themoonkampot@gmail.com",
  telegram: "https://t.me/themoonkampotboutique",
  facebook: "https://www.facebook.com/twomoonshotels/",
  mapsUrl: "https://maps.app.goo.gl/WysTKL84HmfHHEB16",
  mapsEmbedQuery: "The Moon Kampot Boutique, Riverside, Kampot, Cambodia",
  checkIn: "2:00 PM",
  checkOut: "12:00 PM",
  roomCount: 20,
};

export type Room = {
  slug: string;
  name: string;
  category: string;
  priceFrom: number;
  priceTo: number;
  description: string;
  features: string[];
};

export const rooms: Room[] = [
  {
    slug: "khmer-wooden-bungalow",
    name: "Khmer Wooden Bungalow",
    category: "Bungalow",
    priceFrom: 27,
    priceTo: 35,
    description:
      "A single-storey wooden bungalow set among the garden, closest to the riverbank. Simple, breezy, and quiet — no air-con, just the river breeze through the shutters.",
    features: ["Private patio", "Garden view", "Fan cooled", "Hot water", "Free Wi-Fi"],
  },
  {
    slug: "traditional-khmer-house",
    name: "Traditional Khmer Wooden House",
    category: "Wooden House",
    priceFrom: 35,
    priceTo: 45,
    description:
      "Raised on stilts in the traditional Kampot style, with a private balcony framed for sunrise over the river and sunset behind Bokor Mountain.",
    features: ["Balcony", "River & mountain view", "Air-conditioned", "Fridge", "Free Wi-Fi"],
  },
  {
    slug: "boutique-hotel-room",
    name: "Boutique Hotel Room",
    category: "Hotel Room",
    priceFrom: 40,
    priceTo: 60,
    description:
      "One of fourteen rooms in the main riverside building, close to the pool, lounge bar and restaurant — built for guests who want the full boutique service.",
    features: ["Air-conditioned", "Balcony", "Pool access", "Fridge", "Free Wi-Fi", "Free breakfast"],
  },
];

export const amenities = [
  { label: "Free Wi-Fi", icon: "wifi" },
  { label: "Free breakfast", icon: "coffee" },
  { label: "Free parking", icon: "car" },
  { label: "Outdoor pool", icon: "waves" },
  { label: "Air-conditioned", icon: "wind" },
  { label: "Laundry service", icon: "shirt" },
  { label: "Lounge bar", icon: "martini" },
  { label: "Two restaurants", icon: "utensils" },
];

export const nav = [
  { href: "/", label: "Home" },
  { href: "/rooms", label: "Rooms" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
