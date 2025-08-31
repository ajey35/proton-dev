"use client"

import { useWallet as useLazorWallet } from '@lazorkit/wallet'
import { SystemProgram, LAMPORTS_PER_SOL, PublicKey } from '@solana/web3.js'
import { useState, useCallback } from 'react'
import type { Token, WalletError } from '../types'

export function useWallet() {
  const {
    // State
    smartWalletPubkey,
    isConnected,
    isLoading,
    error,
    
    // Actions
    connect,
    disconnect,
    signAndSendTransaction,
  } = useLazorWallet()

  const [tokens, setTokens] = useState<Token[]>([])
  const [balance, setBalance] = useState(0)

  const handleConnect = useCallback(async () => {
    try {
      await connect()
    } catch (error) {
      console.error('Connection failed:', error)
    }
  }, [connect])

  const handleDisconnect = useCallback(async () => {
    try {
      await disconnect()
      setTokens([])
      setBalance(0)
    } catch (error) {
      console.error('Disconnection failed:', error)
    }
  }, [disconnect])

  const handleTransfer = useCallback(async (toAddress: string, amount: number) => {
    if (!smartWalletPubkey) return

    try {
      const instruction = SystemProgram.transfer({
        fromPubkey: smartWalletPubkey,
        toPubkey: new PublicKey(toAddress),
        lamports: LAMPORTS_PER_SOL * amount,
      })

      const signature = await signAndSendTransaction(instruction)
      console.log('Transfer completed:', signature)
      return signature
    } catch (error) {
      console.error('Transfer failed:', error)
      throw error
    }
  }, [smartWalletPubkey, signAndSendTransaction])

  const getBalance = useCallback(async () => balance, [balance])

  return {
    // State
    smartWalletPubkey,
    isConnected,
    isLoading,
    error: error as WalletError | null,
    balance,
    tokens,
    
    // Actions
    connect: handleConnect,
    disconnect: handleDisconnect,
    signAndSendTransaction,
    handleTransfer,
    getBalance,
  }
}
