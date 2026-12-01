"use client"

import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { useRef, useState, type KeyboardEvent } from "react"
import { experience } from "@/lib/content"
import { SectionHeading } from "@/components/sections/section-heading"
import { Reveal } from "@/components/site/motion-primitives"
import { cn } from "@/lib/utils"

function Points({ points }: { points: string[] }) {
  return (
    <ul className="space-y-3">
      {points.map((pt) => (
        <li key={pt} className="flex gap-3 text-[15.5px] leading-relaxed">
          <span className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
          <span>{pt}</span>
        </li>
      ))}
    </ul>
  )
}

export function Experience() {
  const [active, setActive] = useState(0)
  const reduce = useReducedMotion()
  const tabs = useRef<Array<HTMLButtonElement | null>>([])
  const role = experience[active]

  const onKey = (e: KeyboardEvent) => {
    const map: Record<string, number> = {
      ArrowDown: (active + 1) % experience.length,
      ArrowUp: (active - 1 + experience.length) % experience.length,
      Home: 0,
      End: experience.length - 1,
    }
    if (e.key in map) {
      e.preventDefault()
      setActive(map[e.key])
      tabs.current[map[e.key]]?.focus()
    }
  }

  return (
    <section id="experience" className="mx-auto max-w-[1200px] scroll-mt-24 px-5 pt-28 sm:px-8 md:pt-40" aria-labelledby="experience-heading">
      <SectionHeading
        id="experience-heading"
        index="04"
        label="Experience"
        title={
          <>
            Where I&apos;ve <span className="serif-em">practised.</span>
          </>
        }
      />

      {/* Mobile and tablet: everything visible */}
      <ol className="mt-12 border-t border-border lg:hidden">
        {experience.map((r, i) => (
          <Reveal as="li" key={r.org} delay={i * 0.03} className="border-b border-border py-6">
            <p className="font-mono text-[12px] text-muted-foreground">{r.period}</p>
            <h3 className="mt-1.5 text-xl font-medium tracking-[-0.02em]">{r.org}</h3>
            <p className="text-[15px] text-muted-foreground">{r.role}</p>
            <div className="mt-4">
              <Points points={r.points} />
            </div>
          </Reveal>
        ))}
      </ol>

      {/* Desktop: list + detail panel, highlight glides between rows */}
      <Reveal className="mt-12 hidden grid-cols-12 gap-6 lg:grid">
        <div role="tablist" aria-orientation="vertical" aria-label="Roles" className="col-span-5 space-y-1" onKeyDown={onKey}>
          {experience.map((r, i) => (
            <button
              key={r.org}
              ref={(el) => {
                tabs.current[i] = el
              }}
              role="tab"
              id={`tab-${i}`}
              aria-selected={i === active}
              aria-controls="role-panel"
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className="relative flex w-full items-center gap-4 rounded-2xl px-5 py-4 text-left"
            >
              {i === active && (
                <motion.span
                  layoutId="exp-ring"
                  className="absolute inset-0 rounded-2xl border border-border bg-surface shadow-[var(--shadow-card)]"
                  transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }}
                />
              )}
              <span className="relative min-w-0 flex-1">
                <span className={cn("block text-[17px] font-medium tracking-[-0.02em] transition-colors", i === active ? "text-foreground" : "text-foreground/60")}>
                  {r.org}
                </span>
                <span className="block text-[14px] text-muted-foreground">{r.role}</span>
              </span>
              <span className="relative flex items-center gap-2 font-mono text-[12px] text-muted-foreground">
                {r.current && <span className="live-dot" aria-hidden />}
                {r.period}
              </span>
            </button>
          ))}
        </div>

        <div id="role-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="card col-span-7 min-h-[360px] p-8">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={role.org}
              initial={{ opacity: 0, y: reduce ? 0 : 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduce ? 0 : -6 }}
              transition={{ duration: 0.22 }}
            >
              <p className="eyebrow">
                {role.place} · {role.period}
              </p>
              <h3 className="mt-3 text-[30px] font-medium leading-tight tracking-[-0.03em]">{role.role}</h3>
              <p className="text-[17px] text-muted-foreground">{role.org}</p>
              <div className="mt-7">
                <Points points={role.points} />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Reveal>
    </section>
  )
}
