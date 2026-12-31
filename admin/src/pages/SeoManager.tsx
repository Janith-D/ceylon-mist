import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import { apiRequest } from "../lib/api";
import ImageDropzone from "../components/ImageDropzone";

interface SeoEntry {
  _id?: string;
  route: string;
  pageName: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  ogImage: string;
  robots: string;
}

const EMPTY_SEO: SeoEntry = {
  route: "/",
  pageName: "",
  metaTitle: "",
  metaDescription: "",
  keywords: "",
  ogImage: "/images/hero-nuwara-eliya.jpg",
  robots: "index, follow",
};

export default function SeoManager() {
  const [entries, setEntries] = useState<SeoEntry[]>([]);
  const [editing, setEditing] = useState<SeoEntry | null>(null);

  const load = () => {
    apiRequest<SeoEntry[]>("/seo").then(setEntries).catch(console.error);
  };

  useEffect(() => {
    load();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    if (editing._id) {
      await apiRequest(`/seo/${editing._id}`, {
        method: "PUT",
        body: JSON.stringify(editing),
      });
    } else {
      await apiRequest("/seo", {
        method: "POST",
        body: JSON.stringify(editing),
      });
    }
    setEditing(null);
    load();
  };

  const handleDelete = async (id?: string) => {
    if (!id || !confirm("Delete this SEO config?")) return;
    await apiRequest(`/seo/${id}`, { method: "DELETE" });
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#0F2419]">SEO Manager</h1>
          <p className="text-sm text-[#5C6B62]">
            Control Meta Titles, Descriptions, Keywords, OpenGraph images, and Robots directives per route.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setEditing({ ...EMPTY_SEO })}
          className="inline-flex items-center gap-2 rounded-full bg-[#0F2419] px-5 py-2.5 text-sm font-semibold text-white"
        >
          <Plus className="h-4 w-4" /> Add Route SEO
        </button>
      </div>

      <div className="space-y-4">
        {entries.map((s) => (
          <div
            key={s._id}
            className="rounded-2xl bg-white p-6 border border-[#E5E0D6] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-[#F2EFE9] px-2.5 py-0.5 text-xs font-mono font-semibold text-[#0F2419]">
                  {s.route}
                </span>
                <span className="text-xs text-[#C2EA56] font-semibold">{s.pageName}</span>
              </div>
              <h3 className="font-bold text-[#0F2419]">{s.metaTitle}</h3>
              <p className="text-xs text-[#5C6B62] max-w-2xl">{s.metaDescription}</p>
            </div>
            <div className="flex gap-2 shrink-0">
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
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <form
            onSubmit={handleSave}
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#0F2419]">
                {editing._id ? `Edit SEO: ${editing.route}` : "New Route SEO"}
              </h2>
              <button type="button" onClick={() => setEditing(null)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input
                required
                placeholder="Route (e.g. /about)"
                value={editing.route}
                onChange={(e) => setEditing({ ...editing, route: e.target.value })}
                className="rounded-xl border border-[#DDD7CC] px-3.5 py-2 text-sm font-mono"
              />
              <input
                required
                placeholder="Page Name"
                value={editing.pageName}
                onChange={(e) => setEditing({ ...editing, pageName: e.target.value })}
                className="rounded-xl border border-[#DDD7CC] px-3.5 py-2 text-sm"
              />
            </div>
            <input
              required
              placeholder="Meta Title"
              value={editing.metaTitle}
              onChange={(e) => setEditing({ ...editing, metaTitle: e.target.value })}
              className="w-full rounded-xl border border-[#DDD7CC] px-3.5 py-2 text-sm"
            />
            <textarea
              rows={3}
              placeholder="Meta Description"
              value={editing.metaDescription}
              onChange={(e) => setEditing({ ...editing, metaDescription: e.target.value })}
              className="w-full rounded-xl border border-[#DDD7CC] px-3.5 py-2 text-sm"
            />
            <input
              placeholder="Keywords (comma-separated)"
              value={editing.keywords}
              onChange={(e) => setEditing({ ...editing, keywords: e.target.value })}
              className="w-full rounded-xl border border-[#DDD7CC] px-3.5 py-2 text-sm"
            />
            <ImageDropzone
              label="OpenGraph (OG) Social Image"
              value={editing.ogImage}
              onChange={(url) => setEditing({ ...editing, ogImage: url })}
              category="Other"
            />
            <input
              placeholder="Robots (index, follow)"
              value={editing.robots}
              onChange={(e) => setEditing({ ...editing, robots: e.target.value })}
              className="w-full rounded-xl border border-[#DDD7CC] px-3.5 py-2 text-sm"
            />
            <div className="flex justify-end gap-3">
              <button type="button" onClick={() => setEditing(null)} className="px-4 py-2 text-sm">
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-full bg-[#0F2419] px-6 py-2 text-sm font-semibold text-white"
              >
                Save SEO
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
