"use client"

import { useMemo, useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

type Token = {
  symbol: string
  name: string
  balance: number
  usdPrice: number
  icon?: string
}

export function SendDialog({
  open,
  onOpenChange,
  fromAddress,
  tokens,
}: {
  open: boolean
  onOpenChange: (v: boolean) => void
  fromAddress: string
  tokens: Token[]
}) {
  const [symbol, setSymbol] = useState(tokens[0]?.symbol || "SOL")
  const [amount, setAmount] = useState("")
  const [to, setTo] = useState("")
  const [txid, setTxid] = useState<string | null>(null)

  const selected = useMemo(() => tokens.find((t) => t.symbol === symbol), [tokens, symbol])
  const max = selected?.balance ?? 0

  function confirmSend() {
    const id = "0x" + Math.random().toString(16).slice(2, 10)
    setTxid(id)
  }

  function resetClose() {
    setTxid(null)
    setAmount("")
    setTo("")
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Send Tokens</DialogTitle>
          <DialogDescription>Choose an asset, enter an amount, and a recipient address.</DialogDescription>
        </DialogHeader>

        {txid ? (
          <div className="space-y-4">
            <div className="rounded-md border bg-slate-50 p-3 text-sm">
              <div className="font-medium">Sent Successfully</div>
              <div className="mt-1 text-xs text-slate-600">
                Tx ID: <span className="font-mono">{txid}</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid gap-4">
            <div className="grid gap-2">
              <Label>Asset</Label>
              <Select value={symbol} onValueChange={setSymbol}>
                <SelectTrigger>
                  <SelectValue placeholder="Select token" />
                </SelectTrigger>
                <SelectContent>
                  {tokens.map((t) => (
                    <SelectItem key={t.symbol} value={t.symbol}>
                      {t.symbol} · {t.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="text-xs text-slate-500">
                Balance: {max} {symbol}
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="amount">Amount</Label>
              <div className="flex gap-2">
                <Input
                  id="amount"
                  inputMode="decimal"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                />
                <Button variant="secondary" onClick={() => setAmount(String(max))}>
                  Max
                </Button>
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="to">Recipient address</Label>
              <Input id="to" value={to} onChange={(e) => setTo(e.target.value)} placeholder="Enter wallet address" />
            </div>

            <div className="grid gap-1 text-xs text-slate-500">
              <div>
                From: <span className="font-mono">{fromAddress || "—"}</span>
              </div>
            </div>
          </div>
        )}

        <DialogFooter className="gap-2">
          {txid ? (
            <Button onClick={resetClose} className="w-full sm:w-auto">
              Done
            </Button>
          ) : (
            <>
              <Button variant="secondary" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button onClick={confirmSend} disabled={!amount || !to}>
                Send
              </Button>
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
