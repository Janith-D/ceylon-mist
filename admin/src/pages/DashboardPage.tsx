import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  MapPin,
  Images,
  HelpCircle,
  Image as ImageIcon,
  Search,
  ArrowRight,
  CalendarCheck,
  MessageSquareHeart,
  Camera,
} from "lucide-react";
import { apiRequest } from "../lib/api";

interface Stats {
  pages: number;
  destinations: number;
  homeSlides: number;
  faqs: number;
  media: number;
  seo: number;
  bookings: number;
  reviews: number;
  gallery: number;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    apiRequest<Stats>("/dashboard/stats")
      .then(setStats)
      .catch((err) => setError(err.message));
  }, []);

  const cards = [
    { label: "Tour Bookings", value: stats?.bookings ?? 0, to: "/bookings", icon: CalendarCheck },
    { label: "Customer Reviews", value: stats?.reviews ?? 0, to: "/reviews", icon: MessageSquareHeart },
    { label: "Website Pages", value: stats?.pages ?? 0, to: "/pages", icon: FileText },
    { label: "Destinations", value: stats?.destinations ?? 0, to: "/destinations", icon: MapPin },
    { label: "Gallery Photos", value: stats?.gallery ?? 0, to: "/gallery", icon: Camera },
    { label: "Home Slides", value: stats?.homeSlides ?? 0, to: "/slides", icon: Images },
    { label: "FAQs", value: stats?.faqs ?? 0, to: "/faqs", icon: HelpCircle },
    { label: "Media Assets", value: stats?.media ?? 0, to: "/media", icon: ImageIcon },
    { label: "SEO Routes", value: stats?.seo ?? 0, to: "/seo", icon: Search },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-[#0F2419]">Dashboard Overview</h1>
        <p className="text-sm text-[#5C6B62] mt-1">
          Manage all Nuwara Eliya website pages, tours, tea grades, media, navigation, and SEO from one place.
        </p>
      </div>

      {error && (
        <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-sm text-amber-800">
          Could not load live stats from backend ({error}). Ensure MongoDB and the backend server are running.
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.to}
              to={card.to}
              className="group rounded-2xl bg-white p-6 border border-[#E5E0D6] shadow-sm hover:border-[#0F2419] hover:shadow-md transition-all"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F2419] text-[#C2EA56]">
                  <Icon className="h-5 w-5" />
                </div>
                <ArrowRight className="h-4 w-4 text-[#8A948D] group-hover:text-[#0F2419] group-hover:translate-x-0.5 transition-all" />
              </div>
              <p className="mt-5 text-3xl font-bold text-[#0F2419]">
                {card.value}
              </p>
              <p className="text-xs font-medium uppercase tracking-wider text-[#5C6B62] mt-1">
                {card.label}
              </p>
            </Link>
          );
        })}
      </div>

      <div className="rounded-2xl bg-[#0F2419] p-8 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-[#C2EA56]">
            Quick Site Settings &amp; WhatsApp Number
          </h2>
          <p className="text-sm text-white/75 mt-1">
            Update your WhatsApp booking number, Nuwara Eliya office address, and brand metadata.
          </p>
        </div>
        <Link
          to="/settings"
          className="rounded-full bg-[#C2EA56] px-6 py-2.5 text-sm font-semibold text-[#0F2419] hover:bg-[#C2EA56] transition-colors shrink-0"
        >
          Open Site Settings
        </Link>
      </div>
    </div>
  );
}
