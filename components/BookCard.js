"use client";

import { motion } from "framer-motion";
import { Pencil, Trash2 } from "lucide-react";

const STATUS_META = {
  "want-to-read": { emoji: "📖", label: "Want to Read", class: "bg-slate-500/15 text-slate-300 border-slate-500/30" },
  reading: { emoji: "📘", label: "Reading", class: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30" },
  completed: { emoji: "✅", label: "Completed", class: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30" },
};

const STATUS_ORDER = ["want-to-read", "reading", "completed"];

export default function BookCard({ book, onEdit, onDelete, onStatusChange }) {
  const meta = STATUS_META[book.status];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 14, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.15 } }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      whileHover={{ y: -3 }}
      className="glass border border-border rounded-2xl p-5 flex flex-col gap-3 group hover:border-accent/40 transition-colors"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="font-display font-semibold text-slate-100 truncate">
            {book.title}
          </h3>
          <p className="text-sm text-slate-400 truncate">{book.author}</p>
        </div>
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
          <button
            onClick={() => onEdit(book)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-accent hover:bg-accent/10 transition-colors"
            aria-label="Edit"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onDelete(book)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-400/10 transition-colors"
            aria-label="Delete"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {book.tags?.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {book.tags.map((t) => (
            <span
              key={t}
              className="text-[11px] px-2 py-0.5 rounded-full bg-panel2 text-slate-400 border border-border"
            >
              #{t}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between mt-1">
        <span
          className={`text-xs font-medium px-2.5 py-1 rounded-full border ${meta.class}`}
        >
          {meta.emoji} {meta.label}
        </span>

        <select
          value={book.status}
          onChange={(e) => onStatusChange(book, e.target.value)}
          className="text-xs bg-panel2 border border-border rounded-lg px-2 py-1 focus:outline-none focus:border-accent/60 transition-colors cursor-pointer"
        >
          {STATUS_ORDER.map((s) => (
            <option key={s} value={s}>
              {STATUS_META[s].emoji} {STATUS_META[s].label}
            </option>
          ))}
        </select>
      </div>
    </motion.div>
  );
}
