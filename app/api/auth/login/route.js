import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { signToken, buildAuthCookie } from "@/lib/auth";

export async function POST(req) {
  try {
    const { email, password } = await req.json();

    if (!email?.trim() || !password) {
      return NextResponse.json(
        { message: "Email aur password dono do" },
        { status: 400 }
      );
    }

    await connectDB();

    const user = await User.findOne({ email: email.toLowerCase().trim() }).select(
      "+password"
    );

    if (!user) {
      return NextResponse.json(
        { message: "Email ya password galat hai" },
        { status: 401 }
      );
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return NextResponse.json(
        { message: "Email ya password galat hai" },
        { status: 401 }
      );
    }

    const token = signToken({ id: user._id.toString(), email: user.email });

    const res = NextResponse.json({
      message: "Login ho gaya!",
      user: { id: user._id, name: user.name, email: user.email },
    });
    res.headers.set("Set-Cookie", buildAuthCookie(token));
    return res;
  } catch (err) {
    console.error("Login error:", err);
    return NextResponse.json(
      { message: "Kuch galat ho gaya, dobara try karo" },
      { status: 500 }
    );
  }
}
