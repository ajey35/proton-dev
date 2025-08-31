"use client"

import useSWR from "swr"
import Link from "next/link"
import { useMemo, useEffect, useState } from "react"
import { useWallet } from "../../apps/wallet/src/hooks/useWallet"
import { Button } from "@/components/ui/button"
import { Wallet, Send, Plus, Minus, ArrowLeftRight } from "lucide-react"
import type { UserProfile } from "@/types/proton"
import { fetcher } from "@/lib/fetcher"

type Token = { symbol: string; name: string; icon?: string; balance: number; usdPrice: number }
type WalletJson = { user?: { name?: string; address?: string } }

export function BalanceCard({ profile }: { profile: UserProfile }) {
  const [isMounted, setIsMounted] = useState(false)
  
  useEffect(() => {
    setIsMounted(true)
  }, [])

  // Only use wallet hook when component is mounted on client
  const walletHook = isMounted ? useWallet() : null
  const {
    smartWalletPubkey,
    isConnected,
    balance,
    tokens: walletTokens,
    handleTransfer,
  } = walletHook || {}

  // tokens and wallet meta from mock JSON
  const { data: tokens } = useSWR<Token[]>("/wallet-data/tokens.json", fetcher, {
    fallbackData: [
      { symbol: "SOL", name: "Solana", balance: 0, usdPrice: 155.24 },
      { symbol: "USDC", name: "USD Coin", balance: 0, usdPrice: 1 },
    ],
  })
  const { data: walletJson } = useSWR<WalletJson>("/wallet-data/wallet.json", fetcher, {
    fallbackData: { user: { address: "PRTN_demo_addr" } },
  })
  const address = walletJson?.user?.address ?? "—"
  const tkns = useMemo(() => tokens || [], [tokens])

  const handleSend = async () => {
    if (!isConnected || !smartWalletPubkey || !handleTransfer) {
      alert("Please connect your wallet first")
      return
    }
    
    // For demo purposes, sending to a test address
    const testAddress = "7BeWr6tVa1pYgrEddekYTnQENU22bBw9H8HYJUkbrN71"
    try {
      await handleTransfer(testAddress, 0.1)
      alert("Transfer initiated! Check your wallet for confirmation.")
    } catch (error) {
      alert(`Transfer failed: ${error}`)
    }
  }

  return (
    <section className="mx-auto max-w-4xl w-full">
      <div className="rounded-xl bg-white shadow-sm ring-1 ring-slate-200">
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-orange-500 text-white grid place-items-center font-medium">
                  {profile.name?.[0] || "U"}
                </div>
                <h2 className="text-xl sm:text-2xl font-semibold text-pretty">
                  Welcome back, {profile.name.split(" ")[0]}!
                </h2>
              </div>
              <p className="mt-2 text-xs text-slate-500">
                {isConnected ? "Connected Wallet" : "Proton Account Assets"}
              </p>
            </div>
            <div className="flex items-center gap-2">
              {isConnected ? (
                <span className="hidden sm:inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-3 py-1 text-sm text-green-700">
                  <span aria-hidden>💳</span>
                  {smartWalletPubkey?.toString().slice(0, 8)}...
                </span>
              ) : (
                <span className="hidden sm:inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-sm text-slate-700">
                  <Wallet className="h-4 w-4" />
                  {address}
                </span>
              )}
            </div>
          </div>

          <div className="mt-4 text-4xl sm:text-5xl font-semibold tracking-tight">
            {isConnected ? (
              <>
                {balance?.toFixed(4) || "0.0000"} SOL{" "}
                <span className="text-slate-500 text-xl align-middle">≈ ${((balance || 0) * 100).toFixed(2)}</span>
              </>
            ) : (
              <>
                ${profile.totalUsd.toFixed(2)}{" "}
                <span className="text-slate-500 text-xl align-middle">{profile.currency}</span>
              </>
            )}
          </div>

          {isConnected && walletTokens && walletTokens.length > 0 && (
            <div className="mt-4 p-4 bg-slate-50 rounded-lg border border-slate-200">
              <h3 className="text-sm font-medium text-slate-700 mb-2">Token Balances</h3>
              <div className="space-y-2">
                {walletTokens.map((token) => (
                  <div key={token.symbol} className="flex justify-between text-sm">
                    <span className="text-slate-600">{token.symbol}</span>
                    <span className="font-medium">{token.balance.toFixed(4)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 grid grid-cols-2 sm:flex sm:flex-wrap gap-3">
            <Button
              onClick={handleSend}
              disabled={!isConnected}
              className="rounded-md bg-red-600 text-white px-4 py-2 font-medium hover:bg-red-700 flex items-center gap-2"
            >
              <Send className="h-4 w-4" />
              Send
            </Button>
            <Link
              href="/add-funds"
              className="rounded-md bg-slate-100 text-slate-900 px-4 py-2 font-medium hover:bg-slate-200 text-center flex items-center justify-center gap-2"
            >
              <Plus className="h-4 w-4" />
              Add Funds
            </Link>
            <Link
              href="/withdraw"
              className="rounded-md bg-slate-100 text-slate-900 px-4 py-2 font-medium hover:bg-slate-200 text-center flex items-center justify-center gap-2"
            >
              <Minus className="h-4 w-4" />
              Withdraw
            </Link>
            <Link
              href="/swap"
              className="rounded-md bg-slate-100 text-slate-900 px-4 py-2 font-medium hover:bg-slate-200 text-center flex items-center justify-center gap-2"
            >
              <ArrowLeftRight className="h-4 w-4" />
              Swap
            </Link>
          </div>

          {!isConnected && (
            <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-blue-700">
                Connect your wallet to view real-time balances and perform transactions.
              </p>
            </div>
          )}

          <div className="mt-3 text-xs text-slate-500">
            Demo data loaded from /wallet-data. Tokens: {tkns.length ? tkns.map((t) => t.symbol).join(", ") : "—"}
          </div>
        </div>
      </div>
    </section>
  )
}
