import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import { apiRequest, resolveMediaUrl } from "../lib/api";
import ImageDropzone from "../components/ImageDropzone";

interface Destination {
  _id?: string;
  slug: string;
  name: string;
  tagline: string;
  category: "Tea Factory" | "Waterfall" | "Tea & Waterfall Combo";
  location: string;
  altitude: string;
  duration: string;
  pricePerPerson: number;
  image: string;
  shortDescription: string;
  description: string;
  isPublished: boolean;
}

const EMPTY_DEST: Destination = {
  slug: "",
  name: "",
  tagline: "",
  category: "Tea Factory",
  location: "",
  altitude: "",
  duration: "",
  pricePerPerson: 0,
  image: "",
  shortDescription: "",
  description: "",
  isPublished: true,
};

export default function DestinationsManager() {
  const [items, setItems] = useState<Destination[]>([]);
  const [editing, setEditing] = useState<Destination | null>(null);

  const load = () => {
    apiRequest<Destination[]>("/destinations").then(setItems).catch(console.error);
  };

  useEffect(() => {
    load();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    if (editing._id) {
      await apiRequest(`/destinations/${editing._id}`, {
        method: "PUT",
        body: JSON.stringify(editing),
      });
    } else {
      await apiRequest("/destinations", {
        method: "POST",
        body: JSON.stringify(editing),
      });
    }
    setEditing(null);
    load();
  };

  const handleDelete = async (id?: string) => {
    if (!id || !confirm("Delete this destination?")) return;
    await apiRequest(`/destinations/${id}`, { method: "DELETE" });
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#0F2419]">Destinations &amp; Tours</h1>
          <p className="text-sm text-[#5C6B62]">
            Manage Nuwara Eliya tea factories, waterfalls, pricing, and itineraries.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setEditing({ ...EMPTY_DEST })}
          className="inline-flex items-center gap-2 rounded-full bg-[#0F2419] px-5 py-2.5 text-sm font-semibold text-white"
        >
          <Plus className="h-4 w-4" /> Add Destination
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((d) => (
          <div
            key={d._id}
            className="rounded-2xl bg-white border border-[#E5E0D6] overflow-hidden flex flex-col"
          >
            <div className="h-40 bg-[#0F2419] relative">
              <img src={resolveMediaUrl(d.image)} alt={d.name} className="h-full w-full object-cover" />
              <span className="absolute top-3 left-3 rounded-full bg-[#0F2419]/85 px-2.5 py-0.5 text-[11px] font-semibold text-[#C2EA56]">
                {d.category}
              </span>
              <span className="absolute top-3 right-3 rounded-full bg-white px-2.5 py-0.5 text-xs font-bold text-[#0F2419]">
                ${d.pricePerPerson}
              </span>
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-base text-[#0F2419]">{d.name}</h3>
                <p className="text-xs text-[#C2EA56] mt-0.5">{d.location} • {d.duration}</p>
                <p className="text-xs text-[#5C6B62] mt-2 line-clamp-2">{d.shortDescription}</p>
              </div>
              <div className="flex gap-2 mt-4 pt-3 border-t border-[#F0ECE3]">
                <button
                  type="button"
                  onClick={() => setEditing(d)}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#F2EFE9] px-3 py-1.5 text-xs font-semibold text-[#0F2419]"
                >
                  <Pencil className="h-3.5 w-3.5" /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(d._id)}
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
            className="w-full max-w-2xl rounded-2xl bg-white p-6 sm:p-8 shadow-2xl space-y-4 my-8"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#0F2419]">
                {editing._id ? `Edit ${editing.name}` : "New Destination"}
              </h2>
              <button type="button" onClick={() => setEditing(null)}>
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <input
                required
                placeholder="Destination Name"
                value={editing.name}
                onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                className="rounded-xl border border-[#DDD7CC] px-3.5 py-2 text-sm"
              />
              <input
                required
                placeholder="URL Slug (e.g. pedro-tea-estate)"
                value={editing.slug}
                onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                className="rounded-xl border border-[#DDD7CC] px-3.5 py-2 text-sm"
              />
              <select
                value={editing.category}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    category: e.target.value as Destination["category"],
                  })
                }
                className="rounded-xl border border-[#DDD7CC] px-3.5 py-2 text-sm"
              >
                <option value="Tea Factory">Tea Factory</option>
                <option value="Waterfall">Waterfall</option>
                <option value="Tea & Waterfall Combo">Tea &amp; Waterfall Combo</option>
              </select>
              <input
                type="number"
                required
                placeholder="Price per Person ($)"
                value={editing.pricePerPerson}
                onChange={(e) =>
                  setEditing({ ...editing, pricePerPerson: Number(e.target.value) })
                }
                className="rounded-xl border border-[#DDD7CC] px-3.5 py-2 text-sm"
              />
              <input
                placeholder="Location"
                value={editing.location}
                onChange={(e) => setEditing({ ...editing, location: e.target.value })}
                className="rounded-xl border border-[#DDD7CC] px-3.5 py-2 text-sm"
              />
              <input
                placeholder="Duration (e.g. 2.5 Hours)"
                value={editing.duration}
                onChange={(e) => setEditing({ ...editing, duration: e.target.value })}
                className="rounded-xl border border-[#DDD7CC] px-3.5 py-2 text-sm"
              />
            </div>

            <input
              required
              placeholder="Tagline"
              value={editing.tagline}
              onChange={(e) => setEditing({ ...editing, tagline: e.target.value })}
              className="w-full rounded-xl border border-[#DDD7CC] px-3.5 py-2 text-sm"
            />
            <ImageDropzone
              label="Destination Cover Image"
              value={editing.image}
              onChange={(url) => setEditing({ ...editing, image: url })}
              category="Waterfalls"
            />
            <textarea
              rows={2}
              required
              placeholder="Short Description"
              value={editing.shortDescription}
              onChange={(e) => setEditing({ ...editing, shortDescription: e.target.value })}
              className="w-full rounded-xl border border-[#DDD7CC] px-3.5 py-2 text-sm"
            />
            <textarea
              rows={3}
              required
              placeholder="Full Description"
              value={editing.description}
              onChange={(e) => setEditing({ ...editing, description: e.target.value })}
              className="w-full rounded-xl border border-[#DDD7CC] px-3.5 py-2 text-sm"
            />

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
                Save Destination
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
