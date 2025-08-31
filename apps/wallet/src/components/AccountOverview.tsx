"use client"

import { useWallet } from "../hooks/useWallet"

export default function AccountOverview() {
  const { balance } = useWallet()

  return (
    <section className="proton-card p-6 md:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-sm text-white/60">Proton Account Assets</div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-4xl md:text-5xl font-semibold">${balance.toFixed(2)}</span>
            <span className="text-white/50 text-sm">USD</span>
          </div>
        </div>
        <div className="text-xs text-white/60 bg-white/5 rounded-md px-3 py-1 border border-white/10">
          Your Wallet Address
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 md:grid-cols-4 gap-3">
        <button className="btn-accent">Send</button>
        <button className="btn-soft">Add Funds</button>
        <button className="btn-soft">Withdraw</button>
        <button className="btn-soft">Swap</button>
      </div>
    </section>
  )
}
