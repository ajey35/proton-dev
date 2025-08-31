import SwapCard from "../../components/SwapCard"
import SendCard from "../../components/SendCard"
import { ProficiencyPicker } from "@/components/shared/proficiency-picker"

export default function SettingsPage() {
  return (
    <main className="mx-auto max-w-4xl p-4 md:p-6 space-y-6">
      <header className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Settings & Tools</h2>
        <a href="/wallet" className="text-sm text-slate-600 hover:text-slate-900">
          ← Back to Wallet
        </a>
      </header>

      {/* Experience level is managed here (and only here) */}
      <section className="space-y-3">
        <h3 className="text-sm font-medium">Experience</h3>
        <ProficiencyPicker compact />
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <SwapCard />
        <SendCard />
      </div>
    </main>
  )
}
