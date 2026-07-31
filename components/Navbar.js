"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { BookOpen, LogOut, Loader2 } from "lucide-react";
import { api } from "@/lib/api";

export default function Navbar({ userName }) {
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await api.logout();
      toast.success("Log out ho gaye");
      router.push("/login");
      router.refresh();
    } catch (err) {
      toast.error(err.message);
      setLoggingOut(false);
    }
  }

  return (
    <nav className="sticky top-0 z-20 glass border-b border-border">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-accent" />
          <span className="font-display font-bold tracking-tight">Shelf</span>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-sm text-slate-400 hidden sm:block">
            Hello, <span className="text-slate-200 font-medium">{userName}</span>
          </span>
          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-red-400 transition-colors px-3 py-1.5 rounded-lg hover:bg-red-400/10 disabled:opacity-60"
          >
            {loggingOut ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <LogOut className="w-4 h-4" />
            )}
            Log out
          </button>
        </div>
      </div>
    </nav>
  );
}
