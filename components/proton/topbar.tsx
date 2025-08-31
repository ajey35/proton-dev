"use client"
import { useState } from "react"
import { Logo } from "./logo"
import { Segmented } from "./segmented"
import { AccountDrawer } from "./account-drawer"
import { WalletConnection } from "./wallet-connection"
import type { UserProfile } from "@/types/proton"

export function Topbar({ profile, onSegmentChange }: { profile: UserProfile; onSegmentChange?: (v: string) => void }) {
  const [segment, setSegment] = useState<"wallet" | "apps">("wallet")
  function handleChange(v: string) {
    setSegment(v as any)
    onSegmentChange?.(v)
  }
  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur border-b">
      <div className="mx-auto max-w-6xl px-4 h-14 flex items-center justify-between gap-3">
        <Logo />
        <Segmented
          options={[
            { value: "wallet", label: "Wallet" },
            { value: "apps", label: "Apps" },
          ]}
          value={segment}
          onChange={handleChange}
          className="hidden sm:flex"
        />
        <div className="flex items-center gap-2">
          <WalletConnection />
          <AccountDrawer profile={profile} />
        </div>
      </div>
    </header>
  )
}
