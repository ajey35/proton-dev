"use client"
import useSWR from "swr"
import { fetcher } from "../lib/fetcher"
import type { Nft } from "../types"

export function NftsGrid() {
  const { data } = useSWR<Nft[]>("/wallet-data/nfts.json", fetcher)
  if (!data) return <div className="text-sm text-slate-500">Loading NFTs…</div>

  return (
    <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
      {data.map((n) => (
        <li key={n.id} className="rounded-lg border bg-white overflow-hidden">
          <img
            src={n.image || "/placeholder.svg?height=160&width=240&query=nft"}
            alt={n.name}
            className="h-36 w-full object-cover"
          />
          <div className="p-2">
            <div className="font-medium truncate">{n.name}</div>
            <div className="text-xs text-slate-500 truncate">{n.collection}</div>
          </div>
        </li>
      ))}
    </ul>
  )
}
