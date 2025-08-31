"use client"

import { useState } from "react"
import { useWallet } from "../hooks/useWallet"
import ActivityLog from "./ActivityLog"

export default function TokenTabs() {
  const { tokens } = useWallet()
  const [tab, setTab] = useState<"tokens" | "nfts" | "activity">("tokens")

  return (
    <section className="proton-card p-5">
      <div className="flex items-center gap-6 border-b border-white/10">
        {(["tokens", "nfts", "activity"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`py-2 text-sm ${tab === t ? "tab-active" : "text-white/70"}`}
          >
            {t.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="mt-4">
        {tab === "tokens" && (
          <div className="grid gap-2">
            {tokens.length === 0 && (
              <div className="text-center text-white/60 py-10">
                You don't have any assets yet.
                <div className="mt-3">
                  <button className="btn-accent">+ Add Funds</button>
                </div>
              </div>
            )}
            {tokens.map((t) => (
              <div
                key={t.symbol}
                className="flex items-center justify-between rounded-lg bg-white/5 border border-white/10 px-3 py-2"
              >
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-white/10" />
                  <div>
                    <div className="text-sm font-medium">{t.name}</div>
                    <div className="text-xs text-white/60">{t.symbol}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm">{t.balance.toFixed(4)}</div>
                  <div className="text-xs text-white/60">${(t.balance * t.usdPrice).toFixed(2)}</div>
                </div>
              </div>
            ))}
          </div>
        )}
        {tab === "nfts" && <div className="text-center text-white/60 py-10">No NFTs yet.</div>}
        {tab === "activity" && <ActivityLog />}
      </div>
    </section>
  )
}
