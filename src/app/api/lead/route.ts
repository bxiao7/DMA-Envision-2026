import { NextResponse } from "next/server";
import { getCompany } from "@/config/research";
import { getPlaybook, getResponse, saveLead } from "@/lib/store";

export const dynamic = "force-dynamic";

const s = (v: unknown, max = 300) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  try {
    const b = await req.json();
    const playbookId = s(b.playbookId, 40) || undefined;
    const slug = s(b.slug, 60) || undefined;
    const responseId = s(b.responseId, 40) || undefined;
    const type = b.type === "nomination" ? "nomination" : "sprint";
    const known = (playbookId && getPlaybook(playbookId)) || (slug && getCompany(slug)) || (responseId && getResponse(responseId));
    if (!known) return NextResponse.json({ error: "not_found" }, { status: 404 });

    if (type === "sprint") {
      const name = s(b.name), role = s(b.role), email = s(b.email), concept = s(b.concept);
      if (!name || !role || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return NextResponse.json({ error: "invalid" }, { status: 400 });
      }
      saveLead({ playbookId, slug, responseId, type, name, role, email, concept });
    } else {
      const brandName = s(b.brandName), website = s(b.website);
      if (!brandName || !website) return NextResponse.json({ error: "invalid" }, { status: 400 });
      saveLead({ playbookId, slug, type, brandName, website });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "generic" }, { status: 500 });
  }
}
