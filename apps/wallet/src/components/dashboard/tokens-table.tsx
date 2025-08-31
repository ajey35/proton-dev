"use client"
import useSWR from "swr"
import { fetcher } from "../../lib/fetcher"
import type { Token } from "../../types"

export function TokensTable() {
  const { data } = useSWR<Token[]>("/wallet-data/tokens.json", fetcher)
  if (!data) return <div className="text-sm text-white/70">Loading tokens…</div>

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-left text-sm">
        <thead className="text-white/60">
          <tr className="[&>th]:py-2 [&>th]:px-2">
            <th>Asset</th>
            <th className="text-right">Balance</th>
            <th className="text-right">Price</th>
            <th className="text-right">Value</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/10">
          {data.map((t) => {
            const value = t.balance * t.usdPrice
            return (
              <tr key={t.symbol} className="[&>td]:py-3 [&>td]:px-2">
                <td className="flex items-center gap-2">
                  <img
                    src={t.icon || "/placeholder.svg?height=24&width=24&query=token"}
                    alt={`${t.name} icon`}
                    className="h-6 w-6 rounded"
                  />
                  <div className="flex items-baseline gap-2">
                    <span className="font-medium">{t.name}</span>
                    <span className="text-xs text-white/60">{t.symbol}</span>
                  </div>
                </td>
                <td className="text-right font-mono">{t.balance.toLocaleString()}</td>
                <td className="text-right font-mono">${t.usdPrice.toFixed(2)}</td>
                <td className="text-right font-mono">${value.toFixed(2)}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
