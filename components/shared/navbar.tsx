"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Logo } from "./logo"
import { Button } from "@/components/ui/button"

export function Navbar() {
  const pathname = usePathname()

  return (
    <header className=" sticky top-0 z-30 w-full border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link href="/" aria-label="Proton Home">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-slate-700 md:flex">
          <Link href="/" className={pathname === "/" ? "text-slate-900 font-medium" : "hover:text-slate-900"}>
            Home
          </Link>
          <Link
            href="/wallet"
            className={pathname === "/wallet" ? "text-slate-900 font-medium" : "hover:text-slate-900"}
          >
            Wallet
          </Link>
          <Link
            href="/wallet-demo"
            className={pathname === "/wallet-demo" ? "text-slate-900 font-medium" : "hover:text-slate-900"}
          >
            Wallet Demo
          </Link>
          <a href="https://docs.lazorkit.com" target="_blank" rel="noreferrer" className="hover:text-slate-900">
            Docs
          </a>
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/wallet-demo">
            <Button className="bg-red-600 hover:bg-red-700">Try Wallet</Button>
          </Link>
        </div>
      </div>
    </header>
  )
}
