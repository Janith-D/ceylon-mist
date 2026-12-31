import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import { apiRequest } from "../lib/api";

interface FaqItem {
  _id?: string;
  question: string;
  answer: string;
  category: string;
  order: number;
  isPublished: boolean;
}

const EMPTY_FAQ: FaqItem = {
  question: "",
  answer: "",
  category: "General",
  order: 1,
  isPublished: true,
};

export default function FaqManager() {
  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [editing, setEditing] = useState<FaqItem | null>(null);

  const load = () => {
    apiRequest<FaqItem[]>("/faqs").then(setFaqs).catch(console.error);
  };

  useEffect(() => {
    load();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    if (editing._id) {
      await apiRequest(`/faqs/${editing._id}`, {
        method: "PUT",
        body: JSON.stringify(editing),
      });
    } else {
      await apiRequest("/faqs", {
        method: "POST",
        body: JSON.stringify(editing),
      });
    }
    setEditing(null);
    load();
  };

  const handleDelete = async (id?: string) => {
    if (!id || !confirm("Delete this FAQ?")) return;
    await apiRequest(`/faqs/${id}`, { method: "DELETE" });
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#0F2419]">FAQ Section</h1>
          <p className="text-sm text-[#5C6B62]">
            Manage frequently asked questions for Nuwara Eliya tours and WhatsApp bookings.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setEditing({ ...EMPTY_FAQ, order: faqs.length + 1 })}
          className="inline-flex items-center gap-2 rounded-full bg-[#0F2419] px-5 py-2.5 text-sm font-semibold text-white"
        >
          <Plus className="h-4 w-4" /> Add FAQ
        </button>
      </div>

      <div className="space-y-3">
        {faqs.map((f) => (
          <div
            key={f._id}
            className="rounded-2xl bg-white p-5 border border-[#E5E0D6] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#C2EA56]">
                {f.category} • Order #{f.order}
              </span>
              <h3 className="font-bold text-[#0F2419] mt-0.5">{f.question}</h3>
              <p className="text-sm text-[#5C6B62] mt-1">{f.answer}</p>
            </div>
            <div className="flex gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setEditing(f)}
                className="inline-flex items-center gap-1 rounded-lg bg-[#F2EFE9] px-3 py-1.5 text-xs font-semibold text-[#0F2419]"
              >
                <Pencil className="h-3.5 w-3.5" /> Edit
              </button>
              <button
                type="button"
                onClick={() => handleDelete(f._id)}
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
                {editing._id ? "Edit FAQ" : "New FAQ"}
              </h2>
              <button type="button" onClick={() => setEditing(null)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <input
              required
              placeholder="Question"
              value={editing.question}
              onChange={(e) => setEditing({ ...editing, question: e.target.value })}
              className="w-full rounded-xl border border-[#DDD7CC] px-3.5 py-2 text-sm"
            />
            <textarea
              rows={4}
              required
              placeholder="Answer"
              value={editing.answer}
              onChange={(e) => setEditing({ ...editing, answer: e.target.value })}
              className="w-full rounded-xl border border-[#DDD7CC] px-3.5 py-2 text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                placeholder="Category"
                value={editing.category}
                onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                className="rounded-xl border border-[#DDD7CC] px-3.5 py-2 text-sm"
              />
              <input
                type="number"
                placeholder="Order"
                value={editing.order}
                onChange={(e) => setEditing({ ...editing, order: Number(e.target.value) })}
                className="rounded-xl border border-[#DDD7CC] px-3.5 py-2 text-sm"
              />
            </div>
            <div className="flex justify-end gap-3">
              <button type="button" onClick={() => setEditing(null)} className="px-4 py-2 text-sm">
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-full bg-[#0F2419] px-6 py-2 text-sm font-semibold text-white"
              >
                Save FAQ
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
