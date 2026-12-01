"use client"

import { motion, useInView, useReducedMotion } from "motion/react"
import { useRef } from "react"
import { Star } from "lucide-react"
import { cn } from "@/lib/utils"

const metrics = [
  { k: "Activation", v: "First memory completion", d: "The clearest sign a new user reached the first value moment.", q: "Did they get it?" },
  { k: "Engagement", v: "Weekly active memory creators", d: "More useful than installs: value exists only when people record their days.", q: "Do they use it?" },
  { k: "Retention", v: "D1, D7 and D30 return", d: "Shows whether the light loop becomes a repeated habit.", q: "Do they come back?" },
  { k: "History value", v: "Calendar and memory revisits", d: "Whether accumulated memories become valuable after the first entry.", q: "Does it compound?" },
]

/* Small decorative loops, one per metric. No data, just the shape of the idea. */
function Glyph({ index, play }: { index: number; play: boolean }) {
  const loop = { repeat: Infinity, repeatDelay: 1.2 }
  if (index === 0)
    return (
      <svg viewBox="0 0 40 40" className="size-10" aria-hidden>
        <circle cx="20" cy="20" r="15" fill="none" stroke="currentColor" strokeOpacity=".2" strokeWidth="2.5" />
        <motion.path
          d="M13 20.5l5 5 9-11"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={play ? { pathLength: [0, 1, 1] } : { pathLength: 1 }}
          transition={{ duration: 1.6, times: [0, 0.5, 1], ...loop }}
        />
      </svg>
    )
  if (index === 1)
    return (
      <svg viewBox="0 0 40 40" className="size-10" aria-hidden>
        {[0, 1, 2, 3, 4].map((b) => (
          <motion.rect
            key={b}
            x={6 + b * 6.5}
            width="4"
            rx="2"
            fill="currentColor"
            initial={{ y: 26, height: 8 }}
            animate={play ? { y: [26, 12, 26], height: [8, 22, 8] } : { y: 20, height: 14 }}
            transition={{ duration: 1.4, delay: b * 0.12, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </svg>
    )
  if (index === 2)
    return (
      <div className="flex items-center gap-1.5 font-mono text-[10.5px]" aria-hidden>
        {["D1", "D7", "D30"].map((d, i) => (
          <motion.span
            key={d}
            className="rounded-md border border-accent/40 px-1.5 py-1"
            animate={play ? { backgroundColor: ["rgba(0,0,0,0)", "var(--accent-soft)", "rgba(0,0,0,0)"], scale: [1, 1.12, 1] } : {}}
            transition={{ duration: 1.2, delay: i * 0.4, repeat: Infinity, repeatDelay: 0.8 }}
          >
            {d}
          </motion.span>
        ))}
      </div>
    )
  return (
    <div className="grid grid-cols-5 gap-1" aria-hidden>
      {Array.from({ length: 10 }).map((_, i) => (
        <motion.span
          key={i}
          className="size-2.5 rounded-[3px] bg-current"
          initial={{ opacity: 0.15 }}
          animate={play ? { opacity: [0.15, 1, 1, 0.15] } : { opacity: 0.6 }}
          transition={{ duration: 3, delay: i * 0.12, repeat: Infinity, times: [0, 0.2, 0.8, 1] }}
        />
      ))}
    </div>
  )
}

/** North-star behaviour at the top, connectors that draw down to four input metrics. */
export function MetricTree() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" })
  const live = useInView(ref, { margin: "0px 0px -10% 0px" })
  const reduce = useReducedMotion()
  const play = live && !reduce
  const xs = [12.5, 37.5, 62.5, 87.5]

  return (
    <div ref={ref} className="relative">
      <motion.div
        className="cursor-target relative mx-auto max-w-xl rounded-[20px] border border-accent/35 bg-accent-soft/60 p-5 text-center"
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.95 }}
        animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
      >
        <span className="mx-auto grid size-10 place-items-center rounded-full bg-ink text-ink-foreground" aria-hidden>
          <Star className="size-4" />
        </span>
        <p className="eyebrow mt-3 !text-accent">North-star behaviour</p>
        <p className="mt-1.5 text-[16px] font-medium leading-snug">
          Users build a meaningful personal history by recording memories consistently.
        </p>
        <p className="mt-1 text-[13.5px] text-muted-foreground">Repeated saved entries matter more than downloads. Tracked in PostHog.</p>
      </motion.div>

      {/* Connectors (desktop): stem, a bar that spreads from the centre, four drops */}
      <div className="relative hidden h-14 md:block" aria-hidden>
        <motion.span
          className="absolute left-1/2 top-0 h-1/2 w-px origin-top bg-accent/60"
          initial={{ scaleY: 0 }}
          animate={inView ? { scaleY: 1 } : {}}
          transition={{ duration: 0.3, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
        />
        <motion.span
          className="absolute top-1/2 h-px bg-accent/60"
          style={{ left: "12.5%", right: "12.5%" }}
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.45, delay: 0.55, ease: [0.4, 0, 0.2, 1] }}
        />
        {xs.map((x, i) => (
          <motion.span
            key={x}
            className="absolute top-1/2 h-1/2 w-px origin-top bg-accent/60"
            style={{ left: `${x}%` }}
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 0.25, delay: 0.95 + i * 0.05, ease: [0.4, 0, 0.2, 1] }}
          />
        ))}
      </div>

      <ul className="mt-6 grid gap-4 sm:grid-cols-2 md:mt-0 md:grid-cols-4">
        {metrics.map((m, i) => (
          <motion.li
            key={m.k}
            className="cursor-target group/m card flex flex-col p-5"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 26, scale: 0.92 }}
            animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ delay: 1.1 + i * 0.09, type: "spring", stiffness: 320, damping: 24 }}
            whileHover={reduce ? undefined : { y: -6 }}
          >
            <div className={cn("flex h-10 items-center text-accent")}>
              <Glyph index={i} play={play} />
            </div>
            <p className="eyebrow mt-4">{m.k}</p>
            <p className="mt-1.5 text-[16px] font-medium leading-snug tracking-[-0.01em]">{m.v}</p>
            <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{m.d}</p>
            <p className="mt-auto pt-4 font-mono text-[11.5px] text-accent transition-transform duration-300 group-hover/m:translate-x-1">→ {m.q}</p>
          </motion.li>
        ))}
      </ul>
    </div>
  )
}
