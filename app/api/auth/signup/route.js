import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { signToken, buildAuthCookie } from "@/lib/auth";

export async function POST(req) {
  try {
    const { name, email, password } = await req.json();

    if (!name?.trim() || !email?.trim() || !password) {
      return NextResponse.json(
        { message: "Naam, email aur password sab zaroori hain" },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { message: "Password kam se kam 6 characters ka hona chahiye" },
        { status: 400 }
      );
    }

    await connectDB();

    const existingUser = await User.findOne({ email: email.toLowerCase().trim() });
    if (existingUser) {
      return NextResponse.json(
        { message: "Is email se account pehle se hai. Login karo." },
        { status: 409 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password: hashedPassword,
    });

    const token = signToken({ id: user._id.toString(), email: user.email });

    const res = NextResponse.json(
      {
        message: "Account ban gaya!",
        user: { id: user._id, name: user.name, email: user.email },
      },
      { status: 201 }
    );
    res.headers.set("Set-Cookie", buildAuthCookie(token));
    return res;
  } catch (err) {
    console.error("Signup error:", err);
    return NextResponse.json(
      { message: "Kuch galat ho gaya, dobara try karo" },
      { status: 500 }
    );
  }
}
