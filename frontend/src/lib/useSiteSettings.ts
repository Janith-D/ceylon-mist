"use client";

import { useEffect, useState } from "react";
import { API_URL, SITE_CONFIG } from "@/data/destinations";

export interface LiveSiteSettings {
  brandName: string;
  brandSubtitle: string;
  region: string;
  whatsappNumber: string;
  displayPhone: string;
  email: string;
  hours: string;
  footerText: string;
}

const DEFAULT_SETTINGS: LiveSiteSettings = {
  ...SITE_CONFIG,
  footerText:
    "Curated private journeys through Nuwara Eliya's historic Ceylon tea factories, emerald mountain estates, and cascading highland waterfalls.",
};

export function useSiteSettings(): LiveSiteSettings {
  const [settings, setSettings] = useState<LiveSiteSettings>(DEFAULT_SETTINGS);

  useEffect(() => {
    fetch(`${API_URL}/settings`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data: Partial<LiveSiteSettings>) => {
        if (data && data.brandName) {
          setSettings((prev) => ({
            ...prev,
            brandName: data.brandName || prev.brandName,
            brandSubtitle: data.brandSubtitle || prev.brandSubtitle,
            region: data.region || prev.region,
            whatsappNumber: data.whatsappNumber || prev.whatsappNumber,
            displayPhone: data.displayPhone || prev.displayPhone,
            email: data.email || prev.email,
            hours: data.hours || prev.hours,
            footerText: data.footerText || prev.footerText,
          }));
        }
      })
      .catch(() => {
        // Fallback to DEFAULT_SETTINGS when backend is offline
      });
  }, []);

  return settings;
}
