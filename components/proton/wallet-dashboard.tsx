"use client"
import useSWR from "swr"
import { fetcher } from "@/lib/fetcher"
import type { UserProfile } from "@/types/proton"
import { Topbar } from "./topbar"
import { BalanceCard } from "./balance-card"
import { WalletTabs } from "./wallet-tabs"

export default function WalletDashboard() {
  const { data: profile } = useSWR<UserProfile>("/data/user.json", fetcher)

  if (!profile) {
    return <div className="min-h-screen grid place-items-center text-slate-500">Loading Proton Wallet…</div>
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Topbar profile={profile} />
      <main className="mx-auto max-w-6xl px-4 py-8 space-y-8">
        <BalanceCard profile={profile} />
        <WalletTabs />
      </main>
      <footer className="py-8 text-center text-xs text-slate-500">Proton Wallet UI • Demo with mock data</footer>
    </div>
  )
}
