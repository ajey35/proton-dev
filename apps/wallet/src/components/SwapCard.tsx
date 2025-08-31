"use client"

import { useState } from "react"
import { useSwap } from "../hooks/useSwap"

const TOKENS = ["SOL", "USDC"]

export default function SwapCard() {
  const [fromToken, setFromToken] = useState("SOL")
  const [toToken, setToToken] = useState("USDC")
  const [amount, setAmount] = useState<number>(0)
  const { estimate, swapEstimate, executeSwap } = useSwap()

  return (
    <section className="proton-card p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Swap Tokens</h3>
        <span className="text-xs text-white/60">Powered by Jupiter</span>
      </div>

      <div className="mt-4 grid gap-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="grid gap-2">
            <label className="text-xs text-white/60">You Pay</label>
            <div className="flex items-center gap-2">
              <select className="select-soft w-28" value={fromToken} onChange={(e) => setFromToken(e.target.value)}>
                {TOKENS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              <input
                type="number"
                className="input-soft"
                placeholder="0.0"
                value={amount || ""}
                onChange={(e) => setAmount(Number(e.target.value))}
              />
            </div>
          </div>
          <div className="grid gap-2">
            <label className="text-xs text-white/60">You Receive</label>
            <div className="flex items-center gap-2">
              <select className="select-soft w-28" value={toToken} onChange={(e) => setToToken(e.target.value)}>
                {TOKENS.filter((t) => t !== fromToken).map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              <input disabled className="input-soft" value={swapEstimate ?? ""} placeholder="Estimated" />
            </div>
          </div>
        </div>

        <div className="flex gap-3 mt-2">
          <button className="btn-soft" onClick={() => estimate(fromToken, toToken, amount || 0)}>
            Estimate
          </button>
          <button className="btn-accent" onClick={() => executeSwap(fromToken, toToken, amount || 0)}>
            Confirm & Swap
          </button>
        </div>
      </div>
    </section>
  )
}
