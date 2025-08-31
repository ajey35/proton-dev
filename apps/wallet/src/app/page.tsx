"use client"

import useSWR from "swr"
import { fetcher } from "../lib/fetcher"
import type { UserProfile } from "../types"
import { useState } from "react"

import { Topbar } from "@/components/proton/topbar"
import { BalanceCard } from "@/components/proton/balance-card"
import { WalletTabs } from "@/components/proton/wallet-tabs"
import { AppsGallery } from "../components/dashboard/apps-gallery"

export default function WalletHome() {
  const { data: profile } = useSWR<UserProfile>("/wallet-data/user.json", fetcher)
  const [segment, setSegment] = useState<"wallet" | "apps">("wallet")

  if (!profile) {
    return <div className="min-h-screen grid place-items-center text-slate-500">Loading Proton Wallet…</div>
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Topbar profile={profile} onSegmentChange={(v) => setSegment(v as any)} />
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
      <footer className="py-8 text-center text-xs text-slate-500">© {new Date().getFullYear()} Proton Labs</footer>
    </div>
  )
}
