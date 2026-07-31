import Link from "next/link";
import { BookOpen, Sparkles, Tag, LayoutDashboard } from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col">
      <nav className="flex items-center justify-between px-6 sm:px-10 py-6">
        <div className="flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-accent" />
          <span className="font-display font-bold text-lg tracking-tight">Shelf</span>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="text-sm text-slate-300 hover:text-white transition-colors px-4 py-2"
          >
            Log in
          </Link>
          <Link
            href="/signup"
            className="text-sm font-medium bg-accent hover:bg-accent/90 transition-colors px-4 py-2 rounded-lg shadow-glow"
          >
            Get Started
          </Link>
        </div>
      </nav>

      <section className="flex-1 flex flex-col items-center justify-center text-center px-6 py-16 sm:py-24">
        <div className="animate-fadeUp inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border glass text-xs text-slate-300 mb-6">
          <Sparkles className="w-3.5 h-3.5 text-gold" />
          Apni library, apne rules
        </div>

        <h1
          className="animate-fadeUp font-display font-extrabold text-4xl sm:text-6xl leading-tight max-w-3xl"
          style={{ animationDelay: "80ms" }}
        >
          Ek jagah, jahan aapki <span className="text-gradient">har kitaab</span> ka
          hisaab hai
        </h1>

        <p
          className="animate-fadeUp text-slate-400 max-w-xl mt-6 text-base sm:text-lg"
          style={{ animationDelay: "160ms" }}
        >
          Want to read, reading, ya completed — Shelf aapke reading journey ko
          simple aur elegant tareeke se track karta hai. No clutter, sirf clarity.
        </p>

        <div
          className="animate-fadeUp flex flex-col sm:flex-row gap-3 mt-10"
          style={{ animationDelay: "240ms" }}
        >
          <Link
            href="/signup"
            className="px-6 py-3 rounded-xl bg-accent hover:bg-accent/90 transition-all hover:scale-[1.03] font-medium shadow-glow"
          >
            Apna Shelf banao — Free
          </Link>
          <Link
            href="/login"
            className="px-6 py-3 rounded-xl border border-border glass hover:border-accent/50 transition-all hover:scale-[1.03] font-medium"
          >
            Already account hai? Login
          </Link>
        </div>

        <div
          className="animate-fadeUp grid grid-cols-1 sm:grid-cols-3 gap-4 mt-20 max-w-4xl w-full"
          style={{ animationDelay: "320ms" }}
        >
          <FeatureCard
            icon={<LayoutDashboard className="w-5 h-5 text-accent" />}
            title="Clean Dashboard"
            desc="Total books, status breakdown — sab kuch ek nazar mein."
          />
          <FeatureCard
            icon={<Tag className="w-5 h-5 text-accent2" />}
            title="Tags & Filters"
            desc="Genre ya mood se tag karo, filter se turant dhoondo."
          />
          <FeatureCard
            icon={<BookOpen className="w-5 h-5 text-gold" />}
            title="Status Tracking"
            desc="Want to Read se Completed tak, ek click mein update."
          />
        </div>
      </section>

      <footer className="text-center text-xs text-slate-500 py-6">
        Built with ❤️ by Mohammad Waris, for people who love books.
      </footer>
    </main>
  );
}

function FeatureCard({ icon, title, desc }) {
  return (
    <div className="glass border border-border rounded-2xl p-6 text-left hover:border-accent/40 transition-colors">
      <div className="w-10 h-10 rounded-lg bg-panel2 flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="font-display font-semibold text-slate-100 mb-1">{title}</h3>
      <p className="text-sm text-slate-400">{desc}</p>
    </div>
  );
}
