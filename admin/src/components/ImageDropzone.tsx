import { useState } from "react";
import { UploadCloud, Loader2 } from "lucide-react";
import { apiRequest, API_URL } from "../lib/api";

interface ImageDropzoneProps {
  label?: string;
  value: string;
  onChange: (url: string) => void;
  category?: string;
}

export default function ImageDropzone({
  label = "Image",
  value,
  onChange,
  category = "Other",
}: ImageDropzoneProps) {
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const uploadFile = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      setError("Please drop a valid image file (PNG, JPG, WEBP).");
      return;
    }
    setError(null);
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("title", file.name);
      formData.append("category", category);
      const res = await apiRequest<{ url: string }>("/media/upload", {
        method: "POST",
        body: formData,
      });
      onChange(res.url);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) uploadFile(file);
  };

  const resolvePreview = (url: string) => {
    if (!url) return "";
    if (url.startsWith("/uploads/")) {
      return `${API_URL.replace("/api", "")}${url}`;
    }
    return url;
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold uppercase text-[#4C5B52]">
        {label}
      </label>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={`relative flex flex-col sm:flex-row items-center gap-4 rounded-xl border-2 border-dashed p-4 transition-colors ${
          dragging
            ? "border-[#0F2419] bg-[#0F2419]/5"
            : "border-[#D5CFC4] bg-[#FAF9F6] hover:border-[#C2EA56]"
        }`}
      >
        {value ? (
          <img
            src={resolvePreview(value)}
            alt="Preview"
            className="h-20 w-28 rounded-lg object-cover bg-[#0F2419]/10 shrink-0 border border-[#E5E0D6]"
          />
        ) : null}

        <div className="flex-1 text-center sm:text-left">
          <p className="text-xs font-semibold text-[#0F2419]">
            {uploading ? "Uploading to R2 Bucket..." : "Drag & drop an image here"}
          </p>
          <p className="text-[11px] text-[#5C6B62] mt-0.5">
            PNG, JPG, WEBP up to 10MB • Uploads to Cloudflare R2
          </p>
          <label className="mt-2 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#0F2419] px-3.5 py-1.5 text-[11px] font-semibold text-white hover:bg-[#183526]">
            {uploading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <UploadCloud className="h-3.5 w-3.5" />
            )}
            <span>{uploading ? "Uploading..." : "Browse File"}</span>
            <input
              type="file"
              accept="image/*"
              disabled={uploading}
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) uploadFile(f);
                e.target.value = "";
              }}
              className="hidden"
            />
          </label>
        </div>
      </div>

      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Or paste image URL (https://... or /images/...)"
        className="w-full rounded-xl border border-[#DDD7CC] px-3.5 py-2 text-xs font-mono text-[#1A241E]"
      />

      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}
