"use client"
import { useState } from "react"
import type { UserProfile } from "../types"

export function AccountDrawer({ profile }: { profile: UserProfile }) {
  const [open, setOpen] = useState(false)

  function handleLogout() {
    try {
      localStorage.removeItem("proton:user")
      localStorage.removeItem("proton:session")
      localStorage.removeItem("wallet:proficiency")
      localStorage.removeItem("wallet:address")
    } catch {}
    setOpen(false)
    window.location.href = "/"
  }

  return (
    <>
      <button
        aria-label="Open account"
        onClick={() => setOpen(true)}
        className="h-9 w-9 rounded-full bg-slate-200 text-slate-700 grid place-items-center hover:bg-slate-300"
      >
        {profile.name?.[0] || "U"}
      </button>

      {open && (
        <div className="fixed inset-0 z-40" role="dialog" aria-modal="true" onClick={() => setOpen(false)}>
          <div className="absolute inset-0 bg-black/30" />
          <aside
            className="absolute right-0 top-0 h-full w-full max-w-sm bg-white shadow-xl ring-1 ring-black/5 p-4 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 pb-4 border-b">
              <div className="h-10 w-10 rounded-full bg-slate-200 grid place-items-center">
                {profile.name?.[0] || "U"}
              </div>
              <div className="min-w-0">
                <div className="font-medium leading-tight">{profile.name}</div>
                {profile.email && <div className="text-xs text-slate-500 truncate">{profile.email}</div>}
              </div>
            </div>

            <div className="mt-4 grid gap-2">
              <div className="flex items-center justify-between rounded-md border p-2">
                <span className="text-sm text-slate-600">Wallet Address</span>
                <span className="text-xs font-mono bg-slate-100 px-2 py-1 rounded">{profile.addressShort}</span>
              </div>

              <nav className="mt-2 grid">
                <a className="flex items-center justify-between px-2 py-2 hover:bg-slate-50 rounded">
                  <span>API & Docs</span>
                  <span aria-hidden>↗</span>
                </a>
                <a className="flex items-center justify-between px-2 py-2 hover:bg-slate-50 rounded">
                  <span>Learn About Products</span>
                  <span aria-hidden>→</span>
                </a>
                <a className="flex items-center justify-between px-2 py-2 hover:bg-slate-50 rounded">
                  <span>Payout Account</span>
                  <span className="text-xs rounded bg-slate-100 px-1.5 py-0.5">Beta</span>
                </a>
              </nav>
            </div>

            <div className="mt-auto pt-4 border-t">
              <button type="button" onClick={handleLogout} className="text-left text-red-600 hover:underline">
                Log out
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  )
}
