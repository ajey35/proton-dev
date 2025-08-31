"use client"

import useSWR from "swr"
import Link from "next/link"
import { useState, useMemo } from "react"
import type { UserProfile } from "../../types"
import { fetcher } from "../../lib/fetcher"
import { SendDialog } from "../actions/send-dialog"
import { AddFundsDialog } from "../actions/add-funds-dialog"
import { WithdrawDialog } from "../actions/withdraw-dialog"

type Token = {
  symbol: string
  name: string
  icon?: string
  balance: number
  usdPrice: number
}

type WalletJson = {
  user?: { name?: string; address?: string }
  balanceUSD?: number
  tokens?: Array<{ symbol: string; amount: number; usd: number }>
}

export function BalanceCard({ profile }: { profile: UserProfile }) {
  // Load tokens (public/wallet-data/tokens.json) and wallet meta (public/wallet-data/wallet.json)
  const { data: tokens } = useSWR<Token[]>("/wallet-data/tokens.json", fetcher, {
    fallbackData: [
      { symbol: "SOL", name: "Solana", balance: 0, usdPrice: 155.24 },
      { symbol: "USDC", name: "USD Coin", balance: 0, usdPrice: 1 },
    ],
  })
  const { data: walletJson } = useSWR<WalletJson>("/wallet-data/wallet.json", fetcher, {
    fallbackData: { user: { address: "PRTN_demo_addr" } },
  })
  const walletAddress = walletJson?.user?.address || "—"

  const [openSend, setOpenSend] = useState(false)
  const [openAddFunds, setOpenAddFunds] = useState(false)
  const [openWithdraw, setOpenWithdraw] = useState(false)

  // Small safety: compute token list once
  const tokenList = useMemo(() => tokens || [], [tokens])

  return (
    <section className="mx-auto max-w-4xl w-full">
      <div className="proton-card proton-shadow">
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-orange-400 text-black grid place-items-center font-medium">
                  {profile.name?.[0] || "U"}
                </div>
                <h2 className="text-xl sm:text-2xl font-semibold text-pretty">
                  Welcome back, {profile.name.split(" ")[0]}!
                </h2>
              </div>
              <p className="mt-2 text-xs text-white/60">Proton Account Assets</p>
            </div>
            <span className="hidden sm:inline-flex items-center gap-2 chip">
              <span aria-hidden>💳</span> {walletAddress}
            </span>
          </div>

          <div className="mt-4 text-4xl sm:text-5xl font-semibold tracking-tight">
            ${profile.totalUsd.toFixed(2)}{" "}
            <span className="text-white/60 text-xl align-middle">{profile.currency}</span>
          </div>

          <div className="mt-6 grid grid-cols-2 sm:flex sm:flex-wrap gap-3">
            <button className="btn-accent" onClick={() => setOpenSend(true)}>
              Send
            </button>
            <button className="btn-soft" onClick={() => setOpenAddFunds(true)}>
              Add Funds
            </button>
            <button className="btn-soft" onClick={() => setOpenWithdraw(true)}>
              Withdraw
            </button>
            <Link href="/swap" className="btn-soft text-center">
              Swap
            </Link>
          </div>
        </div>
      </div>

      {/* Action dialogs bound to buttons above */}
      <SendDialog open={openSend} onOpenChange={setOpenSend} fromAddress={walletAddress} tokens={tokenList} />
      <AddFundsDialog open={openAddFunds} onOpenChange={setOpenAddFunds} address={walletAddress} />
      <WithdrawDialog
        open={openWithdraw}
        onOpenChange={setOpenWithdraw}
        fromAddress={walletAddress}
        tokens={tokenList}
      />
    </section>
  )
}
