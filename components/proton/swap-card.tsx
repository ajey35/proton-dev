"use client"
import { useMemo, useState } from "react"
import Link from "next/link"

const tokenOptions = [
  { symbol: "SOL", name: "Solana", icon: "/sol-token.png" },
  { symbol: "USDC", name: "USD Coin", icon: "/usdc-token.png" },
  { symbol: "BONK", name: "BONK", icon: "/bonk-token.png" },
]

export function SwapCard() {
  const [pay, setPay] = useState("SOL")
  const [recv, setRecv] = useState("USDC")
  const [amount, setAmount] = useState("0")

  function swapSides() {
    setPay(recv)
    setRecv(pay)
  }

  const mockRate = useMemo(() => {
    if (pay === recv) return 1
    // demo placeholders
    const rates: Record<string, number> = { SOL: 155.24, USDC: 1, BONK: 0.000027 }
    return rates[pay] && rates[recv] ? rates[pay] / rates[recv] : 1
  }, [pay, recv])

  const disabled = Number(amount) <= 0

  return (
    <section className="mx-auto max-w-3xl w-full">
      <div className="rounded-xl bg-white shadow-sm ring-1 ring-slate-200">
        <div className="p-4 sm:p-6">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Link href="/wallet" className="hover:underline focus:outline-none focus:ring-2 focus:ring-red-500 rounded">
              ← Back
            </Link>
            <span aria-hidden>•</span>
            <span>Powered by Jupiter</span>
          </div>

          <h1 className="mt-2 text-2xl font-semibold">Swap Tokens</h1>

          <div className="mt-4 grid gap-4">
            <div className="grid gap-2 rounded-lg border border-slate-200 p-3">
              <label className="text-sm text-slate-600">You Pay</label>
              <div className="flex items-center gap-3">
                <select
                  value={pay}
                  onChange={(e) => setPay(e.target.value)}
                  className="rounded-md border border-slate-300 px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-red-500"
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
                  className="flex-1 rounded-md border border-slate-300 px-3 py-2 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-red-500"
                  placeholder="0"
                  aria-label="Pay amount"
                />
                <button
                  type="button"
                  onClick={() => setAmount("0")}
                  className="rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
                >
                  Clear
                </button>
              </div>
              <div className="text-xs text-slate-500">Current Balance: 0 {pay}</div>
            </div>

            <div className="flex items-center justify-center">
              <button
                onClick={swapSides}
                aria-label="Swap direction"
                className="h-9 w-9 rounded-full border border-slate-300 grid place-items-center bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                ↕
              </button>
            </div>

            <div className="grid gap-2 rounded-lg border border-slate-200 p-3">
              <label className="text-sm text-slate-600">You Receive</label>
              <div className="flex items-center gap-3">
                <select
                  value={recv}
                  onChange={(e) => setRecv(e.target.value)}
                  className="rounded-md border border-slate-300 px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-red-500"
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
                  className="flex-1 rounded-md border border-slate-300 px-3 py-2 bg-slate-50 text-slate-900"
                  placeholder="0"
                  aria-label="Receive amount"
                />
              </div>
              <div className="text-xs text-slate-500">Current Balance: 0 {recv}</div>
            </div>

            <div className="rounded-lg border border-slate-200 p-3 text-sm text-slate-600">
              Est. rate (mock): 1 {pay} ≈ {mockRate.toFixed(4)} {recv}
            </div>

            <details className="rounded-lg border border-slate-200 p-3">
              <summary className="cursor-pointer text-sm text-slate-600">View Swap Details</summary>
              <div className="mt-2 text-sm text-slate-600 grid gap-1">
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
              <Link
                href="/wallet"
                className="rounded-md border border-slate-300 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </Link>
              <button
                disabled={disabled}
                className={`rounded-md px-4 py-2 font-medium focus:outline-none focus:ring-2 focus:ring-red-500 ${
                  disabled ? "bg-slate-200 text-slate-500" : "bg-red-600 text-white hover:bg-red-700"
                }`}
              >
                Confirm & Swap
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
