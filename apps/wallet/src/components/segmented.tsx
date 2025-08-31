"use client"
type Option = { value: string; label: string }
export function Segmented({
  options,
  value,
  onChange,
  className = "",
}: {
  options: Option[]
  value: string
  onChange: (v: string) => void
  className?: string
}) {
  return (
    <div
      role="tablist"
      aria-label="Section switcher"
      className={`inline-flex rounded-full bg-white/80 p-1 shadow-sm ring-1 ring-black/5 backdrop-blur ${className}`}
    >
      {options.map((opt) => {
        const active = opt.value === value
        return (
          <button
            key={opt.value}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            className={`px-4 py-1.5 text-sm rounded-full transition-colors ${
              active ? "bg-[var(--proton-primary)] text-white" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}
