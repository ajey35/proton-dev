"use client"

export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`} aria-label="Proton Wallet">
      <div className="relative">
        {/* Main logo circle with gradient */}
        <div className="w-8 h-8 bg-gradient-to-br from-red-500 via-red-600 to-red-700 rounded-full flex items-center justify-center shadow-lg shadow-red-500/25">
          {/* Inner circle */}
          <div className="w-4 h-4 bg-white rounded-full flex items-center justify-center">
            {/* Center dot */}
            <div className="w-2 h-2 bg-gradient-to-br from-red-500 to-red-600 rounded-full"></div>
          </div>
        </div>
        {/* Glow effect */}
        <div className="absolute inset-0 w-8 h-8 bg-gradient-to-br from-red-400 to-red-600 rounded-full blur-sm opacity-30 animate-pulse"></div>
      </div>
      
      {/* Text with enhanced typography */}
      <div className="flex flex-col">
        <span className="text-xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent tracking-tight">
          Proton
        </span>
        <span className="text-xs font-medium text-slate-500 tracking-wider uppercase">
          Wallet
        </span>
      </div>
    </div>
  )
}
