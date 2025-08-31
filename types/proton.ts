export type Token = {
  symbol: string
  name: string
  icon: string
  balance: number
  usdPrice: number
}

export type Nft = {
  id: string
  name: string
  image: string
  collection: string
}

export type Activity = {
  id: string
  type: "send" | "receive" | "swap" | "mint"
  timestamp: string
  description: string
  amount: number
  token: string
  usdValue: number
  status: "success" | "pending" | "failed"
}

export type AppLink = {
  id: string
  name: string
  description: string
  url: string
  icon: string
}

export type UserProfile = {
  id: string
  name: string
  email?: string
  handle?: string
  addressShort: string
  avatar?: string
  currency: "USD" | "EUR" | "INR"
  totalUsd: number
}

// Wallet types
export type WalletStatus = "disconnected" | "connecting" | "connected" | "error"
export type WalletError = {
  message: string
  code?: string
}
