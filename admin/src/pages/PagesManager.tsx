import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import { apiRequest, resolveMediaUrl } from "../lib/api";
import ImageDropzone from "../components/ImageDropzone";

interface WebsitePage {
  _id?: string;
  slug: string;
  title: string;
  subtitle: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  description: string;
  bodyContent: string;
  status: "published" | "draft";
}

const EMPTY_PAGE: WebsitePage = {
  slug: "",
  title: "",
  subtitle: "",
  heroTitle: "",
  heroSubtitle: "",
  heroImage: "/images/hero-nuwara-eliya.jpg",
  description: "",
  bodyContent: "",
  status: "published",
};

export default function PagesManager() {
  const [pages, setPages] = useState<WebsitePage[]>([]);
  const [editing, setEditing] = useState<WebsitePage | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = () => {
    setLoading(true);
    apiRequest<WebsitePage[]>("/pages")
      .then(setPages)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    try {
      if (editing._id) {
        await apiRequest(`/pages/${editing._id}`, {
          method: "PUT",
          body: JSON.stringify(editing),
        });
      } else {
        await apiRequest("/pages", {
          method: "POST",
          body: JSON.stringify(editing),
        });
      }
      setEditing(null);
      load();
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Save failed");
    }
  };

  const handleDelete = async (id?: string) => {
    if (!id || !confirm("Delete this page?")) return;
    await apiRequest(`/pages/${id}`, { method: "DELETE" });
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0F2419]">Website Pages</h1>
          <p className="text-sm text-[#5C6B62]">
            Edit titles, hero headlines, descriptions, and body content for every page.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setEditing({ ...EMPTY_PAGE })}
          className="inline-flex items-center gap-2 rounded-full bg-[#0F2419] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#183526]"
        >
          <Plus className="h-4 w-4" /> Add Page
        </button>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      {loading ? (
        <p className="text-sm text-[#5C6B62]">Loading pages...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {pages.map((p) => (
            <div
              key={p._id}
              className="overflow-hidden rounded-2xl bg-white border border-[#E5E0D6] flex flex-col justify-between"
            >
              {p.heroImage && (
                <div className="h-40 bg-[#0F2419] relative">
                  <img
                    src={resolveMediaUrl(p.heroImage)}
                    alt={p.title}
                    className="h-full w-full object-cover"
                  />
                  <span
                    className={`absolute top-3 right-3 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      p.status === "published"
                        ? "bg-emerald-500 text-white"
                        : "bg-amber-500 text-white"
                    }`}
                  >
                    {p.status}
                  </span>
                </div>
              )}
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <span className="text-xs font-mono font-semibold text-[#0F2419] bg-[#C2EA56]/35 px-2 py-0.5 rounded">
                    /{p.slug}
                  </span>
                  <h3 className="text-lg font-bold text-[#0F2419] mt-2">{p.title}</h3>
                  <p className="text-sm text-[#5C6B62] mt-1 line-clamp-2">
                    {p.description || p.heroSubtitle}
                  </p>
                </div>
                <div className="flex items-center gap-2 pt-3 border-t border-[#F0ECE3]">
                  <button
                    type="button"
                    onClick={() => setEditing(p)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#F2EFE9] px-3 py-1.5 text-xs font-semibold text-[#0F2419] hover:bg-[#E5E0D6]"
                  >
                    <Pencil className="h-3.5 w-3.5" /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(p._id)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-100"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto">
          <form
            onSubmit={handleSave}
            className="w-full max-w-2xl rounded-2xl bg-white p-6 sm:p-8 shadow-2xl space-y-4 my-8"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#0F2419]">
                {editing._id ? `Edit Page: ${editing.title}` : "Create Website Page"}
              </h2>
              <button type="button" onClick={() => setEditing(null)}>
                <X className="h-5 w-5 text-[#5C6B62]" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-[#4C5B52] mb-1">
                  Page Slug *
                </label>
                <input
                  required
                  value={editing.slug}
                  onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                  placeholder="about"
                  className="w-full rounded-xl border border-[#DDD7CC] px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-[#4C5B52] mb-1">
                  Page Title *
                </label>
                <input
                  required
                  value={editing.title}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                  className="w-full rounded-xl border border-[#DDD7CC] px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-[#4C5B52] mb-1">
                  Hero Title
                </label>
                <input
                  value={editing.heroTitle}
                  onChange={(e) => setEditing({ ...editing, heroTitle: e.target.value })}
                  className="w-full rounded-xl border border-[#DDD7CC] px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-[#4C5B52] mb-1">
                  Status
                </label>
                <select
                  value={editing.status}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      status: e.target.value as "published" | "draft",
                    })
                  }
                  className="w-full rounded-xl border border-[#DDD7CC] px-3.5 py-2 text-sm"
                >
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </select>
              </div>
            </div>

            <ImageDropzone
              label="Hero Image"
              value={editing.heroImage}
              onChange={(url) => setEditing({ ...editing, heroImage: url })}
              category="Tea Estates"
            />

            <div>
              <label className="block text-xs font-semibold uppercase text-[#4C5B52] mb-1">
                Description / Summary
              </label>
              <textarea
                rows={2}
                value={editing.description}
                onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                className="w-full rounded-xl border border-[#DDD7CC] px-3.5 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-[#4C5B52] mb-1">
                Body Content
              </label>
              <textarea
                rows={4}
                value={editing.bodyContent}
                onChange={(e) => setEditing({ ...editing, bodyContent: e.target.value })}
                className="w-full rounded-xl border border-[#DDD7CC] px-3.5 py-2 text-sm"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-full px-5 py-2 text-sm font-medium text-[#4C5B52] hover:bg-[#F2EFE9]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-full bg-[#0F2419] px-6 py-2 text-sm font-semibold text-white hover:bg-[#183526]"
              >
                Save Page
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
