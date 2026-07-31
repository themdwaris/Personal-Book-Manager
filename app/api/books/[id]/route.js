import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Book, { BOOK_STATUSES } from "@/models/Book";
import { getUserFromRequest } from "@/lib/auth";

export async function PUT(req, { params }) {
  const payload = getUserFromRequest(req);
  if (!payload) {
    return NextResponse.json({ message: "Login zaroori hai" }, { status: 401 });
  }

  try {
    const { id } = params;
    const body = await req.json();
    const { title, author, tags, status } = body;

    if (status && !BOOK_STATUSES.includes(status)) {
      return NextResponse.json({ message: "Status invalid hai" }, { status: 400 });
    }

    await connectDB();

    const book = await Book.findOne({ _id: id, user: payload.id });
    if (!book) {
      return NextResponse.json({ message: "Book nahi mili" }, { status: 404 });
    }

    if (title !== undefined) book.title = title.trim();
    if (author !== undefined) book.author = author.trim();
    if (tags !== undefined) book.tags = Array.isArray(tags) ? tags : [];
    if (status !== undefined) book.status = status;

    await book.save();

    return NextResponse.json({ message: "Book update ho gayi", book });
  } catch (err) {
    console.error("Update book error:", err);
    return NextResponse.json(
      { message: "Kuch galat ho gaya, dobara try karo" },
      { status: 500 }
    );
  }
}

export async function DELETE(req, { params }) {
  const payload = getUserFromRequest(req);
  if (!payload) {
    return NextResponse.json({ message: "Login zaroori hai" }, { status: 401 });
  }

  const { id } = params;

  await connectDB();

  const book = await Book.findOneAndDelete({ _id: id, user: payload.id });
  if (!book) {
    return NextResponse.json({ message: "Book nahi mili" }, { status: 404 });
  }

  return NextResponse.json({ message: "Book delete ho gayi" });
}
