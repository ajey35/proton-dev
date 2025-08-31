import { Navbar } from "@/components/shared/navbar"
import { GoogleButton } from "@/components/auth/google-button"
import { CreateWalletDialog } from "@/components/auth/create-wallet-dialog"
import { ImportKeyDialog } from "@/components/auth/import-key-dialog"
import { Button } from "@/components/ui/button"

export default function LandingPage() {
  return (
    <main className="min-h-dvh bg-white">
      <Navbar />
      <section className="mx-auto grid max-w-5xl gap-8 px-4 py-14 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-pretty text-3xl font-semibold leading-tight text-slate-900 sm:text-4xl">
            Welcome to Proton Wallet
          </h1>
          <p className="mt-3 text-pretty text-slate-600">
            A simple, secure wallet experience. Choose how you want to get started.
          </p>
        </div>

        <div className="mx-auto grid w-full max-w-2xl gap-3 sm:grid-cols-3">
          <GoogleButton />
          <CreateWalletDialog />
          <ImportKeyDialog />
        </div>

        <div className="mx-auto max-w-3xl rounded-xl border bg-slate-50 p-5 text-center">
          <p className="text-sm text-slate-700">
            Prefer a demo? You can continue without sign in and explore a mock wallet.
          </p>
          <div className="mt-3">
            <a href="/wallet">
              <Button variant="outline">Open Demo Wallet</Button>
            </a>
          </div>
        </div>

        <ul className="mx-auto grid w-full max-w-5xl gap-4 sm:grid-cols-3">
          <li className="rounded-lg border bg-white p-5">
            <h3 className="font-medium text-slate-900">Self-custody</h3>
            <p className="mt-1 text-sm text-slate-600">
              Keys are generated on-device. Replace demo flow with your provider.
            </p>
          </li>
          <li className="rounded-lg border bg-white p-5">
            <h3 className="font-medium text-slate-900">Fast onboarding</h3>
            <p className="mt-1 text-sm text-slate-600">Google, create, or import—choose what works best for you.</p>
          </li>
          <li className="rounded-lg border bg-white p-5">
            <h3 className="font-medium text-slate-900">Built to integrate</h3>
            <p className="mt-1 text-sm text-slate-600">Mock data now, wire real APIs later without touching the UI.</p>
          </li>
        </ul>
      </section>
    </main>
  )
}
