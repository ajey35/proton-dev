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
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export function ImportKeyDialog() {
  const [value, setValue] = useState("")
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  function isHex(s: string) {
    return /^[0-9a-fA-F]+$/.test(s)
  }

  function onImport() {
    const cleaned = value.trim().replace(/^0x/, "")
    if (cleaned.length !== 64 || !isHex(cleaned)) {
      setError("Private key must be 64 hex characters (no 0x).")
      return
    }
    try {
      localStorage.setItem("proton_pk", cleaned)
    } catch {}
    router.push("/wallet")
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary" className="w-full md:w-auto">
          Import Private Key
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Import private key</DialogTitle>
          <DialogDescription>Paste your hex key. It remains on this device. Demo only.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-2">
          <Label htmlFor="key">Private key (64 hex chars)</Label>
          <Textarea id="key" value={value} onChange={(e) => setValue(e.target.value)} placeholder="e.g. 7fd3...a2c1" />
          {error ? <p className="text-xs text-red-600">{error}</p> : null}
        </div>
        <DialogFooter>
          <Button onClick={onImport} className="bg-red-600 hover:bg-red-700">
            Continue
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
