import { NextResponse } from "next/server";
import { ConvexHttpClient } from "convex/browser";
import { api } from "@/convex/_generated/api";

const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL);

export async function GET(req) {
  const auth = req.cookies.get("admin_auth")?.value;
  if (auth !== "1") {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  try {
    const visits = await convex.query(api.visits.getVisits, {});
    return NextResponse.json({ visits });
  } catch (e) {
    console.warn("Convex error:", e.message);
    return NextResponse.json({ visits: [] });
  }
}