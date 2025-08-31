'use client';

import { useWallet } from '@/apps/wallet/src/hooks/useWallet';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Wallet, Loader2, Send, X, Copy, CheckCircle } from 'lucide-react';
import { useState } from 'react';

export default function WalletDemo() {
  const {
    smartWalletPubkey,
    isConnected,
    isLoading,
    error,
    connect,
    disconnect,
    handleTransfer,
  } = useWallet()

  const [copied, setCopied] = useState(false)
  const [transferAmount, setTransferAmount] = useState('0.1')
  const [transferAddress, setTransferAddress] = useState('7BeWr6tVa1pYgrEddekYTnQENU22bBw9H8HYJUkbrN71')
  const [transferStatus, setTransferStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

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

  const copyAddress = () => {
    if (smartWalletPubkey) {
      navigator.clipboard.writeText(smartWalletPubkey.toString())
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleTransfer2 = async () => {
    if (!isConnected || !smartWalletPubkey) {
      alert("Please connect your wallet first")
      return
    }
    
    setTransferStatus('loading')
    try {
      const amount = parseFloat(transferAmount)
      if (isNaN(amount) || amount <= 0) {
        throw new Error('Invalid amount')
      }
      
      await handleTransfer(transferAddress, amount)
      setTransferStatus('success')
      setTimeout(() => setTransferStatus('idle'), 3000)
    } catch (error) {
      console.error('Transfer failed:', error)
      setTransferStatus('error')
      setTimeout(() => setTransferStatus('idle'), 3000)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">LazorKit Wallet Demo</h1>
          <p className="text-gray-600">Connect your wallet and test transactions</p>
        </div>

        {/* Connection Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wallet className="h-5 w-5" />
              Wallet Connection
            </CardTitle>
            <CardDescription>
              Connect your LazorKit wallet to get started
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {!isConnected ? (
              <Button 
                onClick={handleConnect} 
                disabled={isLoading}
                className="w-full"
                size="lg"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    Connecting...
                  </>
                ) : (
                  <>
                    <Wallet className="h-4 w-4 mr-2" />
                    Connect Wallet
                  </>
                )}
              </Button>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="text-green-800 font-medium">Wallet Connected</span>
                  </div>
                  <Button variant="outline" size="sm" onClick={handleDisconnect}>
                    <X className="h-4 w-4 mr-2" />
                    Disconnect
                  </Button>
                </div>
                
                <div className="p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Wallet Address:</span>
                    <Button variant="ghost" size="sm" onClick={copyAddress}>
                      {copied ? (
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                  <p className="font-mono text-sm mt-1 break-all">
                    {smartWalletPubkey?.toString()}
                  </p>
                </div>
              </div>
            )}
            
            {error && (
              <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                <p className="text-red-800 text-sm">Error: {error.message}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Transfer Demo */}
        {isConnected && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Send className="h-5 w-5" />
                Transfer Demo
              </CardTitle>
              <CardDescription>
                Send SOL to a test address (Devnet)
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Amount (SOL)
                  </label>
                  <input
                    type="number"
                    value={transferAmount}
                    onChange={(e) => setTransferAmount(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="0.1"
                    step="0.01"
                    min="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    To Address
                  </label>
                  <input
                    type="text"
                    value={transferAddress}
                    onChange={(e) => setTransferAddress(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter Solana address"
                  />
                </div>
              </div>
              
              <Button 
                onClick={handleTransfer2}
                disabled={transferStatus === 'loading'}
                className="w-full"
                size="lg"
              >
                {transferStatus === 'loading' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    Processing Transfer...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 mr-2" />
                    Send Transaction
                  </>
                )}
              </Button>

              {transferStatus === 'success' && (
                <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                  <p className="text-green-800 text-sm">Transfer initiated successfully! Check your wallet for confirmation.</p>
                </div>
              )}

              {transferStatus === 'error' && (
                <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                  <p className="text-red-800 text-sm">Transfer failed. Please check the console for details.</p>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Instructions */}
        <Card>
          <CardHeader>
            <CardTitle>How to Use</CardTitle>
            <CardDescription>
              Step-by-step guide to test the wallet
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium">1</div>
              <div>
                <p className="font-medium">Connect Your Wallet</p>
                <p className="text-sm text-gray-600">Click "Connect Wallet" to establish a connection with LazorKit</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium">2</div>
              <div>
                <p className="font-medium">View Wallet Info</p>
                <p className="text-sm text-gray-600">Once connected, you'll see your wallet address and can copy it</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium">3</div>
              <div>
                <p className="font-medium">Test Transactions</p>
                <p className="text-sm text-gray-600">Use the transfer demo to send SOL to a test address (Devnet)</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium">4</div>
              <div>
                <p className="font-medium">Monitor Activity</p>
                <p className="text-sm text-gray-600">Check your wallet app for transaction confirmations</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
