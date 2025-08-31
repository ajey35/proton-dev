"use client"

import { motion } from "framer-motion"

export default function Hero() {
  return (
    <section className="proton-card p-6 md:p-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h1 className="text-2xl md:text-3xl font-semibold text-balance">Proton Wallet</h1>
          <p className="text-sm md:text-base text-white/70 mt-1">
            A sleek, modular wallet experience. Secure. Fast. Built for everyone.
          </p>
        </div>
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="btn-accent">
          Get Started
        </motion.button>
      </div>
      <div className="divider mt-4" aria-hidden />
      <p className="mt-4 text-xs text-white/50">TipLink-inspired • Neon green • LazorKit-ready</p>
    </section>
  )
}
