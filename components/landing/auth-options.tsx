// Uses existing auth components when present, otherwise provides fallbacks.

"use client"

import type React from "react"

import { useRouter } from "next/navigation"
import { useCallback } from "react"
import { GoogleButton } from "@/components/auth/google-button"
import { CreateWalletDialog } from "@/components/auth/create-wallet-dialog"
import { ImportKeyDialog } from "@/components/auth/import-key-dialog"

function Card({ title, desc, children }: { title: string; desc: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col justify-between rounded-lg border border-slate-100 bg-white p-5 shadow-sm">
      <div className="space-y-1.5">
        <h3 className="text-sm font-semibold">{title}</h3>
        <p className="text-sm text-slate-600">{desc}</p>
      </div>
      <div className="pt-4">{children}</div>
    </div>
  )
}

export function AuthOptions() {
  const router = useRouter()

  // Fallback handlers in case the provided buttons are stubs.
  const onSuccess = useCallback(() => {
    try {
      // Store minimal demo session flag
      localStorage.setItem("proton_demo_session", "1")
    } catch {}
    router.push("/wallet")
  }, [router])

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card
        title="Login with Google"
        desc="Use your Google account to get started quickly. We never store your private key."
      >
        {/* If GoogleButton already handles routing, it will override onClick */}
        <GoogleButton onSuccess={onSuccess} />
      </Card>

      <Card title="Create New Wallet" desc="Generate a new non-custodial wallet locally on your device.">
        <CreateWalletDialog onComplete={onSuccess}>
          <button className="w-full rounded-md bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-600 focus:ring-offset-2">
            Create Wallet
          </button>
        </CreateWalletDialog>
      </Card>

      <Card
        title="Import Private Key"
        desc="Import an existing wallet using a private key. Never share this with anyone."
      >
        <ImportKeyDialog onComplete={onSuccess}>
          <button className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-900 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-red-600 focus:ring-offset-2">
            Import Key
          </button>
        </ImportKeyDialog>
      </Card>
    </div>
  )
}
