"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import { useToast } from "@/hooks/use-toast"

export type ExperienceLevel = "beginner" | "intermediate" | "expert"
const KEY = "proton_experience"

const labels: Record<ExperienceLevel, { title: string; desc: string }> = {
  beginner: { title: "Beginner", desc: "Guided UI, tips, safety checks." },
  intermediate: { title: "Intermediate", desc: "Balanced controls with guardrails." },
  expert: { title: "Expert", desc: "Advanced options, fewer prompts." },
}

export function ProficiencyPicker({
  className,
  compact = false,
}: {
  className?: string
  compact?: boolean
}) {
  const [level, setLevel] = useState<ExperienceLevel>("beginner")
  const { toast } = useToast()

  useEffect(() => {
    const saved = (typeof window !== "undefined" && (localStorage.getItem(KEY) as ExperienceLevel | null)) || null
    if (saved === "beginner" || saved === "intermediate" || saved === "expert") setLevel(saved)
  }, [])

  function update(next: ExperienceLevel) {
    setLevel(next)
    try {
      localStorage.setItem(KEY, next)
      toast({ title: "Preference saved", description: `Experience set to ${labels[next].title}` })
    } catch {}
  }

  return (
    <section className={cn("rounded-xl border bg-card", className)}>
      {!compact && (
        <header className="px-5 pt-5">
          <h3 className="text-sm font-medium">Choose your experience level</h3>
          <p className="mt-1 text-xs text-muted-foreground">You can change this later in Settings.</p>
        </header>
      )}
      <div className={cn("grid gap-3 p-5", compact && "p-4")}>
        {(["beginner", "intermediate", "expert"] as ExperienceLevel[]).map((v) => {
          const active = level === v
          return (
            <button
              key={v}
              type="button"
              aria-pressed={active}
              className={cn(
                "flex items-start justify-between rounded-lg border px-4 py-3 text-left transition",
                active ? "border-primary/60 bg-primary/5" : "hover:bg-muted",
              )}
              onClick={() => update(v)}
            >
              <div>
                <div className="font-medium">{labels[v].title}</div>
                <div className="text-xs text-muted-foreground">{labels[v].desc}</div>
              </div>
              <span
                className={cn(
                  "mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full border",
                  active ? "bg-primary text-primary-foreground" : "bg-background",
                )}
                aria-hidden
              >
                {active ? "✓" : ""}
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}

export default ProficiencyPicker
