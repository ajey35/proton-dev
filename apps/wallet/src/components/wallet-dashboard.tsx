"use client"
import useSWR from "swr"
import { fetcher } from "../lib/fetcher"
import type { UserProfile } from "../types"
import { Topbar } from "./topbar"
import { BalanceCard } from "./balance-card"
import { WalletTabs } from "./wallet-tabs"
import { AppsGallery } from "./apps-gallery"
import { useState } from "react"

export default function WalletDashboard() {
  const { data: profile } = useSWR<UserProfile>("/wallet-data/user.json", fetcher)
  const [segment, setSegment] = useState<string>("wallet")

  if (!profile) {
    return <div className="min-h-screen grid place-items-center text-slate-500">Loading Proton Wallet…</div>
  }

  return (
    <div className="min-h-screen bg-proton-bg text-proton-fg">
      <Topbar profile={profile} onSegmentChange={setSegment} />
      <main className="mx-auto max-w-6xl px-4 py-8 space-y-8">
        {segment === "wallet" ? (
          <>
            <BalanceCard profile={profile} />
            <WalletTabs />
          </>
        ) : (
          <AppsGallery />
        )}
      </main>
      <footer className="py-8 text-center text-xs text-slate-500">Proton Wallet UI • Demo with mock data</footer>
    </div>
  )
}
