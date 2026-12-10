import { listEnquiries } from "@/lib/store";

export const dynamic = "force-dynamic";

// Prevent spreadsheet formula injection from customer-supplied text.
const cell = (v: string) => {
  const safe = /^[=+\-@\t\r]/.test(v) ? `'${v}` : v;
  return `"${safe.replace(/"/g, '""')}"`;
};

export async function GET() {
  const rows = await listEnquiries();
  const head = ["Received", "Status", "Name", "Company", "Phone", "Email", "Mineral", "Quantity", "Message", "Notes"];
  const lines = rows.map((e) =>
    [e.createdAt, e.status, e.fullName, e.company, e.phone, e.email, e.mineral, e.quantity, e.message,
      e.notes.map((n) => `${n.at.slice(0, 10)}: ${n.text}`).join(" | ")].map(cell).join(","),
  );
  const csv = "\uFEFF" + [head.map(cell).join(","), ...lines].join("\r\n");
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="bhadraj-enquiries-${new Date().toISOString().slice(0, 10)}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
