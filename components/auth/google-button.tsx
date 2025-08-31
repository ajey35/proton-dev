"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"

export function GoogleButton() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  async function onClick() {
    setLoading(true)
    // Simulate auth; in production, connect your provider (e.g., LazorKit, Auth.js)
    await new Promise((r) => setTimeout(r, 800))
    router.push("/wallet")
  }

  return (
    <Button onClick={onClick} disabled={loading} variant="outline" className="w-full md:w-auto bg-transparent">
      {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      Continue with Google
    </Button>
  )
}
