import { useEffect, useState } from "react";
import { Upload, Plus, Trash2, Copy, Check } from "lucide-react";
import { apiRequest, API_URL } from "../lib/api";

interface MediaItem {
  _id: string;
  title: string;
  altText: string;
  url: string;
  category: string;
}

export default function MediaManager() {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [category, setCategory] = useState("Tea Estates");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);

  const load = () => {
    apiRequest<MediaItem[]>("/media").then(setItems).catch(console.error);
  };

  useEffect(() => {
    load();
  }, []);

  const handleAddUrl = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !url) return;
    await apiRequest("/media", {
      method: "POST",
      body: JSON.stringify({ title, altText: title, url, category }),
    });
    setTitle("");
    setUrl("");
    load();
  };

  const uploadFile = async (file: File) => {
    if (!file.type.startsWith("image/")) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("title", file.name);
      formData.append("category", category);
      await apiRequest("/media/upload", { method: "POST", body: formData });
      load();
    } finally {
      setUploading(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await uploadFile(file);
    e.target.value = "";
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Remove this media item?")) return;
    await apiRequest(`/media/${id}`, { method: "DELETE" });
    load();
  };

  const copyUrl = async (item: MediaItem) => {
    await navigator.clipboard.writeText(item.url);
    setCopiedId(item._id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const resolvePreview = (mediaUrl: string) => {
    if (mediaUrl.startsWith("/uploads/")) {
      return `${API_URL.replace("/api", "")}${mediaUrl}`;
    }
    return mediaUrl;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0F2419]">Media Library</h1>
        <p className="text-sm text-[#5C6B62]">
          Upload new images to the server or register image URLs for pages, slides, and destinations.
        </p>
      </div>

      {/* Upload & URL Bar */}
      <div className="rounded-2xl bg-white p-6 border border-[#E5E0D6] grid grid-cols-1 lg:grid-cols-2 gap-6">
        <form onSubmit={handleAddUrl} className="space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#0F2419]">
            Register Image URL
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              required
              placeholder="Image Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="rounded-xl border border-[#DDD7CC] px-3.5 py-2 text-sm"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-xl border border-[#DDD7CC] px-3.5 py-2 text-sm"
            >
              <option value="Tea Estates">Tea Estates</option>
              <option value="Waterfalls">Waterfalls</option>
              <option value="Factory Heritage">Factory Heritage</option>
              <option value="Tasting & Mist">Tasting &amp; Mist</option>
              <option value="Tea Grades">Tea Grades</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div className="flex gap-2">
            <input
              required
              placeholder="/images/hero-nuwara-eliya.jpg or https://..."
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="flex-1 rounded-xl border border-[#DDD7CC] px-3.5 py-2 text-sm"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F2419] px-4 py-2 text-sm font-semibold text-white"
            >
              <Plus className="h-4 w-4" /> Add
            </button>
          </div>
        </form>

        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            const f = e.dataTransfer.files?.[0];
            if (f) uploadFile(f);
          }}
          className="flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#EFECE6] pt-4 lg:pt-0 lg:pl-6"
        >
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#0F2419]">
              Drag &amp; Drop Upload to R2 Bucket
            </h2>
            <p className="text-xs text-[#5C6B62] mt-1">
              Drop an image below or click to upload directly to Cloudflare R2 (max 10MB).
            </p>
          </div>
          <label
            className={`mt-4 flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed px-4 py-5 text-sm font-semibold text-[#0F2419] transition-colors ${
              dragging
                ? "border-[#0F2419] bg-[#0F2419]/5"
                : "border-[#C2EA56] bg-[#FAF9F6] hover:bg-[#F2EFE9]"
            }`}
          >
            <Upload className="h-4 w-4 text-[#C2EA56]" />
            <span>
              {uploading ? "Uploading to R2..." : "Drag & Drop or Choose Image"}
            </span>
            <input
              type="file"
              accept="image/*"
              disabled={uploading}
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((item) => (
          <div
            key={item._id}
            className="overflow-hidden rounded-2xl bg-white border border-[#E5E0D6] flex flex-col"
          >
            <div className="h-44 bg-[#0F2419] relative">
              <img
                src={resolvePreview(item.url)}
                alt={item.altText || item.title}
                className="h-full w-full object-cover"
              />
              <span className="absolute top-3 left-3 rounded-full bg-[#0F2419]/80 px-2.5 py-0.5 text-[11px] font-semibold text-[#C2EA56]">
                {item.category}
              </span>
            </div>
            <div className="p-4 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="font-semibold text-sm text-[#0F2419] truncate">
                  {item.title}
                </p>
                <p className="text-xs text-[#5C6B62] truncate">{item.url}</p>
              </div>
              <div className="flex gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => copyUrl(item)}
                  title="Copy URL"
                  className="rounded-lg bg-[#F2EFE9] p-2 text-[#0F2419] hover:bg-[#E5E0D6]"
                >
                  {copiedId === item._id ? (
                    <Check className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item._id)}
                  title="Delete"
                  className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
