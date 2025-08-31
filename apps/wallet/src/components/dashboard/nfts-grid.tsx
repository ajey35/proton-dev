"use client"
import useSWR from "swr"
import { fetcher } from "../../lib/fetcher"
import type { Nft } from "../../types"

export function NftsGrid() {
  const { data } = useSWR<Nft[]>("/wallet-data/nfts.json", fetcher)
  if (!data) return <div className="text-sm text-white/70">Loading NFTs…</div>

  return (
    <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
      {data.map((n) => (
        <li key={n.id} className="rounded-lg ring-1 ring-white/10 bg-white/5 overflow-hidden">
          <img
            src={n.image || "/placeholder.svg?height=160&width=240&query=nft"}
            alt={n.name}
            className="h-36 w-full object-cover"
          />
          <div className="p-2">
            <div className="font-medium truncate">{n.name}</div>
            <div className="text-xs text-white/70 truncate">{n.collection}</div>
          </div>
        </li>
      ))}
    </ul>
  )
}
