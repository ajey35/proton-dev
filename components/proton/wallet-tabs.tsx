"use client"
import { useState } from "react"
import { TokensTable } from "./tokens-table"
import { NftsGrid } from "./nfts-grid"
import { ActivityList } from "./activity-list"

export function WalletTabs() {
  const [tab, setTab] = useState<"tokens" | "nfts" | "activity">("tokens")

  return (
    <section className="mx-auto max-w-4xl w-full">
      <div className="rounded-xl bg-white shadow-sm ring-1 ring-slate-200">
        <div className="px-4 sm:px-6 pt-3">
          <nav className="flex items-center gap-6 text-sm" role="tablist" aria-label="Wallet sections">
            {[
              { id: "tokens", label: "Tokens" },
              { id: "nfts", label: "NFTs" },
              { id: "activity", label: "Activity" },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id as any)}
                role="tab"
                aria-selected={tab === t.id}
                className={`pb-3 -mb-px border-b-2 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 rounded ${
                  tab === (t.id as any)
                    ? "border-red-600 text-slate-900"
                    : "border-transparent text-slate-600 hover:text-slate-900"
                }`}
                aria-current={tab === t.id ? "page" : undefined}
              >
                {t.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-4 sm:p-6">
          {tab === "tokens" && <TokensTable />}
          {tab === "nfts" && <NftsGrid />}
          {tab === "activity" && <ActivityList />}
        </div>
      </div>
    </section>
  )
}
