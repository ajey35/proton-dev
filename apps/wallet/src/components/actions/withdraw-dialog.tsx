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

export function WithdrawDialog({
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
  const [done, setDone] = useState(false)

  const selected = useMemo(() => tokens.find((t) => t.symbol === symbol), [tokens, symbol])
  const max = selected?.balance ?? 0

  function confirm() {
    setDone(true)
  }

  function close() {
    setDone(false)
    setAmount("")
    setTo("")
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Withdraw</DialogTitle>
          <DialogDescription>Move funds to an external address. Network fees may apply.</DialogDescription>
        </DialogHeader>

        {done ? (
          <div className="rounded-md border bg-slate-50 p-3 text-sm">
            <div className="font-medium">Withdrawal Submitted</div>
            <div className="text-slate-600 mt-1">Track the status in Activity.</div>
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
              <p className="text-xs text-slate-500">Estimated fee: ~0.0005 SOL</p>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="to">Destination address</Label>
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
          {done ? (
            <Button onClick={close} className="w-full sm:w-auto">
              Done
            </Button>
          ) : (
            <>
              <Button variant="secondary" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button onClick={confirm} disabled={!amount || !to}>
                Withdraw
              </Button>
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
