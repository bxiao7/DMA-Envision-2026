import { NextResponse } from "next/server";
import { recordView } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const { id } = await req.json();
    if (typeof id === "string" && id.length < 40) recordView(id);
  } catch {
    /* never fail the page over analytics */
  }
  return NextResponse.json({ ok: true });
}
