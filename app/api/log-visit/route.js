import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { redis } = await import("@/lib/redis");
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "unknown";
    const entry = {
      ip,
      time: new Date().toISOString(),
      ua: req.headers.get("user-agent") || "unknown",
    };
    await redis.lpush("visits", JSON.stringify(entry));
    await redis.ltrim("visits", 0, 999);
  } catch (e) {
    console.warn("Redis not configured:", e.message);
  }
  return NextResponse.json({ ok: true });
}