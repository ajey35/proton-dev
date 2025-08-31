"use client"

import type { Transaction } from "../types"

const demo: Transaction[] = [
  { id: "1", type: "receive", timestamp: Date.now() - 3600_000, amount: 0, token: "USDC", status: "confirmed" },
  { id: "2", type: "swap", timestamp: Date.now() - 7200_000, amount: 0, token: "SOL", status: "confirmed" },
]

export default function ActivityLog() {
  return (
    <div className="grid gap-2">
      {demo.map((tx) => (
        <div
          key={tx.id}
          className="flex items-center justify-between rounded-lg bg-white/5 border border-white/10 px-3 py-2"
        >
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-white/10" />
            <div>
              <div className="text-sm font-medium capitalize">{tx.type}</div>
              <div className="text-xs text-white/60">{new Date(tx.timestamp).toLocaleString()}</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm">
              {tx.amount} {tx.token}
            </div>
            <div className="text-xs text-white/60">{tx.status}</div>
          </div>
        </div>
      ))}
    </div>
  )
}
