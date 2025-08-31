"use client"

import { useState, useCallback } from "react"
import { requestVerification } from "../lib/lazor"

export function useVerification() {
  const [isVerified, setVerified] = useState(false)
  const [threshold, setThreshold] = useState<number>(1000)

  const request = useCallback(async (t: number) => {
    setThreshold(t)
    const res = await requestVerification(t)
    setVerified(!!res.verified)
    return res
  }, [])

  return { isVerified, threshold, requestVerification: request }
}
