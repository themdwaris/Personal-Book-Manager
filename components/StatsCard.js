"use client";

import { motion } from "framer-motion";

export default function StatsCard({ icon, label, value, accentClass, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay }}
      className="glass border border-border rounded-2xl p-5 flex items-center gap-4 hover:border-accent/30 transition-colors"
    >
      <div
        className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${accentClass}`}
      >
        {icon}
      </div>
      <div>
        <p className="text-2xl font-display font-bold leading-none">{value}</p>
        <p className="text-xs text-slate-400 mt-1">{label}</p>
      </div>
    </motion.div>
  );
}
