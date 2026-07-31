import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { getUserFromRequest } from "@/lib/auth";

export async function GET(req) {
  const payload = getUserFromRequest(req);
  if (!payload) {
    return NextResponse.json({ message: "Login nahi hai" }, { status: 401 });
  }

  await connectDB();
  const user = await User.findById(payload.id);
  if (!user) {
    return NextResponse.json({ message: "User nahi mila" }, { status: 404 });
  }

  return NextResponse.json({
    user: { id: user._id, name: user.name, email: user.email },
  });
}
