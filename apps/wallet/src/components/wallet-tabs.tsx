"use client"
import { useState } from "react"
import { TokensTable } from "./tokens-table"
import { NftsGrid } from "./nfts-grid"
import { ActivityList } from "./activity-list"

export function WalletTabs() {
  const [tab, setTab] = useState<"tokens" | "nfts" | "activity">("tokens")

  return (
    <section className="mx-auto max-w-4xl w-full">
      <div className="proton-card">
        <div className="px-4 sm:px-6 pt-4">
          <nav className="flex items-center gap-6 text-sm">
            {[
              { id: "tokens", label: "Tokens" },
              { id: "nfts", label: "NFTs" },
              { id: "activity", label: "Activity" },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id as any)}
                className={`pb-3 -mb-px border-b-2 ${
                  tab === t.id
                    ? "border-slate-900 text-slate-900"
                    : "border-transparent text-slate-500 hover:text-slate-800"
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
