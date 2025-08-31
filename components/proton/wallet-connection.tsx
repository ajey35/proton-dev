"use client"

import { useWallet } from '../../apps/wallet/src/hooks/useWallet'
import { Button } from '@/components/ui/button'
import { Wallet, Loader2, X } from 'lucide-react'
import { useEffect, useState } from 'react'

export function WalletConnection() {
  const [isMounted, setIsMounted] = useState(false)
  
  useEffect(() => {
    setIsMounted(true)
  }, [])

  // Don't render anything until component is mounted on client
  if (!isMounted) {
    return (
      <Button variant="outline" disabled className="flex items-center gap-2">
        <Loader2 className="h-4 w-4 animate-spin" />
        Loading...
      </Button>
    )
  }

  try {
    const {
      smartWalletPubkey,
      isConnected,
      isLoading,
      error,
      connect,
      disconnect,
    } = useWallet()

    const handleConnect = async () => {
      try {
        await connect()
      } catch (error) {
        console.error('Connection failed:', error)
      }
    }

    const handleDisconnect = async () => {
      try {
        await disconnect()
      } catch (error) {
        console.error('Disconnection failed:', error)
      }
    }

    if (isLoading) {
      return (
        <Button variant="outline" disabled className="flex items-center gap-2">
          <Loader2 className="h-4 w-4 animate-spin" />
          Connecting...
        </Button>
      )
    }

    if (isConnected && smartWalletPubkey) {
      return (
        <div className="flex items-center gap-2">
          <span className="hidden sm:flex items-center rounded-full border bg-green-50 px-3 py-1 text-sm text-green-700">
            <span className="mr-2 h-2 w-2 rounded-full bg-green-500" aria-hidden />
            {smartWalletPubkey.toString().slice(0, 8)}...
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={handleDisconnect}
            className="flex items-center gap-2"
          >
            <X className="h-4 w-4" />
            Disconnect
          </Button>
        </div>
      )
    }

    return (
      <Button onClick={handleConnect} className="flex items-center gap-2">
        <Wallet className="h-4 w-4" />
        Connect Wallet
      </Button>
    )
  } catch (error) {
    console.error('Wallet connection error:', error)
    return (
      <Button variant="outline" disabled className="flex items-center gap-2">
        <Wallet className="h-4 w-4" />
        Wallet Error
      </Button>
    )
  }
}
