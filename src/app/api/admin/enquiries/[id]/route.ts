import { NextResponse } from "next/server";
import { z } from "zod";
import { updateEnquiry } from "@/lib/store";
import { STATUSES } from "@/lib/types";

export const dynamic = "force-dynamic";

const patchSchema = z.object({
  status: z.enum(STATUSES).optional(),
  note: z.string().trim().min(1).max(2000).optional(),
});

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const parsed = patchSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid update" }, { status: 422 });
  const item = await updateEnquiry(params.id, parsed.data);
  if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ enquiry: item });
}
