import mongoose from "mongoose";

export const BOOK_STATUSES = ["want-to-read", "reading", "completed"];

const BookSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: [true, "Book ka title zaroori hai"],
      trim: true,
      maxlength: 200,
    },
    author: {
      type: String,
      required: [true, "Author ka naam zaroori hai"],
      trim: true,
      maxlength: 120,
    },
    tags: {
      type: [String],
      default: [],
      set: (tags) =>
        Array.isArray(tags)
          ? tags.map((t) => t.trim().toLowerCase()).filter(Boolean)
          : [],
    },
    status: {
      type: String,
      enum: BOOK_STATUSES,
      default: "want-to-read",
    },
  },
  { timestamps: true }
);

BookSchema.index({ user: 1, status: 1 });
BookSchema.index({ user: 1, tags: 1 });

export default mongoose.models.Book || mongoose.model("Book", BookSchema);
