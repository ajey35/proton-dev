"use client"
import { useEffect, useState } from "react"
import ProficiencyPicker from "@/components/shared/proficiency-picker"

type Net = "mainnet" | "testnet" | "devnet"
const NETWORKS: { id: Net; label: string }[] = [
  { id: "mainnet", label: "Mainnet" },
  { id: "testnet", label: "Testnet" },
  { id: "devnet", label: "Devnet" },
]

export default function SettingsPage() {
  const [network, setNetwork] = useState<Net>("devnet")
  const [connected, setConnected] = useState<boolean>(false)

  useEffect(() => {
    const n = (localStorage.getItem("wallet:network") as Net) || "devnet"
    const c = localStorage.getItem("wallet:connected") === "true"
    setNetwork(n)
    setConnected(c)
  }, [])

  function saveNetwork() {
    localStorage.setItem("wallet:network", network)
    localStorage.setItem("wallet:connected", "true")
    setConnected(true)
  }

  function handleLogout() {
    try {
      localStorage.removeItem("proton:user")
      localStorage.removeItem("proton:session")
      localStorage.removeItem("wallet:proficiency")
      localStorage.removeItem("wallet:address")
    } catch {}
    window.location.href = "/"
  }

  return (
    <main className="mx-auto max-w-3xl w-full px-4 py-8">
      <h1 className="text-2xl font-semibold text-slate-900 mb-6">Settings</h1>

      <section className="rounded-xl bg-white ring-1 ring-slate-200 p-4 sm:p-6 mb-6">
        <h2 className="text-lg font-medium text-slate-900">Experience level</h2>
        <p className="text-sm text-slate-600 mb-4">Choose the UI guidance that fits you best.</p>
        <ProficiencyPicker />
      </section>

      <section className="rounded-xl bg-white ring-1 ring-slate-200 p-4 sm:p-6 mb-6">
        <h2 className="text-lg font-medium text-slate-900">Network</h2>
        <p className="text-sm text-slate-600 mb-4">Select and connect to a network. This is mock and local only.</p>
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
          <select
            value={network}
            onChange={(e) => setNetwork(e.target.value as Net)}
            className="h-10 rounded-md border border-slate-300 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
          >
            {NETWORKS.map((n) => (
              <option key={n.id} value={n.id}>
                {n.label}
              </option>
            ))}
          </select>
          <button
            onClick={saveNetwork}
            className="h-10 rounded-md bg-red-600 px-4 text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500"
          >
            {connected ? "Reconnect" : "Connect"}
          </button>
          <span className="text-sm text-slate-600">
            Status:{" "}
            <span className={connected ? "text-green-600 font-medium" : "text-slate-600"}>
              {connected ? "Connected" : "Not connected"}
            </span>
          </span>
        </div>
      </section>

      <section className="rounded-xl bg-white ring-1 ring-slate-200 p-4 sm:p-6">
        <h2 className="text-lg font-medium text-slate-900">Session</h2>
        <button
          onClick={handleLogout}
          className="mt-2 inline-flex h-10 items-center rounded-md bg-red-50 px-4 text-red-700 ring-1 ring-red-200 hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-red-500"
        >
          Log out
        </button>
      </section>
    </main>
  )
}
