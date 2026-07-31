import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Book, { BOOK_STATUSES } from "@/models/Book";
import { getUserFromRequest } from "@/lib/auth";

export async function GET(req) {
  const payload = getUserFromRequest(req);
  if (!payload) {
    return NextResponse.json({ message: "Login zaroori hai" }, { status: 401 });
  }

  await connectDB();

  const { searchParams } = new URL(req.url);
  const tag = searchParams.get("tag");
  const status = searchParams.get("status");

  const query = { user: payload.id };
  if (tag) query.tags = tag.toLowerCase().trim();
  if (status && BOOK_STATUSES.includes(status)) query.status = status;

  const books = await Book.find(query).sort({ createdAt: -1 });

  return NextResponse.json({ books });
}

export async function POST(req) {
  const payload = getUserFromRequest(req);
  if (!payload) {
    return NextResponse.json({ message: "Login zaroori hai" }, { status: 401 });
  }

  try {
    const { title, author, tags, status } = await req.json();

    if (!title?.trim() || !author?.trim()) {
      return NextResponse.json(
        { message: "Title aur author dono zaroori hain" },
        { status: 400 }
      );
    }

    if (status && !BOOK_STATUSES.includes(status)) {
      return NextResponse.json({ message: "Status invalid hai" }, { status: 400 });
    }

    await connectDB();

    const book = await Book.create({
      user: payload.id,
      title: title.trim(),
      author: author.trim(),
      tags: Array.isArray(tags) ? tags : [],
      status: status || "want-to-read",
    });

    return NextResponse.json({ message: "Book add ho gayi", book }, { status: 201 });
  } catch (err) {
    console.error("Create book error:", err);
    return NextResponse.json(
      { message: "Kuch galat ho gaya, dobara try karo" },
      { status: 500 }
    );
  }
}
