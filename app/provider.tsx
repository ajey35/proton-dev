"use client"

import { LazorkitProvider } from "@lazorkit/wallet";

export default function Provider({children}: {children: React.ReactNode}){

    return <LazorkitProvider
    rpcUrl="https://api.devnet.solana.com"
    paymasterUrl="https://lazorkit-paymaster.onrender.com">
       {children}
  </LazorkitProvider>
}