import dynamic from "next/dynamic"

const SwapCard = dynamic(() => import("@/components/proton/swap-card").then((m) => m.SwapCard), { ssr: false })

export default function SwapPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <main className="mx-auto max-w-6xl px-4 py-8 space-y-6">
        <a
          href="/"
          className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-800 hover:underline"
        >
          ← Back to Wallet
        </a>
        <SwapCard />
      </main>
    </div>
  )
}
