import { useEffect, useState, useMemo } from "react";
import {
  Calendar,
  Phone,
  Mail,
  MapPin,
  Users,
  Trash2,
  MessageCircle,
  RefreshCw,
  Save,
  CheckCircle2,
  FileText,
  Download,
} from "lucide-react";
import { apiRequest } from "../lib/api";
import { generateQuotePdf } from "../lib/generateQuotePdf";

interface BookingDest {
  slug: string;
  name: string;
  pricePerPerson: number;
  qty?: number;
  unitPrice?: number;
}

interface BookingItem {
  _id: string;
  destinations: BookingDest[];
  tourDate: string;
  timeSlot: string;
  adults: number;
  children: number;
  pickupLocation: string;
  fullName: string;
  phone: string;
  email: string;
  notes: string;
  extraFee?: number;
  gstRate?: number;
  subtotal?: number;
  gstAmount?: number;
  estimatedTotal: number;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  createdAt: string;
}

const STATUS_BADGE: Record<BookingItem["status"], string> = {
  pending: "bg-amber-100 text-amber-800 border-amber-200",
  confirmed: "bg-emerald-100 text-emerald-800 border-emerald-200",
  completed: "bg-blue-100 text-blue-800 border-blue-200",
  cancelled: "bg-red-100 text-red-800 border-red-200",
};

export default function BookingsManager() {
  const [bookings, setBookings] = useState<BookingItem[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | BookingItem["status"]>("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Editable pricing & status state for the selected booking
  const [lineItems, setLineItems] = useState<
    { slug: string; name: string; qty: number; unitPrice: number }[]
  >([]);
  const [extraFee, setExtraFee] = useState<number>(0);
  const [gstRate, setGstRate] = useState<number>(10);
  const [status, setStatus] = useState<BookingItem["status"]>("pending");
  const [saving, setSaving] = useState(false);
  const [savedToast, setSavedToast] = useState(false);

  const load = () => {
    setLoading(true);
    setError(null);
    apiRequest<BookingItem[]>("/bookings")
      .then((data) => {
        const list = Array.isArray(data) ? data : [];
        setBookings(list);
        if (list.length > 0 && (!selectedId || !list.some((b) => b._id === selectedId))) {
          setSelectedId(list[0]._id);
        }
      })
      .catch((err: unknown) => {
        setError(
          err instanceof Error
            ? err.message
            : "Failed to load bookings. Make sure the backend server is running."
        );
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = useMemo(
    () => (filter === "all" ? bookings : bookings.filter((b) => b.status === filter)),
    [bookings, filter]
  );

  const selectedBooking = useMemo(
    () => bookings.find((b) => b._id === selectedId) || null,
    [bookings, selectedId]
  );

  // Sync editor state whenever selectedBooking changes
  useEffect(() => {
    if (!selectedBooking) return;
    const defaultGuestQty =
      (selectedBooking.adults || 1) + (selectedBooking.children || 0) * 0.5;
    const dests = Array.isArray(selectedBooking.destinations)
      ? selectedBooking.destinations
      : [];

    setLineItems(
      dests.map((d) => ({
        slug: d.slug,
        name: d.name,
        qty: typeof d.qty === "number" ? d.qty : defaultGuestQty,
        unitPrice:
          typeof d.unitPrice === "number" ? d.unitPrice : d.pricePerPerson || 0,
      }))
    );
    setExtraFee(selectedBooking.extraFee ?? 0);
    setGstRate(selectedBooking.gstRate ?? 10);
    setStatus(selectedBooking.status || "pending");
    setSavedToast(false);
  }, [selectedBooking]);

  // Automatic real-time calculation: Subtotal, GST, Grand Total
  const subtotal = useMemo(() => {
    const itemsTotal = lineItems.reduce(
      (sum, item) => sum + (Number(item.qty) || 0) * (Number(item.unitPrice) || 0),
      0
    );
    return itemsTotal + (Number(extraFee) || 0);
  }, [lineItems, extraFee]);

  const gstAmount = useMemo(() => {
    return subtotal * ((Number(gstRate) || 0) / 100);
  }, [subtotal, gstRate]);

  const grandTotal = useMemo(() => {
    return subtotal + gstAmount;
  }, [subtotal, gstAmount]);

  const updateLineItem = (
    index: number,
    field: "qty" | "unitPrice",
    value: number
  ) => {
    setLineItems((prev) =>
      prev.map((item, idx) =>
        idx === index ? { ...item, [field]: Math.max(0, value) } : item
      )
    );
  };

  const handleSaveBooking = async () => {
    if (!selectedBooking) return;
    setSaving(true);
    setSavedToast(false);
    try {
      const updatedDestinations = lineItems.map((item) => ({
        slug: item.slug,
        name: item.name,
        pricePerPerson: item.unitPrice,
        qty: item.qty,
        unitPrice: item.unitPrice,
      }));

      await apiRequest(`/bookings/${selectedBooking._id}`, {
        method: "PUT",
        body: JSON.stringify({
          destinations: updatedDestinations,
          extraFee: Number(extraFee) || 0,
          gstRate: Number(gstRate) || 0,
          subtotal: Number(subtotal.toFixed(2)),
          gstAmount: Number(gstAmount.toFixed(2)),
          estimatedTotal: Number(grandTotal.toFixed(2)),
          status,
        }),
      });
      setSavedToast(true);
      setTimeout(() => setSavedToast(false), 3000);
      load();
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Failed to save booking");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this booking record?")) return;
    await apiRequest(`/bookings/${id}`, { method: "DELETE" });
    if (selectedId === id) setSelectedId(null);
    load();
  };

  const handleDownloadPdf = async () => {
    if (!selectedBooking) return;
    const refCode = `BK-${selectedBooking._id.slice(-6).toUpperCase()}`;
    await generateQuotePdf({
      refCode,
      fullName: selectedBooking.fullName,
      phone: selectedBooking.phone,
      email: selectedBooking.email || "",
      tourDate: selectedBooking.tourDate,
      timeSlot: selectedBooking.timeSlot,
      pickupLocation: selectedBooking.pickupLocation,
      adults: selectedBooking.adults,
      children: selectedBooking.children || 0,
      notes: selectedBooking.notes || "",
      status,
      lineItems,
      extraFee: Number(extraFee) || 0,
      gstRate: Number(gstRate) || 0,
      subtotal,
      gstAmount,
      grandTotal,
    });
  };

  const sendWhatsAppQuote = () => {
    if (!selectedBooking) return;
    const cleanPhone = (selectedBooking.phone || "").replace(/\D/g, "");
    if (!cleanPhone) {
      alert("Customer phone number is missing.");
      return;
    }

    const linesText = lineItems
      .map(
        (item, i) =>
          `${i + 1}. ${item.name} — Qty: ${item.qty} x $${item.unitPrice.toFixed(2)} = $${(
            item.qty * item.unitPrice
          ).toFixed(2)}`
      )
      .join("\n");

    const message = [
      `Hello ${selectedBooking.fullName},`,
      `Thank you for booking with Prem City Tours (Nuwaraeliya)! Here are your tour quote & booking details:`,
      "",
      `Tour Date: ${selectedBooking.tourDate} (${selectedBooking.timeSlot})`,
      `Pickup: ${selectedBooking.pickupLocation}`,
      `Guests: ${selectedBooking.adults} Adult(s)${
        selectedBooking.children > 0 ? `, ${selectedBooking.children} Child(ren)` : ""
      }`,
      "",
      `Tour Breakdown:`,
      linesText,
      extraFee > 0 ? `Transport / Extra Fee: $${Number(extraFee).toFixed(2)}` : null,
      "",
      `Subtotal (ex GST): $${subtotal.toFixed(2)}`,
      `GST (${gstRate}%): $${gstAmount.toFixed(2)}`,
      `Total Amount: $${grandTotal.toFixed(2)} USD`,
      "",
      `Status: ${status.toUpperCase()}`,
      `Please reply to confirm your pickup. We look forward to hosting you!`,
    ]
      .filter((line) => line !== null)
      .join("\n");

    window.open(
      `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0F2419]">
            Tour Bookings &amp; Pricing Engine
          </h1>
          <p className="text-sm text-[#5C6B62]">
            Review customer details, set unit prices &amp; GST, auto-calculate totals, and send quotes via WhatsApp.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={load}
            className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#E5E0D6] px-3.5 py-1.5 text-xs font-semibold text-[#0F2419] hover:bg-[#F2EFE9]"
          >
            <RefreshCw className="h-3.5 w-3.5" /> Refresh
          </button>
          {(["all", "pending", "confirmed", "completed", "cancelled"] as const).map(
            (st) => (
              <button
                key={st}
                type="button"
                onClick={() => setFilter(st)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize transition-colors ${
                  filter === st
                    ? "bg-[#0F2419] text-[#C2EA56]"
                    : "bg-white text-[#4C5B52] border border-[#E5E0D6]"
                }`}
              >
                {st}
              </button>
            )
          )}
        </div>
      </div>

      {error && (
        <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <p className="text-sm text-[#5C6B62]">Loading bookings...</p>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl bg-white p-12 text-center border border-[#E5E0D6]">
          <p className="font-semibold text-[#0F2419]">No bookings found</p>
          <p className="text-xs text-[#5C6B62] mt-1">
            Customer bookings submitted from the website will appear here automatically.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT PANE: Booking List */}
          <div className="lg:col-span-5 space-y-3 max-h-[75vh] overflow-y-auto pr-1">
            {filtered.map((b, idx) => {
              const isSelected = b._id === selectedId;
              const destCount = Array.isArray(b.destinations)
                ? b.destinations.length
                : 0;
              const refCode = `BK-${String(filtered.length - idx).padStart(4, "0")}`;

              return (
                <button
                  key={b._id}
                  type="button"
                  onClick={() => setSelectedId(b._id)}
                  className={`w-full text-left rounded-2xl p-5 border transition-all ${
                    isSelected
                      ? "bg-[#0F2419] text-white border-[#0F2419] shadow-lg"
                      : "bg-white text-[#1A241E] border-[#E5E0D6] hover:border-[#0F2419]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[11px] font-mono font-semibold ${
                        isSelected ? "text-[#C2EA56]" : "text-[#5C6B62]"
                      }`}
                    >
                      {refCode}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                        STATUS_BADGE[b.status]
                      }`}
                    >
                      {b.status}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold mt-1 truncate">
                    {b.fullName}
                  </h3>

                  <div className="mt-2 flex items-center justify-between text-xs">
                    <span className={isSelected ? "text-white/75" : "text-[#5C6B62]"}>
                      {destCount} destination{destCount === 1 ? "" : "s"} • {b.tourDate}
                    </span>
                    <span
                      className={`font-bold text-sm ${
                        isSelected ? "text-[#C2EA56]" : "text-[#0F2419]"
                      }`}
                    >
                      ${Number(b.estimatedTotal || 0).toFixed(2)}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* RIGHT PANE: Detailed Customer Info + Pricing Engine */}
          {selectedBooking && (
            <div className="lg:col-span-7 rounded-3xl bg-white p-6 sm:p-8 border border-[#E5E0D6] shadow-sm space-y-6">
              {/* Customer Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#EFECE6] pb-5">
                <div>
                  <span className="text-xs font-mono text-[#5C6B62]">
                    ID: {selectedBooking._id.slice(-8).toUpperCase()}
                  </span>
                  <h2 className="text-2xl font-bold text-[#0F2419] mt-0.5">
                    {selectedBooking.fullName}
                  </h2>

                  <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs text-[#4C5B52]">
                    <span className="inline-flex items-center gap-1.5">
                      <Phone className="h-3.5 w-3.5 text-[#0F2419]" />
                      {selectedBooking.phone}
                    </span>
                    {selectedBooking.email && (
                      <span className="inline-flex items-center gap-1.5">
                        <Mail className="h-3.5 w-3.5 text-[#0F2419]" />
                        {selectedBooking.email}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#0F2419]" />
                      {selectedBooking.tourDate} • {selectedBooking.timeSlot}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-[#0F2419]" />
                      {selectedBooking.adults} Adult(s)
                      {selectedBooking.children > 0
                        ? `, ${selectedBooking.children} Child(ren)`
                        : ""}
                    </span>
                    <span className="inline-flex items-center gap-1.5 sm:col-span-2">
                      <MapPin className="h-3.5 w-3.5 text-[#0F2419]" />
                      Pickup: {selectedBooking.pickupLocation}
                    </span>
                  </div>
                </div>

                {/* Quick Action Buttons */}
                <div className="flex flex-wrap gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#0F2419] px-4 py-2 text-xs font-bold text-[#C2EA56] hover:bg-[#183526] shadow-sm transition-colors"
                  >
                    <Download className="h-4 w-4" />
                    PDF
                  </button>
                  <button
                    type="button"
                    onClick={sendWhatsAppQuote}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-4 py-2 text-xs font-bold text-white hover:bg-[#1EB956] shadow-sm transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Send Price on WhatsApp
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(selectedBooking._id)}
                    title="Delete Booking"
                    className="inline-flex items-center gap-1 rounded-full bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-100"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Customer Notes */}
              {selectedBooking.notes && (
                <div className="rounded-2xl bg-[#FAF9F6] p-4 border border-[#E5E0D6] flex items-start gap-2.5 text-xs text-[#3B4A41]">
                  <FileText className="h-4 w-4 text-[#0F2419] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#0F2419]">
                      Customer Notes:{" "}
                    </span>
                    {selectedBooking.notes}
                  </div>
                </div>
              )}

              {/* Line Items Pricing Table */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#5C6B62]">
                  Destination Line Items &amp; Unit Pricing
                </h3>

                {lineItems.map((item, idx) => (
                  <div
                    key={item.slug || idx}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center rounded-2xl bg-[#FAF9F6] p-4 border border-[#E5E0D6]"
                  >
                    <div className="sm:col-span-5">
                      <p className="font-semibold text-sm text-[#0F2419]">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-[#5C6B62]">
                        Line Total: ${(item.qty * item.unitPrice).toFixed(2)}
                      </p>
                    </div>

                    <div className="sm:col-span-3">
                      <label className="block text-[10px] font-semibold uppercase text-[#5C6B62] mb-1">
                        Qty (Guests)
                      </label>
                      <input
                        type="number"
                        min={0}
                        step="0.5"
                        value={item.qty}
                        onChange={(e) =>
                          updateLineItem(idx, "qty", Number(e.target.value))
                        }
                        className="w-full rounded-xl border border-[#DDD7CC] bg-white px-3 py-2 text-sm font-medium"
                      />
                    </div>

                    <div className="sm:col-span-4">
                      <label className="block text-[10px] font-semibold uppercase text-[#5C6B62] mb-1">
                        Unit Price ($)
                      </label>
                      <input
                        type="number"
                        min={0}
                        step="0.01"
                        value={item.unitPrice}
                        onChange={(e) =>
                          updateLineItem(idx, "unitPrice", Number(e.target.value))
                        }
                        className="w-full rounded-xl border border-[#DDD7CC] bg-white px-3 py-2 text-sm font-medium"
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Extra Fee, GST %, Status */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div>
                  <label className="block text-[10px] font-semibold uppercase text-[#5C6B62] mb-1">
                    Extra / Transport Fee ($)
                  </label>
                  <input
                    type="number"
                    min={0}
                    step="0.01"
                    value={extraFee}
                    onChange={(e) => setExtraFee(Math.max(0, Number(e.target.value)))}
                    className="w-full rounded-xl border border-[#DDD7CC] bg-[#FAF9F6] px-3.5 py-2.5 text-sm font-medium"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-semibold uppercase text-[#5C6B62] mb-1">
                    GST (%)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    step="0.5"
                    value={gstRate}
                    onChange={(e) => setGstRate(Math.max(0, Number(e.target.value)))}
                    className="w-full rounded-xl border border-[#DDD7CC] bg-[#FAF9F6] px-3.5 py-2.5 text-sm font-medium"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-semibold uppercase text-[#5C6B62] mb-1">
                    Booking Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) =>
                      setStatus(e.target.value as BookingItem["status"])
                    }
                    className="w-full rounded-xl border border-[#DDD7CC] bg-[#FAF9F6] px-3.5 py-2.5 text-sm font-semibold capitalize"
                  >
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
              </div>

              {/* Automatic Subtotal, GST, Grand Total + Save */}
              <div className="border-t border-[#EFECE6] pt-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-1 text-sm text-[#4C5B52]">
                  <p>
                    Subtotal (ex GST):{" "}
                    <span className="font-semibold text-[#0F2419]">
                      ${subtotal.toFixed(2)}
                    </span>
                  </p>
                  <p>
                    GST ({gstRate}%):{" "}
                    <span className="font-semibold text-[#0F2419]">
                      ${gstAmount.toFixed(2)}
                    </span>
                  </p>
                  <p className="text-2xl font-bold text-[#0F2419] pt-1">
                    Total: ${grandTotal.toFixed(2)}{" "}
                    <span className="text-xs font-semibold text-[#5C6B62]">USD</span>
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  {savedToast && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                      <CheckCircle2 className="h-4 w-4" /> Saved!
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={handleSaveBooking}
                    disabled={saving}
                    className="inline-flex items-center gap-2 rounded-full bg-[#0F2419] px-6 py-3 text-sm font-semibold text-[#C2EA56] hover:bg-[#183526] disabled:opacity-60 transition-colors"
                  >
                    <Save className="h-4 w-4" />
                    {saving ? "Saving..." : "Save Quote"}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
