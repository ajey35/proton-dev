// Refs: https://docs.lazorkit.com , https://github.com/lazor-kit/lazorkit-demo

type Address = string
export type LazorInitOptions = { apiKey?: string }
export type SwapParams = { fromToken: string; toToken: string; amount: number }

const wait = (ms: number) => new Promise((res) => setTimeout(res, ms))

export function initLazor(_opts?: LazorInitOptions) {
  // TODO: Initialize LazorKit client here (e.g., createLazorKit({...}))
  return { ready: true }
}

export async function fetchBalance(_address: Address) {
  // TODO: lazor.balance.get(address)
  await wait(250)
  return {
    usd: 0,
    tokens: [
      { symbol: "SOL", name: "Solana", balance: 0, usdPrice: 145 },
      { symbol: "USDC", name: "USD Coin", balance: 0, usdPrice: 1 },
    ],
  }
}

export async function estimateSwap(params: SwapParams) {
  // TODO: lazor.swap.estimate(params)
  await wait(300)
  const rate = params.fromToken === "SOL" && params.toToken === "USDC" ? 145 : 1 / 145
  return { expectedOut: params.amount * rate, fee: 0.0005, route: ["Jupiter"] }
}

export async function executeSwap(params: SwapParams) {
  // TODO: lazor.swap.execute(params)
  await wait(700)
  return { txId: `tx_${Math.random().toString(36).slice(2)}`, status: "submitted" as const }
}

export async function signInWithGoogle() {
  // TODO: lazor.auth.google()
  await wait(300)
  return { id: "user_demo", displayName: "Proton User" }
}

export async function signInWithPasskey() {
  // TODO: lazor.auth.passkey()
  await wait(300)
  return { id: "user_demo", displayName: "Proton User" }
}

export async function signOut() {
  // TODO: lazor.auth.signOut()
  await wait(150)
  return true
}

export async function requestVerification(thresholdUsd: number) {
  // TODO: lazor.verify.request({ thresholdUsd })
  await wait(400)
  return { verified: thresholdUsd <= 1000 }
}
