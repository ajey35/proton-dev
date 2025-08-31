"use client"

import { useState, useCallback } from "react"
import { estimateSwap as sdkEstimate, executeSwap as sdkExecute } from "../lib/lazor"

export function useSwap() {
  const [swapEstimate, setSwapEstimate] = useState<number | null>(null)

  const estimate = useCallback(async (fromToken: string, toToken: string, amount: number) => {
    const res = await sdkEstimate({ fromToken, toToken, amount })
    setSwapEstimate(res.expectedOut)
    return res
  }, [])

  const executeSwap = useCallback(async (fromToken: string, toToken: string, amount: number) => {
    return sdkExecute({ fromToken, toToken, amount })
  }, [])

  return { swapEstimate, executeSwap, estimate }
}
