export type DestinationCategory =
  | "Tea Factory"
  | "Waterfall"
  | "Tea & Waterfall Combo";

export interface Destination {
  _id?: string;
  slug: string;
  name: string;
  tagline: string;
  category: DestinationCategory;
  location: string;
  altitude: string;
  duration: string;
  bestTime?: string;
  pricePerPerson: number;
  image: string;
  gallery?: string[];
  shortDescription: string;
  description: string;
  highlights?: string[];
  included?: string[];
  itinerary?: {
    time: string;
    title: string;
    detail: string;
  }[];
  rating?: number;
  reviewsCount?: number;
  isPublished?: boolean;
}

export const SITE_CONFIG = {
  brandName: "Tea Factory Tours",
  brandSubtitle: "Nuwaraeliya",
  region: "Nuwara Eliya, Sri Lanka",
  whatsappNumber: "94771645134",
  displayPhone: "+94 77 164 5134",
  email: "bookings@premcitytour.lk",
  hours: "Daily: 6:30 AM – 7:30 PM (SLST)",
};

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export function resolvePublicImage(url: string): string {
  if (!url) return "";
  if (url.startsWith("/uploads/")) {
    return `${API_URL.replace("/api", "")}${url}`;
  }
  return url;
}

export async function fetchDestinations(): Promise<Destination[]> {
  const res = await fetch(`${API_URL}/destinations`);
  if (!res.ok) return [];
  const data: Destination[] = await res.json();
  return Array.isArray(data)
    ? data.filter((d) => d.isPublished !== false)
    : [];
}
