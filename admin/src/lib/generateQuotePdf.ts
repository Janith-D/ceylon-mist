import { jsPDF } from "jspdf";

export interface QuotePdfData {
  refCode: string;
  fullName: string;
  phone: string;
  email: string;
  tourDate: string;
  timeSlot: string;
  pickupLocation: string;
  adults: number;
  children: number;
  notes: string;
  status: string;
  lineItems: { name: string; qty: number; unitPrice: number }[];
  extraFee: number;
  gstRate: number;
  subtotal: number;
  gstAmount: number;
  grandTotal: number;
}

async function loadLogoDataUrl(): Promise<string | null> {
  try {
    const img = new Image();
    img.crossOrigin = "anonymous";
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error("Logo failed to load"));
      img.src = "/logo.png";
    });
    const canvas = document.createElement("canvas");
    canvas.width = img.naturalWidth || 200;
    canvas.height = img.naturalHeight || 200;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.drawImage(img, 0, 0);
    return canvas.toDataURL("image/png");
  } catch {
    return null;
  }
}

export async function generateQuotePdf(data: QuotePdfData): Promise<void> {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 44;
  let y = 44;

  // Deep Emerald Header Banner
  doc.setFillColor(15, 36, 25); // #0F2419
  doc.rect(0, 0, pageWidth, 108, "F");

  // Business Logo
  const logoDataUrl = await loadLogoDataUrl();
  if (logoDataUrl) {
    doc.addImage(logoDataUrl, "PNG", margin, 22, 62, 62);
  }

  const brandX = logoDataUrl ? margin + 78 : margin;
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.text("Prem City Tours", brandX, 48);

  doc.setTextColor(194, 234, 86); // #C2EA56
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text("NUWARAELIYA  |  TEA FACTORY & WATERFALL JOURNEYS", brandX, 66);

  doc.setTextColor(220, 225, 220);
  doc.setFontSize(9);
  doc.text("WhatsApp: +94 77 164 5134  |  bookings@premcitytour.lk", brandX, 83);

  // Quote Badge on Right
  doc.setTextColor(194, 234, 86);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text("TOUR QUOTATION", pageWidth - margin, 46, { align: "right" });
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(13);
  doc.text(data.refCode, pageWidth - margin, 66, { align: "right" });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text(`Status: ${data.status.toUpperCase()}`, pageWidth - margin, 83, {
    align: "right",
  });

  y = 136;

  // Customer Details Box
  doc.setFillColor(250, 249, 246);
  doc.setDrawColor(230, 225, 216);
  doc.roundedRect(margin, y, pageWidth - margin * 2, 104, 8, 8, "FD");

  doc.setTextColor(15, 36, 25);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text("CUSTOMER & TOUR DETAILS", margin + 16, y + 22);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(40, 50, 44);
  doc.text(`Guest Name: ${data.fullName}`, margin + 16, y + 42);
  doc.text(`Phone / WhatsApp: ${data.phone}`, margin + 16, y + 58);
  if (data.email) {
    doc.text(`Email: ${data.email}`, margin + 16, y + 74);
  }
  doc.text(
    `Guests: ${data.adults} Adult(s)${data.children > 0 ? `, ${data.children} Child(ren)` : ""}`,
    margin + 16,
    y + 90
  );

  const rightColX = pageWidth / 2 + 12;
  doc.text(`Tour Date: ${data.tourDate}`, rightColX, y + 42);
  doc.text(`Start Time: ${data.timeSlot}`, rightColX, y + 58);
  doc.text(`Pickup: ${data.pickupLocation}`, rightColX, y + 74, {
    maxWidth: pageWidth - margin - rightColX - 10,
  });

  y += 128;

  // Table Header
  doc.setFillColor(15, 36, 25);
  doc.rect(margin, y, pageWidth - margin * 2, 28, "F");
  doc.setTextColor(194, 234, 86);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.text("DESTINATION / ITEM", margin + 12, y + 18);
  doc.text("QTY", pageWidth - margin - 175, y + 18, { align: "right" });
  doc.text("UNIT PRICE", pageWidth - margin - 95, y + 18, { align: "right" });
  doc.text("LINE TOTAL", pageWidth - margin - 12, y + 18, { align: "right" });

  y += 28;

  // Line Items
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  data.lineItems.forEach((item, index) => {
    if (index % 2 === 0) {
      doc.setFillColor(255, 255, 255);
    } else {
      doc.setFillColor(246, 244, 239);
    }
    doc.rect(margin, y, pageWidth - margin * 2, 28, "F");
    doc.setTextColor(26, 36, 30);
    doc.text(item.name, margin + 12, y + 18);
    doc.text(String(item.qty), pageWidth - margin - 175, y + 18, {
      align: "right",
    });
    doc.text(`$${item.unitPrice.toFixed(2)}`, pageWidth - margin - 95, y + 18, {
      align: "right",
    });
    doc.setFont("helvetica", "bold");
    doc.text(
      `$${(item.qty * item.unitPrice).toFixed(2)}`,
      pageWidth - margin - 12,
      y + 18,
      { align: "right" }
    );
    doc.setFont("helvetica", "normal");
    y += 28;
  });

  if (data.extraFee > 0) {
    doc.setFillColor(250, 249, 246);
    doc.rect(margin, y, pageWidth - margin * 2, 28, "F");
    doc.setTextColor(26, 36, 30);
    doc.text("Extra / Transport Fee", margin + 12, y + 18);
    doc.text("1", pageWidth - margin - 175, y + 18, { align: "right" });
    doc.text(`$${data.extraFee.toFixed(2)}`, pageWidth - margin - 95, y + 18, {
      align: "right",
    });
    doc.setFont("helvetica", "bold");
    doc.text(`$${data.extraFee.toFixed(2)}`, pageWidth - margin - 12, y + 18, {
      align: "right",
    });
    doc.setFont("helvetica", "normal");
    y += 28;
  }

  y += 20;

  // Totals Summary Box on Right
  const summaryW = 220;
  const summaryX = pageWidth - margin - summaryW;
  doc.setFillColor(246, 244, 239);
  doc.setDrawColor(220, 214, 204);
  doc.roundedRect(summaryX, y, summaryW, 88, 8, 8, "FD");

  doc.setFontSize(10);
  doc.setTextColor(76, 91, 82);
  doc.text("Subtotal (ex GST):", summaryX + 14, y + 24);
  doc.text(`$${data.subtotal.toFixed(2)}`, summaryX + summaryW - 14, y + 24, {
    align: "right",
  });

  doc.text(`GST (${data.gstRate}%):`, summaryX + 14, y + 44);
  doc.text(`$${data.gstAmount.toFixed(2)}`, summaryX + summaryW - 14, y + 44, {
    align: "right",
  });

  doc.setDrawColor(200, 194, 184);
  doc.line(summaryX + 14, y + 54, summaryX + summaryW - 14, y + 54);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.setTextColor(15, 36, 25);
  doc.text("Total (USD):", summaryX + 14, y + 74);
  doc.text(`$${data.grandTotal.toFixed(2)}`, summaryX + summaryW - 14, y + 74, {
    align: "right",
  });

  // Notes if present
  if (data.notes) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(15, 36, 25);
    doc.text("Notes:", margin, y + 18);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(76, 91, 82);
    doc.text(data.notes, margin, y + 34, { maxWidth: summaryX - margin - 20 });
  }

  // Footer
  const pageHeight = doc.internal.pageSize.getHeight();
  doc.setFontSize(8.5);
  doc.setTextColor(120, 128, 122);
  doc.text(
    "Thank you for choosing Prem City Tours — Nuwaraeliya, Sri Lanka.",
    pageWidth / 2,
    pageHeight - 30,
    { align: "center" }
  );

  doc.save(`PremCityTours-${data.refCode}.pdf`);
}
