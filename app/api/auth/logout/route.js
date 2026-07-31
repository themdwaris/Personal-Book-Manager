import { NextResponse } from "next/server";
import { buildClearCookie } from "@/lib/auth";

export async function POST() {
  const res = NextResponse.json({ message: "Logout ho gaya" });
  res.headers.set("Set-Cookie", buildClearCookie());
  return res;
}
