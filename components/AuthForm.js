"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { BookOpen, Eye, EyeOff, Loader2 } from "lucide-react";
import { api } from "@/lib/api";

export default function AuthForm({ mode }) {
  const isSignup = mode === "signup";
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      if (isSignup) {
        await api.signup(form);
        toast.success("Account ban gaya! Welcome to Shelf 📚");
      } else {
        await api.login({ email: form.email, password: form.password });
        toast.success("Welcome back!");
      }
      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="w-full max-w-md"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-accent/15 border border-accent/30 flex items-center justify-center mb-3 animate-floatSlow">
            <BookOpen className="w-6 h-6 text-accent" />
          </div>
          <h1 className="font-display font-bold text-2xl">
            {isSignup ? "Apna Shelf banao" : "Welcome back"}
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            {isSignup
              ? "Kuch seconds mein apni library shuru karo"
              : "Apni kitaabon ki duniya mein wapas aao"}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="glass border border-border rounded-2xl p-6 sm:p-8 space-y-4"
        >
          {isSignup && (
            <Field label="Naam">
              <input
                type="text"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Aapka naam"
                className="input"
              />
            </Field>
          )}

          <Field label="Email">
            <input
              type="email"
              name="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="input"
            />
          </Field>

          <Field label="Password">
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                required
                minLength={6}
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="input pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword((p) => !p)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                tabIndex={-1}
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </Field>

          <motion.button
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 disabled:opacity-60 transition-colors font-medium rounded-lg py-2.5 mt-2 shadow-glow"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            {isSignup ? "Account banao" : "Log in"}
          </motion.button>
        </form>

        <p className="text-center text-sm text-slate-400 mt-6">
          {isSignup ? "Pehle se account hai?" : "Account nahi hai?"}{" "}
          <Link
            href={isSignup ? "/login" : "/signup"}
            className="text-accent hover:text-accent2 transition-colors font-medium"
          >
            {isSignup ? "Log in karo" : "Sign up karo"}
          </Link>
        </p>
      </motion.div>

      <style jsx global>{`
        .input {
          width: 100%;
          background: #0f131c;
          border: 1px solid #242b3a;
          border-radius: 0.5rem;
          padding: 0.6rem 0.75rem;
          font-size: 0.9rem;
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
    </main>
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
