"use client";

import { Search, X } from "lucide-react";

const STATUS_OPTIONS = [
  { value: "", label: "All", emoji: "📚" },
  { value: "want-to-read", label: "Want to Read", emoji: "📖" },
  { value: "reading", label: "Reading", emoji: "📘" },
  { value: "completed", label: "Completed", emoji: "✅" },
];

export default function FilterBar({
  status,
  setStatus,
  tag,
  setTag,
  allTags,
  search,
  setSearch,
}) {
  const hasActiveFilters = status || tag || search;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        {STATUS_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            onClick={() => setStatus(opt.value)}
            className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-all border ${
              status === opt.value
                ? "bg-accent border-accent text-white shadow-glow"
                : "border-border text-slate-400 hover:text-slate-200 hover:border-slate-500"
            }`}
          >
            <span className="mr-1">{opt.emoji}</span>
            {opt.label}
          </button>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Title ya author se dhoondo..."
            className="w-full bg-panel border border-border rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:border-accent/60 focus:ring-2 focus:ring-accent/15 transition-all placeholder:text-slate-500"
          />
        </div>

        {allTags.length > 0 && (
          <select
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            className="bg-panel border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent/60 focus:ring-2 focus:ring-accent/15 transition-all sm:w-48"
          >
            <option value="">tags</option>
            {allTags.map((t) => (
              <option key={t} value={t}>
                #{t}
              </option>
            ))}
          </select>
        )}

        {hasActiveFilters && (
          <button
            onClick={() => {
              setStatus("");
              setTag("");
              setSearch("");
            }}
            className="flex items-center gap-1 text-sm text-slate-400 hover:text-red-400 transition-colors px-3 py-2 rounded-lg border border-border hover:border-red-400/40"
          >
            <X className="w-3.5 h-3.5" />
            Clear
          </button>
        )}
      </div>
    </div>
  );
}
