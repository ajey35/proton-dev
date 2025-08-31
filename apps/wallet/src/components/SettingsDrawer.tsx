"use client"

import { useState } from "react"
import { useAuth } from "../hooks/useAuth"
import { useVerification } from "../hooks/useVerification"

export default function SettingsDrawer() {
  const [open, setOpen] = useState(false)
  const [privKey, setPrivKey] = useState("")
  const [threshold, setThreshold] = useState(1000)
  const { user, signInGoogle, signInPasskey, signOut } = useAuth()
  const { isVerified, requestVerification } = useVerification()

  return (
    <>
      <button onClick={() => setOpen(true)} className="btn-soft">
        Settings
      </button>

      {open && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} />
          <aside className="absolute right-0 top-0 h-full w-[90%] max-w-md bg-proton-bg border-l border-white/10 p-5 overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Proton Settings</h3>
              <button className="btn-soft" onClick={() => setOpen(false)}>
                Close
              </button>
            </div>

            <div className="divider mt-4" />

            <section className="mt-4 grid gap-3">
              <h4 className="text-sm font-medium">Account</h4>
              {!user ? (
                <div className="grid grid-cols-2 gap-3">
                  <button className="btn-accent" onClick={signInGoogle}>
                    Sign in with Google
                  </button>
                  <button className="btn-soft" onClick={signInPasskey}>
                    Sign in with Passkey
                  </button>
                </div>
              ) : (
                <div className="flex items-center justify-between">
                  <div className="text-sm">Signed in as {user.displayName ?? user.id}</div>
                  <button className="btn-soft" onClick={signOut}>
                    Log out
                  </button>
                </div>
              )}
            </section>

            <section className="mt-6 grid gap-3">
              <h4 className="text-sm font-medium">Keys</h4>
              <textarea
                className="textarea-soft min-h-[120px]"
                placeholder="Paste your private key (WIF/hex)"
                value={privKey}
                onChange={(e) => setPrivKey(e.target.value)}
              />
              <div className="flex gap-3">
                <button className="btn-accent">Import Key</button>
                <button className="btn-soft">Export Key</button>
              </div>
            </section>

            <section className="mt-6 grid gap-3">
              <h4 className="text-sm font-medium">Whale Threshold & Verification</h4>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  className="input-soft w-32"
                  value={threshold}
                  onChange={(e) => setThreshold(Number(e.target.value))}
                />
                <button className="btn-accent" onClick={() => requestVerification(threshold)}>
                  Request Verification
                </button>
              </div>
              <div className="text-xs text-white/60">Status: {isVerified ? "Verified" : "Unverified"}</div>
            </section>

            <section className="mt-6 grid gap-3">
              <h4 className="text-sm font-medium">DigiLocker</h4>
              <div className="flex gap-3">
                <button className="btn-soft">Link DigiLocker</button>
                <button className="btn-soft">View Documents</button>
              </div>
            </section>
          </aside>
        </div>
      )}
    </>
  )
}
