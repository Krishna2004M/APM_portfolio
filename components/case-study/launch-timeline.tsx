"use client"

import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "motion/react"
import { useRef, useState } from "react"
import { FileText, FlaskConical, Hammer, RefreshCw, Rocket, Route, type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

const stages: { k: string; v: string; icon: LucideIcon }[] = [
  { k: "PRD", v: "Defined the problem, user need, scope and core requirements.", icon: FileText },
  { k: "Flow", v: "Mapped onboarding, daily entry, saved state, calendar, insights and settings.", icon: Route },
  { k: "Build", v: "Chose React Native, Expo and Supabase, and directed the build to a live backend.", icon: Hammer },
  { k: "Closed test", v: "Ran a 15-day Google Play closed test with 12 testers.", icon: FlaskConical },
  { k: "Launch", v: "Released the first production version publicly on Google Play.", icon: Rocket },
  { k: "Iterate", v: "Used PostHog signals and user feedback to ship a post-launch update.", icon: RefreshCw },
]

/**
 * Scroll-driven timeline: as the reader scrolls, a big stage word swaps on the left,
 * the rail fills and each step lights up in turn.
 */
export function LaunchTimeline() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const [active, setActive] = useState(reduce ? stages.length - 1 : 0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.55"] })
  const fill = useSpring(scrollYProgress, { stiffness: 140, damping: 26 })

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (reduce) return
    const i = Math.min(stages.length - 1, Math.max(0, Math.floor(v * stages.length)))
    setActive((prev) => (prev === i ? prev : i))
  })

  const Current = stages[active].icon

  return (
    <div ref={ref} className="grid gap-8 md:grid-cols-[minmax(0,15rem)_1fr] md:gap-12">
      {/* Big stage word, sticky while the steps scroll past */}
      <div className="hidden md:block">
        <div className="sticky top-32">
          <p className="font-mono text-[12px] text-muted-foreground">
            Stage {String(active + 1).padStart(2, "0")} / {String(stages.length).padStart(2, "0")}
          </p>
          <div className="relative mt-3 h-[7.5rem] overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={stages[active].k}
                className="absolute inset-0"
                initial={reduce ? { opacity: 0 } : { y: "100%", opacity: 0, rotate: 4 }}
                animate={{ y: "0%", opacity: 1, rotate: 0 }}
                exit={reduce ? { opacity: 0 } : { y: "-100%", opacity: 0, rotate: -4 }}
                transition={{ type: "spring", stiffness: 260, damping: 26 }}
              >
                <span className="grid size-12 place-items-center rounded-[14px] bg-ink text-ink-foreground shadow-[0_14px_28px_-14px_rgba(37,99,235,0.9)]" aria-hidden>
                  <Current className="size-5" />
                </span>
                <p className="mt-3 text-[clamp(30px,3.4vw,42px)] font-medium leading-none tracking-[-0.04em]">{stages[active].k}</p>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="mt-4 flex gap-1.5" aria-hidden>
            {stages.map((s, i) => (
              <span key={s.k} className={cn("h-1.5 rounded-full transition-all duration-300", i === active ? "w-7 bg-ink" : i < active ? "w-3 bg-accent/60" : "w-3 bg-border")} />
            ))}
          </div>
        </div>
      </div>

      {/* Steps with a rail that fills on scroll */}
      <ol className="relative pl-9">
        <span className="absolute bottom-3 left-[11px] top-3 w-[2px] rounded-full bg-border" aria-hidden />
        <motion.span
          className="absolute left-[11px] top-3 w-[2px] origin-top rounded-full bg-gradient-to-b from-accent to-ink"
          style={{ height: "calc(100% - 1.5rem)", scaleY: reduce ? 1 : fill }}
          aria-hidden
        />
        {stages.map((s, i) => {
          const reached = i <= active
          const on = i === active
          const Icon = s.icon
          return (
            <li key={s.k} className="relative py-7 first:pt-1 last:pb-1">
              <motion.span
                className={cn(
                  "absolute -left-9 top-7 grid size-6 place-items-center rounded-full border-2 transition-colors duration-300 [li:first-child_&]:top-1",
                  reached ? "border-ink bg-ink text-ink-foreground" : "border-border bg-background text-muted-foreground",
                )}
                animate={on && !reduce ? { scale: [1, 1.35, 1] } : { scale: 1 }}
                transition={{ duration: 0.45 }}
                aria-hidden
              >
                <Icon className="size-3" />
              </motion.span>
              <motion.div
                className="cursor-target rounded-[14px] px-3 py-2 -mx-3 -my-2"
                animate={{ opacity: reached ? 1 : 0.45, x: on && !reduce ? 6 : 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 26 }}
              >
                <p className="flex items-center gap-2 font-medium">
                  <span className="font-mono text-[11px] text-accent">{String(i + 1).padStart(2, "0")}</span>
                  {s.k}
                  {on && (
                    <motion.span
                      layoutId="stage-now"
                      className="rounded-full bg-accent-soft px-2 py-0.5 font-mono text-[10.5px] text-accent"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    >
                      now reading
                    </motion.span>
                  )}
                </p>
                <p className="mt-1 text-[15.5px] text-muted-foreground">{s.v}</p>
              </motion.div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
