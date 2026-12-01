"use client"

import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { useState, type KeyboardEvent } from "react"
import { BarChart3, Bot, Compass, Users, Wrench, type LucideIcon } from "lucide-react"
import { skillProof, skills, tools } from "@/lib/content"
import { SectionHeading } from "@/components/sections/section-heading"
import { Reveal } from "@/components/site/motion-primitives"
import { cn } from "@/lib/utils"

const groupIcons: LucideIcon[] = [Compass, Bot, BarChart3, Users]

/**
 * Skills board: pick a category, the chips pop in, and hovering, focusing or tapping a chip
 * shows where that skill was actually used. Proven skills carry a blue dot.
 */
export function Skills() {
  const reduce = useReducedMotion()
  const [group, setGroup] = useState(0)
  const current = skills[group]
  const firstProven = (g: number) => skills[g].items.find((s) => skillProof[s]) ?? skills[g].items[0]
  const [skill, setSkill] = useState<string>(firstProven(0))

  const pickGroup = (g: number) => {
    setGroup(g)
    setSkill(firstProven(g))
  }

  const onKey = (e: KeyboardEvent) => {
    const next: Record<string, number> = {
      ArrowRight: (group + 1) % skills.length,
      ArrowDown: (group + 1) % skills.length,
      ArrowLeft: (group - 1 + skills.length) % skills.length,
      ArrowUp: (group - 1 + skills.length) % skills.length,
    }
    if (e.key in next) {
      e.preventDefault()
      pickGroup(next[e.key])
      document.getElementById(`skill-tab-${next[e.key]}`)?.focus()
    }
  }

  const proof = skillProof[skill]

  return (
    <section id="skills" className="mx-auto max-w-[1200px] scroll-mt-24 px-5 pt-28 sm:px-8 md:pt-40" aria-labelledby="skills-heading">
      <SectionHeading
        id="skills-heading"
        index="05"
        label="Skills"
        title={
          <>
            The toolkit behind <span className="serif-em">the work.</span>
          </>
        }
        intro="Pick a category, then hover or tap a skill to see where I actually used it."
      />

      <Reveal className="mt-12 grid gap-5 lg:grid-cols-12">
        {/* Categories */}
        <div
          role="tablist"
          aria-label="Skill categories"
          onKeyDown={onKey}
          className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:col-span-4 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0"
        >
          {skills.map((g, i) => {
            const Icon = groupIcons[i]
            const proven = g.items.filter((s) => skillProof[s]).length
            const active = i === group
            return (
              <button
                key={g.group}
                id={`skill-tab-${i}`}
                role="tab"
                aria-selected={active}
                aria-controls="skill-panel"
                tabIndex={active ? 0 : -1}
                onClick={() => pickGroup(i)}
                className="group/g relative flex shrink-0 items-center gap-3 rounded-[16px] px-4 py-3 text-left transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] lg:w-full lg:px-5 lg:py-4"
              >
                {active && (
                  <motion.span
                    layoutId="skill-tab"
                    className="absolute inset-0 rounded-[16px] border border-border bg-surface shadow-[var(--shadow-card)]"
                    transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span
                  className={cn(
                    "relative grid size-10 place-items-center rounded-[12px] transition-[background-color,color,transform] duration-300 group-hover/g:-rotate-6",
                    active ? "bg-ink text-ink-foreground" : "bg-accent-soft text-accent",
                  )}
                  aria-hidden
                >
                  <Icon className="size-[18px]" />
                </span>
                <span className="relative">
                  <span className={cn("block whitespace-nowrap text-[16px] font-medium tracking-[-0.02em]", active ? "text-foreground" : "text-foreground/70")}>
                    {g.group}
                  </span>
                  <span className="block whitespace-nowrap font-mono text-[11.5px] text-muted-foreground">
                    {g.items.length} skills · {proven} proven
                  </span>
                </span>
              </button>
            )
          })}
        </div>

        {/* Chips + proof */}
        <div id="skill-panel" role="tabpanel" aria-labelledby={`skill-tab-${group}`} className="card relative overflow-clip p-6 sm:p-8 lg:col-span-8">
          <div className="pointer-events-none absolute -right-20 -top-24 size-64 rounded-full bg-accent-soft blur-3xl" aria-hidden />
          <div className="relative flex items-center justify-between gap-4">
            <p className="eyebrow">{current.group}</p>
            <p className="flex items-center gap-2 font-mono text-[11.5px] text-muted-foreground">
              <span className="size-2 rounded-full bg-accent" aria-hidden /> used in shipped work
            </p>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.ul
              key={current.group}
              className="relative mt-6 flex min-h-[132px] flex-wrap content-start gap-2.5"
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, transition: { duration: 0.12 } }}
              variants={{ show: { transition: { staggerChildren: reduce ? 0 : 0.045 } } }}
            >
              {current.items.map((s) => {
                const proven = Boolean(skillProof[s])
                const selected = s === skill
                return (
                  <motion.li
                    key={s}
                    variants={{
                      hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.7 },
                      show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 520, damping: 24 } },
                    }}
                  >
                    <motion.button
                      type="button"
                      onPointerEnter={() => setSkill(s)}
                      onFocus={() => setSkill(s)}
                      onClick={() => setSkill(s)}
                      whileHover={reduce ? undefined : { y: -3, scale: 1.04 }}
                      whileTap={reduce ? undefined : { scale: 0.95 }}
                      aria-pressed={selected}
                      className={cn(
                        "inline-flex min-h-11 items-center gap-2 rounded-[12px] border px-4 text-[14.5px] font-medium transition-colors duration-200",
                        selected
                          ? "border-ink bg-ink text-ink-foreground shadow-[0_10px_22px_-12px_rgba(37,99,235,0.9)]"
                          : proven
                            ? "border-accent/35 bg-background text-foreground hover:border-accent"
                            : "border-border bg-background text-foreground/75 hover:border-foreground/30",
                      )}
                    >
                      {proven && <span className={cn("size-1.5 rounded-full", selected ? "bg-ink-foreground" : "bg-accent")} aria-hidden />}
                      {s}
                    </motion.button>
                  </motion.li>
                )
              })}
            </motion.ul>
          </AnimatePresence>

          {/* Proof strip */}
          <div className="relative mt-6 rounded-[16px] border border-dashed border-accent/35 bg-accent-soft/50 px-5 py-4" aria-live="polite">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-accent">Where I used it</p>
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={skill}
                className="mt-1.5 text-[15.5px] font-medium leading-snug"
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6, filter: "blur(4px)", transition: { duration: 0.12 } }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              >
                <span className="text-muted-foreground">{skill}: </span>
                {proof ?? "Part of my core skill set on my CV. Happy to walk you through it."}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </Reveal>

      {/* Tools */}
      <Reveal className="mt-8 flex flex-wrap items-center gap-2">
        <span className="mr-2 flex items-center gap-2 font-mono text-[12px] text-muted-foreground">
          <Wrench className="size-3.5" aria-hidden /> Tools
        </span>
        {tools.map((t, i) => (
          <motion.span
            key={t}
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.025, type: "spring", stiffness: 500, damping: 26 }}
            whileHover={reduce ? undefined : { y: -2 }}
            className="rounded-[10px] border border-border bg-surface px-3 py-1.5 text-[13px] text-foreground/80"
          >
            {t}
          </motion.span>
        ))}
      </Reveal>
    </section>
  )
}
