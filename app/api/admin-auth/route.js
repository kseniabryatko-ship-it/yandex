import { NextResponse } from "next/server";

export async function POST(req) {
  const { password } = await req.json();
  const correct = process.env.ADMIN_PASSWORD ?? "123123";

  if (password !== correct) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set("admin_auth", "1", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 60 * 60 * 8,
    path: "/",
  });
  return res;
}
