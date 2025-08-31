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
      className={`inline-flex rounded-full bg-white/10 p-1 ring-1 ring-white/10 backdrop-blur ${className}`}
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
              active ? "bg-proton-fg text-black" : "text-white/70 hover:text-white"
            }`}
          >
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}
