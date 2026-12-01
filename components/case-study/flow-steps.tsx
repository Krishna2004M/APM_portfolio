"use client"

import { motion, useInView, useReducedMotion } from "motion/react"
import { useEffect, useRef, useState } from "react"
import { CalendarDays, DoorOpen, LogIn, PenLine, Save, Smile, type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

const steps: { label: string; icon: LucideIcon }[] = [
  { label: "Open Emoline", icon: DoorOpen },
  { label: "Sign in", icon: LogIn },
  { label: "Choose today's mood", icon: Smile },
  { label: "Write one memory", icon: PenLine },
  { label: "Save the day", icon: Save },
  { label: "Revisit calendar or insights", icon: CalendarDays },
]

/**
 * The core flow as boxes that pop in, joined by a progress line, with a highlight that walks
 * through the steps like a user moving through the app. Hover a step to take over the highlight.
 */
export function FlowSteps() {
  const ref = useRef<HTMLOListElement>(null)
  const inView = useInView(ref, { margin: "0px 0px -15% 0px" })
  const reduce = useReducedMotion()
  const [active, setActive] = useState(-1)
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    if (!inView || reduce || hovering) return
    const start = window.setTimeout(() => setActive((a) => (a < 0 ? 0 : a)), 900)
    const id = window.setInterval(() => setActive((a) => (a + 1) % steps.length), 1400)
    return () => {
      window.clearTimeout(start)
      window.clearInterval(id)
    }
  }, [inView, reduce, hovering])

  return (
    <div className="relative">
      {/* progress line behind the boxes (desktop) */}
      <div className="absolute inset-x-6 top-[38px] hidden h-px bg-border lg:block" aria-hidden>
        <motion.div
          className="h-full origin-left bg-accent"
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: active < 0 ? 0 : (active + 1) / steps.length } : { scaleX: 0 }}
          transition={{ type: "spring", stiffness: 120, damping: 22 }}
        />
      </div>
      <motion.ol
        ref={ref}
        className="relative grid gap-3 sm:grid-cols-3 lg:grid-cols-6"
        initial="hidden"
        animate={inView ? "show" : "hidden"}
        variants={{ show: { transition: { staggerChildren: reduce ? 0 : 0.08 } } }}
        onPointerLeave={() => setHovering(false)}
      >
        {steps.map((s, i) => {
          const Icon = s.icon
          const on = i === active
          const done = active >= 0 && i < active
          return (
            <motion.li
              key={s.label}
              variants={{
                hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.8 },
                show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 380, damping: 22 } },
              }}
              onPointerEnter={() => {
                setHovering(true)
                setActive(i)
              }}
            >
              <motion.div
                animate={on && !reduce ? { y: -6 } : { y: 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 24 }}
                className={cn(
                  "cursor-target relative h-full rounded-[18px] border p-4 transition-[background-color,border-color,box-shadow,color] duration-300",
                  on
                    ? "border-ink bg-ink text-ink-foreground shadow-[0_16px_30px_-14px_rgba(37,99,235,0.9)]"
                    : done
                      ? "border-accent/45 bg-surface shadow-[inset_0_3px_0_var(--accent)]"
                      : "border-border bg-surface",
                )}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      "grid size-9 place-items-center rounded-[11px] transition-colors duration-300",
                      on ? "bg-white/15 text-white" : "bg-accent-soft text-accent",
                    )}
                    aria-hidden
                  >
                    <Icon className="size-4" />
                  </span>
                  <span className={cn("font-mono text-[11px]", on ? "text-white/80" : "text-accent")}>{String(i + 1).padStart(2, "0")}</span>
                </div>
                <p className="mt-4 text-[14px] font-medium leading-snug">{s.label}</p>
              </motion.div>
            </motion.li>
          )
        })}
      </motion.ol>
    </div>
  )
}
