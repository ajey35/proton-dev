"use client"

import { motion } from "framer-motion"

const TIERS = [
  { title: "Beginner", desc: "Start with simple sends and swaps.", badge: "Free" },
  { title: "Intermediate", desc: "Advanced controls and insights.", badge: "Popular" },
  { title: "Whale", desc: "High limits and pro tooling.", badge: "Pro" },
]

export default function TierCards() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {TIERS.map((t) => (
        <motion.div key={t.title} whileHover={{ y: -4 }} className="proton-card p-5">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">{t.title}</h3>
            <span className="text-xs px-2 py-1 rounded-md bg-white/5 text-white/70 border border-white/10">
              {t.badge}
            </span>
          </div>
          <p className="mt-2 text-sm text-white/70">{t.desc}</p>
          <button className="btn-accent w-full mt-4">Choose</button>
        </motion.div>
      ))}
    </section>
  )
}
