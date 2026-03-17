import { NextResponse } from "next/server";
import { ConvexHttpClient } from "convex/browser";
import { api } from "@/convex/_generated/api";

const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL);

export async function POST(req) {
  try {
    const ip =
        req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
        req.headers.get("x-real-ip") ||
        "unknown";
    await convex.mutation(api.visits.logVisit, {
      ip,
      time: new Date().toISOString(),
      ua: req.headers.get("user-agent") || "unknown",
    });
  } catch (e) {
    console.warn("Convex error:", e.message);
  }
  return NextResponse.json({ ok: true });
}