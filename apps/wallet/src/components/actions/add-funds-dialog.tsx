"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import dynamic from "next/dynamic"

const QRCode = dynamic(() => import("react-qr-code").then((m) => m.default), { ssr: false })

export function AddFundsDialog({
  open,
  onOpenChange,
  address,
}: {
  open: boolean
  onOpenChange: (v: boolean) => void
  address: string
}) {
  const { toast } = useToast()

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(address || "")
      toast({ title: "Address copied", description: "Your public key has been copied." })
    } catch {
      toast({ title: "Copy failed", description: "Select the text and copy manually.", variant: "destructive" })
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add Funds</DialogTitle>
          <DialogDescription>Scan this QR code or copy your public key to deposit assets.</DialogDescription>
        </DialogHeader>

        <div className="grid gap-4">
          <div className="mx-auto rounded-lg bg-white p-3 shadow-sm ring-1 ring-slate-200">
            <QRCode value={address || ""} size={160} />
          </div>
          <div className="rounded-md border bg-slate-50 p-3 text-sm">
            <div className="text-slate-600">Public Key</div>
            <div className="mt-1 font-mono text-xs truncate">{address || "—"}</div>
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button variant="secondary" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          <Button onClick={onCopy}>Copy</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
