"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import {
  fetchDestinations,
  type Destination,
  type DestinationCategory,
} from "@/data/destinations";
import DestinationCard from "@/components/DestinationCard";

const FILTER_OPTIONS: Array<"All" | DestinationCategory> = [
  "All",
  "Tea Factory",
  "Waterfall",
  "Tea & Waterfall Combo",
];

export default function DestinationsExplorer() {
  const [items, setItems] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState<"All" | DestinationCategory>("All");
  const [query, setQuery] = useState("");

  useEffect(() => {
    fetchDestinations()
      .then(setItems)
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, []);

  const filtered = items.filter((d) => {
    const matchesCat = category === "All" || d.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      d.name.toLowerCase().includes(q) ||
      d.location.toLowerCase().includes(q) ||
      d.shortDescription.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <div>
      {/* Controls */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-10">
        <div className="flex flex-wrap gap-2">
          {FILTER_OPTIONS.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setCategory(opt)}
              className={`rounded-full px-5 py-2.5 text-xs font-semibold transition-all ${
                category === opt
                  ? "bg-[#0F2419] text-[#C2EA56] shadow-sm"
                  : "bg-white text-[#4C5B52] border border-[#E6E1D8] hover:border-[#0F2419]"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#5C6B62]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search estates or waterfalls..."
            className="w-full rounded-full border border-[#E6E1D8] bg-white pl-10 pr-4 py-2.5 text-sm text-[#1A241E] placeholder:text-[#8A948D] focus:border-[#0F2419] focus:outline-none"
          />
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-96 rounded-2xl bg-[#F2EFE9] animate-pulse border border-[#E6E1D8]"
            />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl bg-white border border-[#E6E1D8] p-12 text-center">
          <p className="font-serif text-2xl text-[#0F2419]">
            {items.length === 0
              ? "No destinations published yet"
              : "No matching destinations found"}
          </p>
          <p className="mt-2 text-sm text-[#4C5B52]">
            {items.length === 0
              ? "Add destinations from the Admin Panel to display them here."
              : "Try clearing your search or selecting \"All\" categories."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((dest) => (
            <DestinationCard key={dest.slug} destination={dest} />
          ))}
        </div>
      )}
    </div>
  );
}
