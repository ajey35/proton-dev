"use client"

import useSWR from "swr"
import { useMemo, useState } from "react"
import Link from "next/link"
import { fetcher } from "@/apps/wallet/src/lib/fetcher"

type Token = { symbol: string; name: string; icon?: string; balance: number; usdPrice: number }

export default function Page() {
  const { data: tokens } = useSWR<Token[]>("/wallet-data/tokens.json", fetcher)
  const tokenList = useMemo(() => tokens || [], [tokens])

  const [symbol, setSymbol] = useState(tokenList[0]?.symbol || "SOL")
  const [amount, setAmount] = useState("")
  const [to, setTo] = useState("")
  const [done, setDone] = useState(false)

  function mockWithdraw() {
    setDone(true)
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <main className="mx-auto max-w-3xl px-4 py-8">
        <section className="rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="p-5 sm:p-6">
            <div className="flex items-center justify-between text-xs sm:text-sm text-slate-600">
              <Link href="/wallet" className="hover:underline">
                ← Back
              </Link>
              <span className="inline-flex items-center gap-1">
                <span className="font-medium">Network fee</span>
                <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5">$0.00 (mock)</span>
              </span>
            </div>

            <h1 className="mt-3 text-2xl font-semibold tracking-tight">Withdraw</h1>

            {done ? (
              <div className="mt-4 rounded-md border border-slate-200 bg-slate-50 p-3 text-sm text-slate-700">
                <div className="font-medium">Mock withdrawal submitted.</div>
                <div className="mt-3">
                  <Link
                    href="/wallet"
                    className="inline-flex h-10 items-center rounded-md bg-red-600 px-4 text-sm text-white hover:bg-red-700"
                  >
                    Go to Wallet
                  </Link>
                </div>
              </div>
            ) : (
              <div className="mt-5 grid gap-4">
                <div className="grid gap-2">
                  <label className="text-sm text-slate-600">Asset</label>
                  <select
                    value={symbol}
                    onChange={(e) => setSymbol(e.target.value)}
                    className="h-10 rounded-md border border-slate-300 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                  >
                    {(tokenList.length ? tokenList : [{ symbol: "SOL", name: "Solana" }]).map((t) => (
                      <option key={t.symbol} value={t.symbol}>
                        {t.symbol}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid gap-2">
                  <label className="text-sm text-slate-600">Amount</label>
                  <input
                    inputMode="decimal"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0"
                    className="h-10 rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                  <p className="text-xs text-slate-600">Available: 0 {symbol}</p>
                </div>

                <div className="grid gap-2">
                  <label className="text-sm text-slate-600">Withdraw to address</label>
                  <input
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                    placeholder="Enter destination wallet address"
                    className="h-10 rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <Link
                    href="/wallet"
                    className="h-10 rounded-md border border-slate-300 bg-slate-50 px-4 text-sm text-slate-700 hover:bg-slate-100"
                  >
                    Cancel
                  </Link>
                  <button
                    disabled={!amount || !to}
                    onClick={mockWithdraw}
                    className={`h-10 rounded-md px-4 text-sm text-white ${
                      !amount || !to ? "bg-red-400" : "bg-red-600 hover:bg-red-700"
                    }`}
                  >
                    Confirm Withdraw
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  )
}
