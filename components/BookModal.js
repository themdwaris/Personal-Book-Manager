"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Loader2 } from "lucide-react";

const STATUS_OPTIONS = [
  { value: "want-to-read", label: "📖 Want to Read" },
  { value: "reading", label: "📘 Reading" },
  { value: "completed", label: "✅ Completed" },
];

export default function BookModal({ open, onClose, onSubmit, initialBook }) {
  const isEdit = Boolean(initialBook);
  const [form, setForm] = useState({
    title: "",
    author: "",
    tags: "",
    status: "want-to-read",
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (open) {
      setForm({
        title: initialBook?.title || "",
        author: initialBook?.author || "",
        tags: initialBook?.tags?.join(", ") || "",
        status: initialBook?.status || "want-to-read",
      });
    }
  }, [open, initialBook]);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const tagsArray = form.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);

      await onSubmit({
        title: form.title.trim(),
        author: form.author.trim(),
        tags: tagsArray,
        status: form.status,
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md glass border border-border rounded-2xl p-6 shadow-glow"
          >
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display font-bold text-lg">
                {isEdit ? "Book edit karo" : "Nayi book add karo"}
              </h2>
              <button
                onClick={onClose}
                className="text-slate-400 hover:text-slate-200 transition-colors p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <Field label="Title">
                <input
                  name="title"
                  required
                  value={form.title}
                  onChange={handleChange}
                  placeholder="e.g. Atomic Habits"
                  className="input"
                  autoFocus
                />
              </Field>

              <Field label="Author">
                <input
                  name="author"
                  required
                  value={form.author}
                  onChange={handleChange}
                  placeholder="e.g. James Clear"
                  className="input"
                />
              </Field>

              <Field label="Tags (comma se separate karo)">
                <input
                  name="tags"
                  value={form.tags}
                  onChange={handleChange}
                  placeholder="self-help, productivity"
                  className="input"
                />
              </Field>

              <Field label="Status">
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className="input"
                >
                  {STATUS_OPTIONS.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </Field>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-2.5 rounded-lg border border-border text-sm font-medium text-slate-300 hover:bg-panel2 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-accent hover:bg-accent/90 disabled:opacity-60 text-sm font-medium transition-colors shadow-glow"
                >
                  {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                  {isEdit ? "Save karo" : "Add karo"}
                </button>
              </div>
            </form>
          </motion.div>

          <style jsx global>{`
            .input {
              width: 100%;
              background: #0f131c;
              border: 1px solid #242b3a;
              border-radius: 0.5rem;
              padding: 0.55rem 0.75rem;
              font-size: 0.875rem;
              color: #f1f5f9;
              transition: border-color 0.2s ease, box-shadow 0.2s ease;
            }
            .input:focus {
              outline: none;
              border-color: #8b5cf6;
              box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.15);
            }
            .input::placeholder {
              color: #475569;
            }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="block text-xs font-medium text-slate-400 mb-1.5">
        {label}
      </span>
      {children}
    </label>
  );
}
