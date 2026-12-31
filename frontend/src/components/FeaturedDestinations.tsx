"use client";

import { useEffect, useState } from "react";
import { fetchDestinations, type Destination } from "@/data/destinations";
import DestinationCard from "@/components/DestinationCard";

export default function FeaturedDestinations() {
  const [items, setItems] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDestinations()
      .then((data) => setItems(data.slice(0, 3)))
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className="h-96 rounded-2xl bg-[#F2EFE9] animate-pulse border border-[#E6E1D8]"
          />
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="rounded-2xl bg-[#FAF9F6] border border-[#E6E1D8] p-12 text-center">
        <p className="font-serif text-2xl text-[#0F2419]">
          No destinations published yet
        </p>
        <p className="mt-2 text-sm text-[#4C5B52]">
          Add destinations in the Admin Panel to showcase them here.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {items.map((dest) => (
        <DestinationCard key={dest.slug} destination={dest} />
      ))}
    </div>
  );
}
