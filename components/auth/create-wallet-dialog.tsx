"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

function randomHex(bytes = 32) {
  const arr = new Uint8Array(bytes)
  crypto.getRandomValues(arr)
  return Array.from(arr, (b) => b.toString(16).padStart(2, "0")).join("")
}

export function CreateWalletDialog() {
  const [pk, setPk] = useState<string>("")
  const [open, setOpen] = useState(false)
  const router = useRouter()

  function generate() {
    setPk(randomHex(32))
  }

  function saveAndContinue() {
    try {
      localStorage.setItem("proton_pk", pk)
    } catch {}
    router.push("/wallet")
  }

  const addressPreview = pk ? `PRTN_${pk.slice(0, 4)}…${pk.slice(-4)}` : ""

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="w-full md:w-auto bg-red-600 hover:bg-red-700">Create New Wallet</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create new wallet</DialogTitle>
          <DialogDescription>
            Demo only. Keys stay on this device. Replace with a secure flow before prod.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-3 py-1">
          <div className="grid gap-2">
            <Label htmlFor="pk">Private key (hex)</Label>
            <Input id="pk" value={pk} readOnly />
            <p className="text-xs text-slate-600">Address preview: {addressPreview || "–"}</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={generate}>
              Generate
            </Button>
            <Button
              variant="ghost"
              onClick={() => {
                if (pk) navigator.clipboard.writeText(pk)
              }}
              disabled={!pk}
            >
              Copy
            </Button>
          </div>
          <p className="text-xs text-slate-600">
            We never send your key to a server. For production, integrate your KMS or custodial provider.
          </p>
        </div>

        <DialogFooter>
          <Button onClick={saveAndContinue} disabled={!pk} className="bg-red-600 hover:bg-red-700">
            Continue
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
