"use client"

import useSWR from "swr"
import Link from "next/link"
import QRCode from "react-qr-code"
import { fetcher } from "@/apps/wallet/src/lib/fetcher"

type WalletJson = { user?: { address?: string } }

export default function Page() {
  const { data: wallet } = useSWR<WalletJson>("/wallet-data/wallet.json", fetcher, {
    fallbackData: { user: { address: "PRTN_demo_addr" } },
  })
  const address = wallet?.user?.address || "—"

  function copy() {
    navigator.clipboard.writeText(address)
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <main className="mx-auto max-w-3xl px-4 py-8">
        <section className="rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="p-5 sm:p-6">
            <div className="flex items-center justify-between text-xs sm:text-sm text-slate-600">
              <Link href="/wallet" className="hover:underline">
                ← Back
              </Link>
              <span className="inline-flex items-center gap-1">
                <span className="font-medium">Deposit network</span>
                <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5">Solana (demo)</span>
              </span>
            </div>

            <h1 className="mt-3 text-2xl font-semibold tracking-tight">Add Funds</h1>

            <div className="mt-5 grid gap-6 sm:grid-cols-2">
              <div className="flex items-center justify-center rounded-lg border border-slate-200 bg-slate-50 p-6">
                <QRCode value={address} size={160} />
              </div>
              <div className="grid gap-3">
                <div>
                  <div className="text-sm font-medium text-slate-700">Your public address</div>
                  <div className="mt-1 break-all rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900">
                    {address}
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={copy}
                    className="h-10 rounded-md border border-slate-300 bg-slate-50 px-4 text-sm text-slate-700 hover:bg-slate-100"
                  >
                    Copy Address
                  </button>
                  <Link
                    href="/wallet"
                    className="h-10 rounded-md bg-red-600 px-4 text-sm text-white hover:bg-red-700 inline-flex items-center"
                  >
                    Done
                  </Link>
                </div>
                <p className="text-xs text-slate-600">
                  Scan the QR with any wallet app or exchange to deposit assets into Proton Wallet. Funds will appear
                  once the transaction confirms. This is a mock demo; no real funds move.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
