import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import { apiRequest, resolveMediaUrl } from "../lib/api";
import ImageDropzone from "../components/ImageDropzone";

interface HomeSlide {
  _id?: string;
  title: string;
  subtitle: string;
  badge: string;
  image: string;
  ctaPrimaryText: string;
  ctaPrimaryLink: string;
  ctaSecondaryText: string;
  ctaSecondaryLink: string;
  order: number;
  isActive: boolean;
}

const EMPTY_SLIDE: HomeSlide = {
  title: "",
  subtitle: "",
  badge: "Nuwara Eliya • Little England",
  image: "/images/hero-nuwara-eliya.jpg",
  ctaPrimaryText: "Explore Destinations",
  ctaPrimaryLink: "/destinations",
  ctaSecondaryText: "Book via WhatsApp",
  ctaSecondaryLink: "/booking",
  order: 1,
  isActive: true,
};

export default function HomeSlidesManager() {
  const [slides, setSlides] = useState<HomeSlide[]>([]);
  const [editing, setEditing] = useState<HomeSlide | null>(null);

  const load = () => {
    apiRequest<HomeSlide[]>("/home-slides").then(setSlides).catch(console.error);
  };

  useEffect(() => {
    load();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    if (editing._id) {
      await apiRequest(`/home-slides/${editing._id}`, {
        method: "PUT",
        body: JSON.stringify(editing),
      });
    } else {
      await apiRequest("/home-slides", {
        method: "POST",
        body: JSON.stringify(editing),
      });
    }
    setEditing(null);
    load();
  };

  const handleDelete = async (id?: string) => {
    if (!id || !confirm("Delete this slide?")) return;
    await apiRequest(`/home-slides/${id}`, { method: "DELETE" });
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#0F2419]">Home Page &amp; Hero Slides</h1>
          <p className="text-sm text-[#5C6B62]">
            Manage full-screen hero slides, badges, and call-to-action buttons.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setEditing({ ...EMPTY_SLIDE, order: slides.length + 1 })}
          className="inline-flex items-center gap-2 rounded-full bg-[#0F2419] px-5 py-2.5 text-sm font-semibold text-white"
        >
          <Plus className="h-4 w-4" /> Add Slide
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {slides.map((s) => (
          <div
            key={s._id}
            className="overflow-hidden rounded-2xl bg-white border border-[#E5E0D6] shadow-sm flex flex-col"
          >
            <div className="h-44 bg-[#0F2419] relative">
              <img
                src={resolveMediaUrl(s.image)}
                alt={s.title}
                className="h-full w-full object-cover"
              />
              <span className="absolute top-3 left-3 rounded-full bg-[#0F2419]/80 px-3 py-1 text-[11px] font-semibold text-[#C2EA56]">
                Order #{s.order}
              </span>
              <span
                className={`absolute top-3 right-3 rounded-full px-3 py-1 text-[11px] font-semibold ${
                  s.isActive ? "bg-emerald-500 text-white" : "bg-gray-400 text-white"
                }`}
              >
                {s.isActive ? "Active" : "Hidden"}
              </span>
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-[#C2EA56]">{s.badge}</p>
                <h3 className="text-lg font-bold text-[#0F2419] mt-1">{s.title}</h3>
                <p className="text-sm text-[#5C6B62] mt-1 line-clamp-2">{s.subtitle}</p>
              </div>
              <div className="flex gap-2 mt-4 pt-3 border-t border-[#F0ECE3]">
                <button
                  type="button"
                  onClick={() => setEditing(s)}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#F2EFE9] px-3 py-1.5 text-xs font-semibold text-[#0F2419]"
                >
                  <Pencil className="h-3.5 w-3.5" /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(s._id)}
                  className="inline-flex items-center gap-1 rounded-lg bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto">
          <form
            onSubmit={handleSave}
            className="w-full max-w-xl rounded-2xl bg-white p-6 sm:p-8 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#0F2419]">
                {editing._id ? "Edit Hero Slide" : "New Hero Slide"}
              </h2>
              <button type="button" onClick={() => setEditing(null)}>
                <X className="h-5 w-5 text-[#5C6B62]" />
              </button>
            </div>

            <input
              required
              placeholder="Slide Title"
              value={editing.title}
              onChange={(e) => setEditing({ ...editing, title: e.target.value })}
              className="w-full rounded-xl border border-[#DDD7CC] px-3.5 py-2.5 text-sm"
            />
            <input
              placeholder="Badge Text"
              value={editing.badge}
              onChange={(e) => setEditing({ ...editing, badge: e.target.value })}
              className="w-full rounded-xl border border-[#DDD7CC] px-3.5 py-2.5 text-sm"
            />
            <textarea
              rows={2}
              placeholder="Subtitle"
              value={editing.subtitle}
              onChange={(e) => setEditing({ ...editing, subtitle: e.target.value })}
              className="w-full rounded-xl border border-[#DDD7CC] px-3.5 py-2.5 text-sm"
            />
            <ImageDropzone
              label="Slide Background Image"
              value={editing.image}
              onChange={(url) => setEditing({ ...editing, image: url })}
              category="Tea Estates"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                placeholder="Primary CTA Text"
                value={editing.ctaPrimaryText}
                onChange={(e) => setEditing({ ...editing, ctaPrimaryText: e.target.value })}
                className="w-full rounded-xl border border-[#DDD7CC] px-3.5 py-2 text-sm"
              />
              <input
                placeholder="Primary CTA Link"
                value={editing.ctaPrimaryLink}
                onChange={(e) => setEditing({ ...editing, ctaPrimaryLink: e.target.value })}
                className="w-full rounded-xl border border-[#DDD7CC] px-3.5 py-2 text-sm"
              />
            </div>
            <div className="flex items-center justify-between">
              <label className="inline-flex items-center gap-2 text-sm font-medium">
                <input
                  type="checkbox"
                  checked={editing.isActive}
                  onChange={(e) => setEditing({ ...editing, isActive: e.target.checked })}
                />
                Active Slide
              </label>
              <input
                type="number"
                value={editing.order}
                onChange={(e) => setEditing({ ...editing, order: Number(e.target.value) })}
                className="w-24 rounded-xl border border-[#DDD7CC] px-3 py-1.5 text-sm"
              />
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-full px-5 py-2 text-sm text-[#4C5B52]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-full bg-[#0F2419] px-6 py-2 text-sm font-semibold text-white"
              >
                Save Slide
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
