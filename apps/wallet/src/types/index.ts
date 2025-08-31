export type Token = {
  symbol: string
  name: string
  logo?: string
  balance: number
  usdPrice: number
}

export type Transaction = {
  id: string
  type: "send" | "receive" | "swap"
  timestamp: number
  amount: number
  token: string
  to?: string
  from?: string
  status: "pending" | "confirmed" | "failed"
}

export type User = {
  id: string
  displayName?: string
  avatarUrl?: string
  accountAddress?: string
}
