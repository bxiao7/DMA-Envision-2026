import { NextResponse } from "next/server";
import { getCompany } from "@/config/research";
import { playbookExists, recordView } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const { id } = await req.json();
    if (typeof id === "string" && id.length < 80) {
      const valid = id.startsWith("for:") ? Boolean(getCompany(id.slice(4))) : playbookExists(id);
      if (valid) recordView(id);
    }
  } catch {
    /* never fail the page over analytics */
  }
  return NextResponse.json({ ok: true });
}
