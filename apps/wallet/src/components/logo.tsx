export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`} aria-label="Proton Wallet">
      <div className="h-6 w-6 rounded-md bg-[var(--proton-primary)]" />
      <span className="font-semibold tracking-tight">Proton Wallet</span>
    </div>
  )
}
