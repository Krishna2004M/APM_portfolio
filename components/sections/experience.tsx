"use client"

import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { useRef, useState, type KeyboardEvent } from "react"
import { Briefcase, GraduationCap, Rocket, ShieldCheck, Sparkles, type LucideIcon } from "lucide-react"
import { experience, type Role } from "@/lib/content"
import { SectionHeading } from "@/components/sections/section-heading"
import { Reveal } from "@/components/site/motion-primitives"
import { cn } from "@/lib/utils"

const roleIcons: LucideIcon[] = [Briefcase, Rocket, ShieldCheck, Sparkles, GraduationCap]

const list = {
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.12 } },
}
const item = {
  hidden: { opacity: 0, y: 14, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring" as const, stiffness: 420, damping: 30 } },
}

function Points({ points }: { points: string[] }) {
  return (
    <motion.ul className="space-y-3" variants={list} initial="hidden" animate="show">
      {points.map((pt) => (
        <motion.li key={pt} variants={item} className="flex gap-3 text-[15.5px] leading-relaxed">
          <span className="mt-[0.55em] grid size-2 shrink-0 place-items-center" aria-hidden>
            <span className="size-1.5 rounded-full bg-accent" />
          </span>
          <span>{pt}</span>
        </motion.li>
      ))}
    </motion.ul>
  )
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <motion.ul className="flex flex-wrap gap-2" variants={list} initial="hidden" animate="show" aria-label="Skills used">
      {tags.map((t) => (
        <motion.li
          key={t}
          variants={{ hidden: { opacity: 0, scale: 0.6 }, show: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 520, damping: 22 } } }}
          whileHover={{ y: -2 }}
          className="rounded-full border border-border bg-background px-3 py-1.5 font-mono text-[11.5px] text-muted-foreground transition-colors hover:border-accent/40 hover:text-foreground"
        >
          {t}
        </motion.li>
      ))}
    </motion.ul>
  )
}

function RolePanel({ role, index }: { role: Role; index: number }) {
  const Icon = roleIcons[index] ?? Briefcase
  return (
    <>
      <div className="flex items-start justify-between gap-4">
        <div>
          <motion.p className="eyebrow" initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.25 }}>
            {role.place} · {role.period}
          </motion.p>
          <motion.h3
            className="mt-3 text-[30px] font-medium leading-tight tracking-[-0.03em]"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 380, damping: 30, delay: 0.04 }}
          >
            {role.role}
          </motion.h3>
          <p className="text-[17px] text-muted-foreground">{role.org}</p>
        </div>
        <motion.span
          className="relative grid size-14 shrink-0 place-items-center rounded-2xl bg-accent-soft text-accent"
          initial={{ scale: 0.4, rotate: -30, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 420, damping: 18 }}
          aria-hidden
        >
          <Icon className="size-6" />
          {role.current && <span className="live-dot absolute -right-1 -top-1 ring-4 ring-surface" />}
        </motion.span>
      </div>
      {role.current && (
        <motion.p
          className="mt-4 inline-flex items-center gap-2 rounded-full border border-live/30 bg-live/5 px-3 py-1 font-mono text-[11.5px] text-live"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 500, damping: 24, delay: 0.1 }}
        >
          <span className="live-dot !size-1.5" aria-hidden /> Current role
        </motion.p>
      )}
      <div className="mt-7">
        <Points points={role.points} />
      </div>
      <div className="mt-7 border-t border-border pt-6">
        <Tags tags={role.tags} />
      </div>
    </>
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

      {/* Mobile and tablet: every role visible, each card pops in */}
      <ol className="mt-12 space-y-4 lg:hidden">
        {experience.map((r, i) => {
          const Icon = roleIcons[i] ?? Briefcase
          return (
            <motion.li
              key={r.org}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ type: "spring", stiffness: 280, damping: 26 }}
              className="card p-5"
            >
              <div className="flex items-center gap-3">
                <span className="relative grid size-10 place-items-center rounded-xl bg-accent-soft text-accent" aria-hidden>
                  <Icon className="size-4" />
                  {r.current && <span className="live-dot absolute -right-1 -top-1 ring-2 ring-surface" />}
                </span>
                <div>
                  <p className="font-mono text-[12px] text-muted-foreground">{r.period}</p>
                  <h3 className="text-lg font-medium tracking-[-0.02em]">{r.org}</h3>
                </div>
              </div>
              <p className="mt-3 text-[15px] font-medium">{r.role}</p>
              <ul className="mt-3 space-y-2.5">
                {r.points.map((pt) => (
                  <li key={pt} className="flex gap-3 text-[15px] leading-relaxed">
                    <span className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Skills used">
                {r.tags.map((t) => (
                  <li key={t} className="rounded-full bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
                    {t}
                  </li>
                ))}
              </ul>
            </motion.li>
          )
        })}
      </ol>

      {/* Desktop: list + detail panel, highlight glides between rows, panel content cascades in */}
      <Reveal className="mt-12 hidden grid-cols-12 gap-6 lg:grid">
        <div className="relative col-span-5">
          <div className="absolute bottom-4 left-0 top-4 w-px bg-border" aria-hidden>
            <motion.div
              className="w-full origin-top bg-ink"
              animate={{ height: `${((active + 1) / experience.length) * 100}%` }}
              transition={{ type: "spring", stiffness: 200, damping: 30 }}
            />
          </div>
          <div role="tablist" aria-orientation="vertical" aria-label="Roles" className="space-y-1 pl-4" onKeyDown={onKey}>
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
                className="group/t relative flex w-full items-center gap-4 rounded-2xl px-5 py-4 text-left"
              >
                {i === active && (
                  <motion.span
                    layoutId="exp-ring"
                    className="absolute inset-0 rounded-2xl border border-border bg-surface shadow-[var(--shadow-card)]"
                    transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }}
                  />
                )}
                <span className="relative min-w-0 flex-1">
                  <span
                    className={cn(
                      "block text-[17px] font-medium tracking-[-0.02em] transition-[color,transform] duration-300",
                      i === active ? "text-foreground" : "text-foreground/60 group-hover/t:translate-x-1 group-hover/t:text-foreground",
                    )}
                  >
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
        </div>

        <div id="role-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="card relative col-span-7 min-h-[440px] overflow-hidden p-8">
          <div className="pointer-events-none absolute -right-24 -top-24 size-64 rounded-full bg-accent-soft blur-3xl" aria-hidden />
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={role.org}
              className="relative"
              initial={{ opacity: 0, y: reduce ? 0 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduce ? 0 : -8, transition: { duration: 0.14 } }}
              transition={{ duration: 0.25 }}
            >
              <RolePanel role={role} index={active} />
            </motion.div>
          </AnimatePresence>
        </div>
      </Reveal>
    </section>
  )
}
