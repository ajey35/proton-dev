"use client"
import { useState } from "react"

const tokenOptions = [
  { symbol: "SOL", name: "Solana" },
  { symbol: "USDC", name: "USD Coin" },
  { symbol: "BONK", name: "BONK" },
]

export function SwapCard() {
  const [pay, setPay] = useState("SOL")
  const [recv, setRecv] = useState("USDC")
  const [amount, setAmount] = useState("0")

  function swapSides() {
    setPay(recv)
    setRecv(pay)
  }
  const disabled = Number(amount) <= 0

  return (
    <section className="mx-auto max-w-3xl w-full">
      <div className="proton-card proton-shadow">
        <div className="p-4 sm:p-6">
          <div className="flex items-center gap-2 text-sm text-white/70">
            <a href="/" className="hover:underline">
              Back
            </a>
            <span aria-hidden>•</span>
            <span>Powered by Jupiter</span>
          </div>

          <h1 className="mt-2 text-2xl font-semibold">Swap Tokens</h1>

          <div className="mt-4 grid gap-4">
            <div className="grid gap-2 rounded-lg ring-1 ring-white/10 bg-white/5 p-3">
              <label className="text-sm text-white/80">You Pay</label>
              <div className="flex items-center gap-3">
                <select
                  value={pay}
                  onChange={(e) => setPay(e.target.value)}
                  className="select-soft"
                  aria-label="Pay token"
                >
                  {tokenOptions.map((t) => (
                    <option key={t.symbol} value={t.symbol}>
                      {t.symbol}
                    </option>
                  ))}
                </select>
                <input
                  inputMode="decimal"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="input-soft"
                  placeholder="0"
                  aria-label="Pay amount"
                />
                <button className="btn-soft text-sm">Max</button>
              </div>
              <div className="text-xs text-white/60">Current Balance: 0 {pay}</div>
            </div>

            <div className="flex items-center justify-center">
              <button
                onClick={swapSides}
                aria-label="Swap direction"
                className="h-9 w-9 rounded-full btn-soft grid place-items-center"
              >
                ↕
              </button>
            </div>

            <div className="grid gap-2 rounded-lg ring-1 ring-white/10 bg-white/5 p-3">
              <label className="text-sm text-white/80">You Receive</label>
              <div className="flex items-center gap-3">
                <select
                  value={recv}
                  onChange={(e) => setRecv(e.target.value)}
                  className="select-soft"
                  aria-label="Receive token"
                >
                  {tokenOptions.map((t) => (
                    <option key={t.symbol} value={t.symbol}>
                      {t.symbol}
                    </option>
                  ))}
                </select>
                <input
                  readOnly
                  value={amount}
                  className="input-soft bg-white/10"
                  placeholder="0"
                  aria-label="Receive amount"
                />
              </div>
              <div className="text-xs text-white/60">Current Balance: 0 {recv}</div>
            </div>

            <details className="rounded-lg ring-1 ring-white/10 bg-white/5 p-3">
              <summary className="cursor-pointer text-sm text-white/80">View Swap Details</summary>
              <div className="mt-2 text-sm text-white/80 grid gap-1">
                <div className="flex justify-between">
                  <span>Route</span>
                  <span>Best route by Jupiter</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Fee</span>
                  <span>$0.00</span>
                </div>
                <div className="flex justify-between">
                  <span>Price Impact</span>
                  <span>0.00%</span>
                </div>
              </div>
            </details>

            <div className="flex items-center justify-between">
              <button className="btn-soft">Cancel</button>
              <button disabled={disabled} className={`btn-accent ${disabled ? "opacity-50 pointer-events-none" : ""}`}>
                Confirm & Swap
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
