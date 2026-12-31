import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X, MapPin } from "lucide-react";
import { apiRequest, resolveMediaUrl } from "../lib/api";
import ImageDropzone from "../components/ImageDropzone";

interface GalleryItem {
  _id?: string;
  title: string;
  location: string;
  description: string;
  image: string;
  order: number;
  isPublished: boolean;
}

const EMPTY_ITEM: GalleryItem = {
  title: "",
  location: "",
  description: "",
  image: "",
  order: 1,
  isPublished: true,
};

export default function GalleryManager() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [editing, setEditing] = useState<GalleryItem | null>(null);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    apiRequest<GalleryItem[]>("/gallery")
      .then(setItems)
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    if (editing.title.trim().length < 2) {
      alert("Title must be at least 2 characters.");
      return;
    }
    if (!editing.image.trim()) {
      alert("Please upload or provide an image URL.");
      return;
    }

    if (editing._id) {
      await apiRequest(`/gallery/${editing._id}`, {
        method: "PUT",
        body: JSON.stringify(editing),
      });
    } else {
      await apiRequest("/gallery", {
        method: "POST",
        body: JSON.stringify(editing),
      });
    }
    setEditing(null);
    load();
  };

  const handleDelete = async (id?: string) => {
    if (!id || !confirm("Delete this gallery photo?")) return;
    await apiRequest(`/gallery/${id}`, { method: "DELETE" });
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0F2419]">Gallery Manager</h1>
          <p className="text-sm text-[#5C6B62]">
            Add and manage Nuwara Eliya photos with title, location, and description for the customer gallery.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setEditing({ ...EMPTY_ITEM, order: items.length + 1 })}
          className="inline-flex items-center gap-2 rounded-full bg-[#0F2419] px-5 py-2.5 text-sm font-semibold text-[#C2EA56]"
        >
          <Plus className="h-4 w-4" /> Add Gallery Photo
        </button>
      </div>

      {loading ? (
        <p className="text-sm text-[#5C6B62]">Loading gallery...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item) => (
            <div
              key={item._id}
              className="overflow-hidden rounded-2xl bg-white border border-[#E5E0D6] flex flex-col justify-between"
            >
              <div>
                <div className="h-48 bg-[#0F2419] relative">
                  <img
                    src={resolveMediaUrl(item.image)}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-[#0F2419]/85 px-2.5 py-0.5 text-[11px] font-semibold text-[#C2EA56]">
                    #{item.order}
                  </span>
                  <span
                    className={`absolute top-3 right-3 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      item.isPublished
                        ? "bg-emerald-500 text-white"
                        : "bg-gray-400 text-white"
                    }`}
                  >
                    {item.isPublished ? "Published" : "Hidden"}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-[#0F2419]">{item.title}</h3>
                  <p className="inline-flex items-center gap-1 text-xs text-[#5C6B62] mt-1">
                    <MapPin className="h-3.5 w-3.5 text-[#0F2419]" />
                    {item.location}
                  </p>
                  {item.description && (
                    <p className="text-xs text-[#5C6B62] mt-2 line-clamp-2">
                      {item.description}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex gap-2 px-5 pb-4 pt-3 border-t border-[#F0ECE3]">
                <button
                  type="button"
                  onClick={() => setEditing(item)}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#F2EFE9] px-3 py-1.5 text-xs font-semibold text-[#0F2419]"
                >
                  <Pencil className="h-3.5 w-3.5" /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item._id)}
                  className="inline-flex items-center gap-1 rounded-lg bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto">
          <form
            onSubmit={handleSave}
            className="w-full max-w-lg rounded-2xl bg-white p-6 sm:p-8 shadow-2xl space-y-4 my-8"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#0F2419]">
                {editing._id ? `Edit: ${editing.title}` : "Add Gallery Photo"}
              </h2>
              <button type="button" onClick={() => setEditing(null)}>
                <X className="h-5 w-5" />
              </button>
            </div>

            <ImageDropzone
              label="Gallery Photo *"
              value={editing.image}
              onChange={(url) => setEditing({ ...editing, image: url })}
              category="Tea Estates"
            />

            <div>
              <label className="block text-xs font-semibold uppercase text-[#4C5B52] mb-1">
                Photo Title *
              </label>
              <input
                required
                minLength={2}
                placeholder="e.g. Ramboda Twin Cascades"
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                className="w-full rounded-xl border border-[#DDD7CC] px-3.5 py-2 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold uppercase text-[#4C5B52] mb-1">
                  Location *
                </label>
                <input
                  required
                  placeholder="e.g. Ramboda Pass"
                  value={editing.location}
                  onChange={(e) =>
                    setEditing({ ...editing, location: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#DDD7CC] px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-[#4C5B52] mb-1">
                  Display Order
                </label>
                <input
                  type="number"
                  value={editing.order}
                  onChange={(e) =>
                    setEditing({ ...editing, order: Number(e.target.value) })
                  }
                  className="w-full rounded-xl border border-[#DDD7CC] px-3.5 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-[#4C5B52] mb-1">
                Description / Caption
              </label>
              <textarea
                rows={3}
                placeholder="Short description of the location or moment..."
                value={editing.description}
                onChange={(e) =>
                  setEditing({ ...editing, description: e.target.value })
                }
                className="w-full rounded-xl border border-[#DDD7CC] px-3.5 py-2 text-sm"
              />
            </div>

            <label className="inline-flex items-center gap-2 text-sm font-medium text-[#0F2419]">
              <input
                type="checkbox"
                checked={editing.isPublished}
                onChange={(e) =>
                  setEditing({ ...editing, isPublished: e.target.checked })
                }
              />
              Published on Customer Website
            </label>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-4 py-2 text-sm text-[#4C5B52]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-full bg-[#0F2419] px-6 py-2 text-sm font-semibold text-[#C2EA56]"
              >
                Save Gallery Photo
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
