"use client"
import useSWR from "swr"
import { fetcher } from "../lib/fetcher"
import type { Activity } from "../types"

const statusColor: Record<Activity["status"], string> = {
  success: "bg-emerald-500",
  pending: "bg-amber-500",
  failed: "bg-rose-500",
}

export function ActivityList() {
  const { data } = useSWR<Activity[]>("/wallet-data/activity.json", fetcher)
  if (!data) return <div className="text-sm text-slate-500">Loading activity…</div>

  return (
    <ul className="grid gap-3">
      {data.map((a) => (
        <li key={a.id} className="flex items-center justify-between rounded-md border bg-white px-3 py-2">
          <div className="flex items-center gap-3">
            <span className={`h-2.5 w-2.5 rounded-full ${statusColor[a.status]}`} aria-hidden />
            <div className="min-w-0">
              <div className="text-sm font-medium truncate">{a.description}</div>
              <div className="text-xs text-slate-500">{new Date(a.timestamp).toLocaleString()}</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm font-mono">
              {a.amount} {a.token}
            </div>
            <div className="text-xs text-slate-500">${a.usdValue.toFixed(2)}</div>
          </div>
        </li>
      ))}
    </ul>
  )
}
