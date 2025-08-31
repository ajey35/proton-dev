"use client"
import { useState } from "react"
import type { UserProfile } from "../../types"
import { Segmented } from "./segmented"
import { AccountDrawer } from "./account-drawer"

function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`} aria-label="Proton Wallet">
      <div className="h-6 w-6 rounded-md" style={{ background: "var(--proton-accent)" }} />
      <span className="font-semibold">Proton</span>
    </div>
  )
}

export function Topbar({ profile, onSegmentChange }: { profile: UserProfile; onSegmentChange?: (v: string) => void }) {
  const [segment, setSegment] = useState<"wallet" | "apps">("wallet")
  function handleChange(v: string) {
    setSegment(v as any)
    onSegmentChange?.(v)
  }
  return (
    <header className="sticky top-0 z-30 bg-proton-bg/60 backdrop-blur border-b border-white/10">
      <div className="mx-auto max-w-6xl px-4 h-14 flex items-center justify-between gap-3 text-proton-fg">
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
          <span className="hidden sm:inline-flex chip">{profile.addressShort}</span>
          <AccountDrawer profile={profile} />
        </div>
      </div>
    </header>
  )
}
