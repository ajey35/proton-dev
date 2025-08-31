"use client"

import { useState } from "react"

export default function SendCard() {
  const [address, setAddress] = useState("")
  const [amount, setAmount] = useState<number>(0)

  return (
    <section className="proton-card p-5">
      <h3 className="text-lg font-semibold">Send</h3>
      <div className="mt-4 grid gap-3">
        <div className="grid gap-1">
          <label className="text-xs text-white/60">To Address</label>
          <input
            className="input-soft"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Enter address"
          />
        </div>
        <div className="grid gap-1">
          <label className="text-xs text-white/60">Amount</label>
          <input
            type="number"
            className="input-soft"
            value={amount || ""}
            onChange={(e) => setAmount(Number(e.target.value))}
            placeholder="0.0"
          />
        </div>
        <button className="btn-accent">Send</button>
      </div>
    </section>
  )
}
