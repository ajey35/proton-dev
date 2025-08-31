"use client"

import { useState, useCallback } from "react"
import type { User } from "../types"
import { signInWithGoogle, signInWithPasskey, signOut as sdkSignOut } from "../lib/lazor"

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)

  const signInGoogle = useCallback(async () => {
    const u = await signInWithGoogle()
    setUser({ id: u.id, displayName: u.displayName })
    return u
  }, [])

  const signInPasskey = useCallback(async () => {
    const u = await signInWithPasskey()
    setUser({ id: u.id, displayName: u.displayName })
    return u
  }, [])

  const signOut = useCallback(async () => {
    await sdkSignOut()
    setUser(null)
  }, [])

  return { user, signInGoogle, signInPasskey, signOut }
}
