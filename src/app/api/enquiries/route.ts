import { NextResponse } from "next/server";
import { enquirySchema } from "@/lib/schema";
import { createEnquiry } from "@/lib/store";

export const dynamic = "force-dynamic";

const hits = new Map<string, number[]>();

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  if (recent.length >= 5) return NextResponse.json({ error: "Too many enquiries. Please try again later or call us." }, { status: 429 });
  hits.set(ip, [...recent, now]);

  let body: unknown;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Please check the highlighted fields.", fields: parsed.error.flatten().fieldErrors }, { status: 422 });
  }
  const { website: _hp, ...data } = parsed.data;
  try {
    const item = await createEnquiry({ ...data, company: data.company ?? "", quantity: data.quantity ?? "" });
    return NextResponse.json({ ok: true, id: item.id }, { status: 201 });
  } catch (e) {
    console.error("Failed to save enquiry", e);
    return NextResponse.json({ error: "We could not save your enquiry. Please call or WhatsApp us instead." }, { status: 500 });
  }
}
