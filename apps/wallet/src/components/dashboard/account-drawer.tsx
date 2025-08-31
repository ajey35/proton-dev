"use client"
import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import type { UserProfile } from "../../types"

const NETWORKS = [
  { id: "mainnet", label: "Mainnet" },
  { id: "testnet", label: "Testnet" },
  { id: "devnet", label: "Devnet" },
]

export function AccountDrawer({ profile }: { profile: UserProfile }) {
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [network, setNetwork] = useState<string>(() => localStorage.getItem("wallet:network") || "devnet")
  const closeBtnRef = useRef<HTMLButtonElement | null>(null)
  const drawerId = "account-drawer-legacy"

  useEffect(() => setMounted(true), [])
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false)
    }
    if (open) {
      document.body.style.overflow = "hidden"
      window.addEventListener("keydown", onKey)
      setTimeout(() => closeBtnRef.current?.focus(), 0)
    }
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKey)
    }
  }, [open])

  function handleSaveNetwork() {
    try {
      localStorage.setItem("wallet:network", network)
      localStorage.setItem("wallet:connected", "true")
    } catch {}
  }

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
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={drawerId}
        onClick={() => setOpen(true)}
        className="h-9 w-9 rounded-full bg-slate-200 text-slate-700 grid place-items-center hover:bg-slate-300"
      >
        {profile.name?.[0] || "U"}
      </button>

      {mounted &&
        open &&
        createPortal(
          <div
            className="fixed inset-0 z-[100]"
            role="dialog"
            aria-modal="true"
            id={drawerId}
            onClick={() => setOpen(false)}
          >
            <div className="absolute inset-0 bg-black/50" />
            <aside
              className="absolute right-0 top-0 h-full w-full max-w-sm bg-white text-slate-900 shadow-xl ring-1 ring-slate-200 p-4 flex flex-col"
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
                <button
                  ref={closeBtnRef}
                  className="ml-auto rounded-md px-2 py-1 text-slate-600 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-red-500"
                  onClick={() => setOpen(false)}
                  aria-label="Close"
                >
                  ×
                </button>
              </div>

              <div className="mt-4 grid gap-3">
                <div className="flex items-center justify-between rounded-md border border-slate-200 p-2">
                  <span className="text-sm text-slate-600">Wallet Address</span>
                  <span className="text-xs font-mono bg-slate-100 px-2 py-1 rounded">{profile.addressShort}</span>
                </div>

                <div className="rounded-md border border-slate-200 p-2">
                  <div className="text-sm font-medium mb-2">Network</div>
                  <div className="flex items-center gap-2">
                    <select
                      value={network}
                      onChange={(e) => setNetwork(e.target.value)}
                      className="h-9 rounded-md border border-slate-300 bg-white px-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                      aria-label="Select network"
                    >
                      {NETWORKS.map((n) => (
                        <option key={n.id} value={n.id}>
                          {n.label}
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={handleSaveNetwork}
                      className="h-9 rounded-md bg-red-600 px-3 text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500"
                    >
                      Connect
                    </button>
                  </div>
                </div>

                <nav className="grid">
                  <a className="flex items-center justify-between px-2 py-2 rounded hover:bg-slate-50 cursor-pointer">
                    <span>API & Docs</span>
                    <span aria-hidden>↗</span>
                  </a>
                  <a className="flex items-center justify-between px-2 py-2 rounded hover:bg-slate-50 cursor-pointer">
                    <span>Learn About Products</span>
                    <span aria-hidden>→</span>
                  </a>
                  <a href="/settings" className="flex items-center justify-between px-2 py-2 rounded hover:bg-slate-50">
                    <span>Settings</span>
                    <span aria-hidden>→</span>
                  </a>
                </nav>
              </div>

              <div className="mt-auto pt-4 border-t">
                <button type="button" onClick={handleLogout} className="text-left text-red-600 hover:underline">
                  Log out
                </button>
              </div>
            </aside>
          </div>,
          document.body,
        )}
    </>
  )
}
