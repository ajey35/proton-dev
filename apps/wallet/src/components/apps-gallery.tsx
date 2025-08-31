"use client"
import useSWR from "swr"
import { fetcher } from "../lib/fetcher"
import type { AppLink } from "../types"

export function AppsGallery() {
  const { data } = useSWR<AppLink[]>("/wallet-data/apps.json", fetcher)
  if (!data) return <div className="text-sm text-slate-500">Loading apps…</div>

  return (
    <section className="mx-auto max-w-6xl w-full">
      <h2 className="text-lg font-semibold mb-3">Apps</h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.map((a) => (
          <li key={a.id} className="proton-card p-4 hover:proton-shadow transition-shadow">
            <div className="flex items-start gap-3">
              <img src={a.icon || "/placeholder.svg?height=24&width=24&query=app"} alt="" className="h-6 w-6 rounded" />
              <div className="min-w-0">
                <div className="font-medium truncate">{a.name}</div>
                <p className="text-sm text-slate-600 line-clamp-2">{a.description}</p>
                <a href={a.url} className="mt-2 inline-flex text-sm text-[var(--proton-primary)] hover:underline">
                  Open →
                </a>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
