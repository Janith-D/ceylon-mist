import { useEffect, useState } from "react";
import { CheckCircle, XCircle, MessageSquareReply, Trash2, Star, X } from "lucide-react";
import { apiRequest } from "../lib/api";

interface ReviewItem {
  _id: string;
  name: string;
  origin: string;
  tour: string;
  rating: number;
  comment: string;
  status: "pending" | "approved" | "rejected";
  adminReply: string;
  createdAt: string;
}

const STATUS_STYLE: Record<ReviewItem["status"], string> = {
  pending: "bg-amber-50 text-amber-700 border-amber-200",
  approved: "bg-emerald-50 text-emerald-700 border-emerald-200",
  rejected: "bg-red-50 text-red-700 border-red-200",
};

export default function ReviewsManager() {
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [filter, setFilter] = useState<"all" | ReviewItem["status"]>("all");
  const [replyingTo, setReplyingTo] = useState<ReviewItem | null>(null);
  const [replyText, setReplyText] = useState("");

  const load = () => {
    apiRequest<ReviewItem[]>("/reviews/admin").then(setReviews).catch(console.error);
  };

  useEffect(() => {
    load();
  }, []);

  const updateStatus = async (id: string, status: "approved" | "rejected") => {
    await apiRequest(`/reviews/${id}`, {
      method: "PUT",
      body: JSON.stringify({ status }),
    });
    load();
  };

  const submitReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyingTo) return;
    await apiRequest(`/reviews/${replyingTo._id}`, {
      method: "PUT",
      body: JSON.stringify({ adminReply: replyText }),
    });
    setReplyingTo(null);
    setReplyText("");
    load();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this review permanently?")) return;
    await apiRequest(`/reviews/${id}`, { method: "DELETE" });
    load();
  };

  const filtered =
    filter === "all" ? reviews : reviews.filter((r) => r.status === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0F2419]">Customer Reviews</h1>
          <p className="text-sm text-[#5C6B62]">
            Approve, reject, or reply to traveler reviews before they appear on the website.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(["all", "pending", "approved", "rejected"] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilter(st)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold capitalize transition-colors ${
                filter === st
                  ? "bg-[#0F2419] text-[#C2EA56]"
                  : "bg-white text-[#4C5B52] border border-[#E5E0D6]"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-white p-10 text-center border border-[#E5E0D6]">
          <p className="font-semibold text-[#0F2419]">No reviews in this category</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((r) => (
            <div
              key={r._id}
              className="rounded-2xl bg-white p-6 border border-[#E5E0D6] space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2.5">
                    <h3 className="font-bold text-[#0F2419]">{r.name}</h3>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
                        STATUS_STYLE[r.status]
                      }`}
                    >
                      {r.status}
                    </span>
                  </div>
                  <p className="text-xs text-[#5C6B62]">
                    {r.origin} • {r.tour}
                  </p>
                </div>

                <div className="flex items-center gap-1 text-[#0F2419]">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-[#C2EA56] text-[#0F2419]"
                    />
                  ))}
                </div>
              </div>

              <p className="text-sm text-[#3B4A41] italic">&ldquo;{r.comment}&rdquo;</p>

              {r.adminReply && (
                <div className="rounded-xl bg-[#0F2419]/5 border-l-4 border-[#C2EA56] p-3 text-xs text-[#0F2419]">
                  <strong>Admin Reply:</strong> {r.adminReply}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#F0ECE3]">
                {r.status !== "approved" && (
                  <button
                    type="button"
                    onClick={() => updateStatus(r._id, "approved")}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100"
                  >
                    <CheckCircle className="h-3.5 w-3.5" /> Approve
                  </button>
                )}
                {r.status !== "rejected" && (
                  <button
                    type="button"
                    onClick={() => updateStatus(r._id, "rejected")}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700 hover:bg-amber-100"
                  >
                    <XCircle className="h-3.5 w-3.5" /> Reject
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setReplyingTo(r);
                    setReplyText(r.adminReply || "");
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#F2EFE9] px-3 py-1.5 text-xs font-semibold text-[#0F2419] hover:bg-[#E5E0D6]"
                >
                  <MessageSquareReply className="h-3.5 w-3.5" />{" "}
                  {r.adminReply ? "Edit Reply" : "Reply"}
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(r._id)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-100 ml-auto"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {replyingTo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <form
            onSubmit={submitReply}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#0F2419]">
                Reply to {replyingTo.name}
              </h2>
              <button type="button" onClick={() => setReplyingTo(null)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <textarea
              rows={4}
              required
              minLength={3}
              placeholder="Write your official Prem City Tour response..."
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              className="w-full rounded-xl border border-[#DDD7CC] px-3.5 py-2.5 text-sm"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setReplyingTo(null)}
                className="px-4 py-2 text-sm text-[#5C6B62]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-full bg-[#0F2419] px-5 py-2 text-sm font-semibold text-[#C2EA56]"
              >
                Save Reply
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
