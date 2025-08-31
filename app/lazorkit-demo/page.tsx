"use client"

import { useEffect, useMemo, useState } from "react"
import { LazorkitProvider, useWallet } from "@lazorkit/wallet"
import { Connection, SystemProgram, LAMPORTS_PER_SOL, PublicKey } from "@solana/web3.js"
import * as anchor from "@coral-xyz/anchor"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function LazorKitDemoPage() {
  const rpcUrl = process.env.NEXT_PUBLIC_SOLANA_RPC_URL
  const ipfsUrl = process.env.NEXT_PUBLIC_IPFS_URL
  const paymasterUrl = process.env.NEXT_PUBLIC_PAYMASTER_URL

  if (!rpcUrl || !ipfsUrl || !paymasterUrl) {
    return (
      <main className="mx-auto max-w-xl p-6 space-y-4">
        <h1 className="text-2xl font-semibold">LazorKit Demo</h1>
        <p className="text-slate-600">
          Please add NEXT_PUBLIC_SOLANA_RPC_URL, NEXT_PUBLIC_IPFS_URL, and NEXT_PUBLIC_PAYMASTER_URL to test the live
          demo.
        </p>
      </main>
    )
  }

  return (
    <LazorkitProvider rpcUrl={rpcUrl} ipfsUrl={ipfsUrl} paymasterUrl={paymasterUrl}>
      <DemoInner rpcUrl={rpcUrl} />
    </LazorkitProvider>
  )
}

function DemoInner({ rpcUrl }: { rpcUrl: string }) {
  const [message, setMessage] = useState("")
  const [signature, setSignature] = useState("")
  const [balance, setBalance] = useState(0)

  const {
    smartWalletPubkey,
    isConnected,
    isConnecting,
    isSigning,
    error,
    connect,
    disconnect,
    signTransaction,
    signAndSendTransaction,
  } = useWallet()

  const connection = useMemo(() => new Connection(rpcUrl), [rpcUrl])

  useEffect(() => {
    async function getBalance() {
      if (!smartWalletPubkey) return
      const b = await connection.getBalance(new PublicKey(smartWalletPubkey))
      setBalance(b)
    }
    getBalance()
  }, [connection, smartWalletPubkey])

  async function handleSign() {
    if (!smartWalletPubkey) return
    const ix = new anchor.web3.TransactionInstruction({
      keys: [],
      programId: new anchor.web3.PublicKey("Memo1UhkJRfHyvLMcVucJwxXeuD728EqVDDwQDxFMNo"),
      data: Buffer.from(message, "utf-8"),
    })
    try {
      const sig = await signTransaction(ix)
      setSignature(String(sig))
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error(e)
    }
  }

  async function handleSend() {
    if (!smartWalletPubkey) return
    const ix = SystemProgram.transfer({
      fromPubkey: smartWalletPubkey,
      toPubkey: new PublicKey("MTSLZDJppGh6xUcnrSSbSQE5fgbvCtQ496MqgQTv8c1"),
      lamports: 0.1 * LAMPORTS_PER_SOL,
    })
    try {
      const sig = await signAndSendTransaction(ix)
      setSignature(String(sig))
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error(e)
    }
  }

  return (
    <main className="mx-auto max-w-3xl p-6">
      <Card className="border-slate-200">
        <CardHeader>
          <CardTitle>LazorKit Wallet Demo</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          {!isConnected ? (
            <Button onClick={() => connect()} disabled={isConnecting} className="bg-red-600 hover:bg-red-700">
              {isConnecting ? "Connecting..." : "Connect Wallet"}
            </Button>
          ) : (
            <div className="space-y-4">
              <div className="text-sm">
                <div className="text-slate-600">Smart Wallet</div>
                <div className="font-mono text-xs break-all">{smartWalletPubkey?.toString()}</div>
              </div>
              <div className="text-sm">
                <div className="text-slate-600">Balance</div>
                <div className="font-semibold">{(balance / LAMPORTS_PER_SOL).toFixed(4)} SOL</div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="msg">Memo message</Label>
                <Input
                  id="msg"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hello from Proton"
                />
              </div>
              {signature && (
                <div className="text-sm">
                  <div className="text-slate-600">Last signature</div>
                  <div className="font-mono text-xs break-all">{signature}</div>
                </div>
              )}
              <div className="flex flex-wrap gap-2">
                <Button onClick={handleSign} disabled={isSigning} className="bg-red-600 hover:bg-red-700">
                  {isSigning ? "Signing..." : "Sign Memo"}
                </Button>
                <Button onClick={handleSend} disabled={isSigning} variant="outline">
                  {isSigning ? "Sending..." : "Send 0.1 SOL"}
                </Button>
                <Button variant="ghost" onClick={() => disconnect()}>
                  Disconnect
                </Button>
              </div>
            </div>
          )}
          {error && <p className="text-sm text-red-600">Error: {error.message}</p>}
        </CardContent>
      </Card>
    </main>
  )
}
