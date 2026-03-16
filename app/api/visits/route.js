import { NextResponse } from "next/server";

export async function GET(req) {
  const auth = req.cookies.get("admin_auth")?.value;
  if (auth !== "1") {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  try {
    const { redis } = await import("@/lib/redis");
    const raw = await redis.lrange("visits", 0, 999);
    const visits = raw.map((item) => {
      if (typeof item === "string") return JSON.parse(item);
      return item;
    });
    return NextResponse.json({ visits });
  } catch (e) {
    console.warn("Redis not configured:", e.message);
    return NextResponse.json({ visits: [] });
  }
}