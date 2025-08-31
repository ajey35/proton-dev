"use client"

import dynamic from 'next/dynamic'
import { Suspense } from 'react'

// Dynamically import the LazorKit provider to prevent SSR issues
const LazorKitProvider = dynamic(
  () => import('@lazorkit/wallet').then(mod => ({ default: mod.LazorkitProvider })),
  { 
    ssr: false,
    loading: () => <div>Loading wallet...</div>
  }
)

export default function ClientProvider({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div>Initializing wallet...</div>}>
      <LazorKitProvider
        rpcUrl="https://api.devnet.solana.com"
        paymasterUrl="https://lazorkit-paymaster.onrender.com"
      >
        {children}
      </LazorKitProvider>
    </Suspense>
  )
}
