import { NextResponse } from "next/server";
import { listEnquiries } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ enquiries: await listEnquiries() }, { headers: { "Cache-Control": "no-store" } });
}
