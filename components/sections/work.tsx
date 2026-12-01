"use client"

import Link from "next/link"
import { motion, useReducedMotion } from "motion/react"
import { useState, type MouseEvent, type ReactNode } from "react"
import { ArrowUpRight, Languages, Maximize2, Microscope, ShieldAlert, Sparkles, type LucideIcon } from "lucide-react"
import { projects, research, type Project, type Research } from "@/lib/content"
import { Reveal } from "@/components/site/motion-primitives"
import { SectionHeading } from "@/components/sections/section-heading"
import { PopDialog, PopItem, useLastDefined } from "@/components/site/pop-dialog"
import { useTheme } from "@/components/theme-provider"
import BorderGlow from "@/components/reactbits/BorderGlow"
import { TiltPhone } from "@/components/site/tilt-phone"
import GlareHover from "@/components/reactbits/GlareHover"
import { cn } from "@/lib/utils"

const GLOW = ["#1e40af", "#3b82f6", "#93c5fd"]

function ProjectLink({ href, children, primary }: { href: string; children: ReactNode; primary?: boolean }) {
  const external = href.startsWith("http") || href.endsWith(".pdf")
  const cls = cn(
    "group/l inline-flex h-11 items-center gap-1.5 rounded-full px-4 text-sm font-medium transition-[transform,background-color,border-color] duration-200 hover:-translate-y-0.5 active:translate-y-0",
    primary ? "bg-ink text-ink-foreground hover:bg-ink/90" : "border border-border bg-background hover:border-foreground/40",
  )
  const icon = <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover/l:-translate-y-px group-hover/l:translate-x-px" aria-hidden />
  return external ? (
    <a href={href} target="_blank" rel="noreferrer" className={cls}>
      {children}
      {icon}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {children}
      {icon}
    </Link>
  )
}

function StatusChip({ p }: { p: Project }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1", p.live ? "border-live/30 text-live" : "border-border")}>
      {p.live && <span className="live-dot !size-1.5" aria-hidden />}
      {p.status}
    </span>
  )
}

/* ---------- Visuals ---------- */

const emolineScreens = [
  { src: "/emoline/emoline-03-daily-entry.png", alt: "Emoline daily entry: pick a mood and write one sentence", caption: "Daily entry" },
  { src: "/emoline/emoline-04-calendar.png", alt: "Emoline calendar of saved days", caption: "Calendar" },
  { src: "/emoline/emoline-06-insights.png", alt: "Emoline mood insights", caption: "Insights" },
]

function PhoneTilt({ src, alt, caption, w = 150 }: { src: string; alt: string; caption: string; w?: number; delay?: number }) {
  return <TiltPhone src={src} alt={alt} caption={caption} width={w} />
}

function EmolineVisual() {
  return (
    <div className="relative flex h-[320px] items-start justify-center gap-3 overflow-hidden border-t border-border bg-gradient-to-b from-surface-2 to-accent-soft/70 px-4 pt-9 sm:h-[380px] sm:gap-6">
      {emolineScreens.map((s, i) => (
        <div key={s.src} className={cn(i === 1 ? "" : "translate-y-6", i === 2 && "hidden sm:block")}>
          <PhoneTilt {...s} w={i === 1 ? 150 : 140} delay={i * 120} />
        </div>
      ))}
    </div>
  )
}

function ClearanceVisual() {
  const rows = [
    { k: "Restricted scopes need review", v: "tested", c: "text-live border-live/30" },
    { k: "Security assessment required", v: "sourced", c: "text-accent border-accent/30" },
    { k: "Provider review wait", v: "inferred", c: "text-muted-foreground border-border" },
  ]
  return (
    <div className="border-t border-border bg-surface-2 p-5" aria-hidden>
      <div className="rounded-xl border border-border bg-background p-3">
        <p className="font-mono text-[11px] text-muted-foreground">How each claim is labelled · illustrative</p>
        <ul className="mt-2.5 space-y-2">
          {rows.map((r, i) => (
            <motion.li
              key={r.k}
              className="flex items-center justify-between gap-3 text-[13px]"
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.12, type: "spring", stiffness: 380, damping: 28 }}
            >
              <span className="truncate">{r.k}</span>
              <span className={cn("rounded-full border px-2 py-0.5 font-mono text-[10.5px]", r.c)}>{r.v}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function FlowVisual({ steps, active }: { steps: string[]; active: number }) {
  return (
    <div className="border-t border-border bg-surface-2 px-5 py-5" aria-hidden>
      <ol className="flex flex-wrap items-center gap-1.5">
        {steps.map((s, i) => (
          <motion.li
            key={s}
            className="flex items-center gap-1.5"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 + i * 0.07, type: "spring", stiffness: 500, damping: 26 }}
          >
            <span
              className={cn(
                "rounded-full border px-2.5 py-1 font-mono text-[11px] transition-colors duration-300",
                i === active
                  ? "border-ink bg-ink text-ink-foreground"
                  : "border-border bg-background text-muted-foreground group-hover/card:border-accent/40 group-hover/card:text-foreground",
              )}
            >
              {s}
            </span>
            {i < steps.length - 1 && <span className="h-px w-3 bg-border" />}
          </motion.li>
        ))}
      </ol>
    </div>
  )
}

/* ---------- Project card + pop-up ---------- */

function ProjectCard({
  p,
  className,
  visual,
  large,
  details,
  onOpen,
}: {
  p: Project
  className?: string
  visual: ReactNode
  large?: boolean
  details?: boolean
  onOpen: () => void
}) {
  const { resolvedTheme } = useTheme()
  const reduce = useReducedMotion()
  const openFromCard = (e: MouseEvent) => {
    if ((e.target as HTMLElement).closest("a, button, figure")) return
    onOpen()
  }
  return (
    <Reveal as="article" className={cn("h-full min-w-0", className)} aria-labelledby={`p-${p.slug}`}>
      <motion.div
        className="cursor-target group/card h-full cursor-pointer rounded-[22px]"
        data-cursor-label="Quick look"
        whileHover={reduce ? undefined : { y: -6 }}
        transition={{ type: "spring", stiffness: 320, damping: 24 }}
        onClick={openFromCard}
      >
        <BorderGlow
          className="h-full overflow-hidden"
          backgroundColor="var(--surface)"
          lightSurface={resolvedTheme !== "dark"}
          borderRadius={22}
          glowRadius={36}
          glowColor="221 83 55"
          glowIntensity={resolvedTheme === "dark" ? 0.9 : 0.55}
          colors={GLOW}
          edgeSensitivity={26}
          fillOpacity={0.35}
        >
          <div className={cn("relative flex flex-col p-6 sm:p-7", large && "lg:p-9")}>
            <div className="flex items-start justify-between gap-3">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11.5px] text-muted-foreground">
                <StatusChip p={p} />
                <span>{p.kicker}</span>
                {p.year && <span>· {p.year}</span>}
              </div>
              <button
                type="button"
                onClick={onOpen}
                className="grid size-11 shrink-0 place-items-center rounded-full border border-border bg-background text-muted-foreground transition-[transform,color,border-color] duration-200 group-hover/card:rotate-90 group-hover/card:border-accent/50 group-hover/card:text-accent"
                aria-label={`Quick look at ${p.title}`}
              >
                <Maximize2 className="size-4" />
              </button>
            </div>
            <h3
              id={`p-${p.slug}`}
              className={cn(
                "mt-5 font-medium tracking-[-0.03em] transition-colors duration-300 group-hover/card:text-accent",
                large ? "text-[clamp(30px,3.4vw,44px)] leading-[1.02]" : "text-[26px] leading-tight",
              )}
            >
              {p.title}
            </h3>
            <p className={cn("mt-3 text-pretty leading-relaxed text-muted-foreground", large ? "max-w-[30rem] text-[17px]" : "text-[15px]")}>{p.summary}</p>
            {(large || details) && (
              <dl className={cn("mt-6 grid gap-4 text-[14.5px]", large && "sm:grid-cols-2")}>
                <div>
                  <dt className="eyebrow">Decision</dt>
                  <dd className="mt-1.5 leading-relaxed">{p.decision}</dd>
                </div>
                <div>
                  <dt className="eyebrow">Outcome</dt>
                  <dd className="mt-1.5 leading-relaxed">{p.outcome}</dd>
                </div>
              </dl>
            )}
            <div className="mt-6 flex flex-wrap gap-2">
              {p.links.map((l, i) => (
                <ProjectLink key={l.href} href={l.href} primary={i === 0}>
                  {l.label}
                </ProjectLink>
              ))}
            </div>
          </div>
          <div className="mt-auto">{visual}</div>
        </BorderGlow>
      </motion.div>
    </Reveal>
  )
}

function ProjectDialog({ p: current, onClose }: { p: Project | null; onClose: () => void }) {
  const p = useLastDefined(current)
  return (
    <PopDialog
      open={!!current}
      onClose={onClose}
      size="lg"
      eyebrow={p && `${p.kicker}${p.year ? ` · ${p.year}` : ""}`}
      title={p?.title}
    >
      {p && (
        <>
          <PopItem>
            <div className="font-mono text-[11.5px] text-muted-foreground">
              <StatusChip p={p} />
            </div>
            <p className="mt-4 text-pretty text-[19px] leading-relaxed tracking-[-0.01em]">{p.summary}</p>
          </PopItem>
          {p.slug === "emoline" && (
            <PopItem className="mt-6 flex justify-center gap-4 overflow-hidden rounded-2xl bg-gradient-to-b from-surface-2 to-accent-soft/70 px-4 py-6">
              {emolineScreens.map((s, i) => (
                <div key={s.src} className={cn(i === 2 && "hidden sm:block")}>
                  <PhoneTilt {...s} w={130} />
                </div>
              ))}
            </PopItem>
          )}
          <PopItem>
            <dl className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                ["Problem", p.problem],
                ["Decision", p.decision],
                ["Outcome", p.outcome],
              ].map(([k, v]) => (
                <div key={k} className="rounded-2xl border border-border bg-background p-4">
                  <dt className="eyebrow">{k}</dt>
                  <dd className="mt-2 text-[15px] leading-relaxed">{v}</dd>
                </div>
              ))}
            </dl>
          </PopItem>
          <PopItem>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Skills used">
              {p.tags.map((t) => (
                <li key={t} className="rounded-full bg-surface-2 px-3 py-1.5 font-mono text-[11.5px] text-muted-foreground">
                  {t}
                </li>
              ))}
            </ul>
          </PopItem>
          <PopItem className="mt-7 flex flex-wrap gap-2">
            {p.links.map((l, i) => (
              <ProjectLink key={l.href} href={l.href} primary={i === 0}>
                {l.label}
              </ProjectLink>
            ))}
          </PopItem>
        </>
      )}
    </PopDialog>
  )
}

/* ---------- Research cards + pop-up ---------- */

const researchIcons: LucideIcon[] = [Microscope, ShieldAlert, Languages, Sparkles]

function ResearchCard({ r, Icon, index, onOpen }: { r: Research; Icon: LucideIcon; index: number; onOpen: () => void }) {
  const { resolvedTheme } = useTheme()
  const reduce = useReducedMotion()
  return (
    <motion.li
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ delay: index * 0.07, type: "spring", stiffness: 300, damping: 26 }}
      whileHover={reduce ? undefined : { y: -5 }}
      className="h-full"
    >
      <GlareHover
        width="100%"
        height="100%"
        background="var(--surface)"
        borderRadius="20px"
        borderColor="var(--border)"
        glareColor={resolvedTheme === "dark" ? "#93c5fd" : "#3b82f6"}
        glareOpacity={resolvedTheme === "dark" ? 0.35 : 0.22}
        glareSize={45}
        blendMode={resolvedTheme === "dark" ? "screen" : "multiply"}
        className="!grid h-full !place-items-stretch"
      >
        <button type="button" onClick={onOpen} className="group/r flex h-full w-full flex-col p-6 text-left">
          <span className="flex w-full items-center justify-between">
            <span className="grid size-11 place-items-center rounded-xl bg-accent-soft text-accent transition-transform duration-300 group-hover/r:-rotate-6 group-hover/r:scale-110">
              <Icon className="size-5" aria-hidden />
            </span>
            <span className="font-mono text-[12px] text-muted-foreground">{r.year}</span>
          </span>
          <span className="mt-6 block font-mono text-[11.5px] uppercase tracking-[0.04em] text-accent">{r.kind}</span>
          <span className="mt-2 block text-[19px] font-medium leading-snug tracking-[-0.02em]">{r.title}</span>
          <span className="mt-2 line-clamp-2 text-[14.5px] leading-relaxed text-muted-foreground">{r.detail}</span>
          <span className="mt-auto flex items-center gap-1.5 pt-5 text-sm font-medium text-foreground/70 transition-colors group-hover/r:text-accent">
            Open details
            <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover/r:-translate-y-0.5 group-hover/r:translate-x-0.5" aria-hidden />
          </span>
        </button>
      </GlareHover>
    </motion.li>
  )
}

function ResearchDialog({ r: current, Icon: currentIcon, onClose }: { r: Research | null; Icon: LucideIcon | null; onClose: () => void }) {
  const r = useLastDefined(current)
  const Icon = useLastDefined(currentIcon)
  return (
    <PopDialog open={!!current} onClose={onClose} eyebrow={r && `${r.kind} · ${r.year}`} title={r?.title}>
      {r && Icon && (
        <>
          <PopItem>
            <span className="grid size-14 place-items-center rounded-2xl bg-accent-soft text-accent">
              <Icon className="size-6" aria-hidden />
            </span>
          </PopItem>
          <PopItem>
            <p className="mt-6 text-[18px] leading-relaxed">{r.detail}</p>
          </PopItem>
          {r.lesson && (
            <PopItem>
              <div className="mt-6 rounded-2xl border border-accent/25 bg-accent-soft/60 p-5">
                <p className="eyebrow !text-accent">What it taught me as a PM</p>
                <p className="mt-2 text-[16px] leading-relaxed">{r.lesson}</p>
              </div>
            </PopItem>
          )}
          <PopItem>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Methods and tools">
              {r.tags.map((t) => (
                <li key={t} className="rounded-full bg-surface-2 px-3 py-1.5 font-mono text-[11.5px] text-muted-foreground">
                  {t}
                </li>
              ))}
            </ul>
          </PopItem>
        </>
      )}
    </PopDialog>
  )
}

export function Work() {
  const [emoline, clearance, superkalam, talentxo] = projects
  const [openProject, setOpenProject] = useState<Project | null>(null)
  const [openResearch, setOpenResearch] = useState<number | null>(null)

  return (
    <section id="work" className="mx-auto max-w-[1200px] scroll-mt-24 px-5 pt-28 sm:px-8 md:pt-40" aria-labelledby="work-heading">
      <SectionHeading
        id="work-heading"
        index="01"
        label="Selected work"
        title={
          <>
            Two products live, <span className="serif-em">two</span> designed end to end.
          </>
        }
        aside={
          <Link href="/work" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground">
            All case studies <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        }
      />

      <p className="mt-6 flex items-center gap-2 text-[13.5px] text-muted-foreground">
        <Maximize2 className="size-3.5" aria-hidden /> Tap any card for a quick look. Hover the phones to tilt them.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-6 lg:gap-5">
        <ProjectCard p={emoline} large className="lg:col-span-4 lg:row-span-2" visual={<EmolineVisual />} onOpen={() => setOpenProject(emoline)} />
        <ProjectCard p={clearance} details className="lg:col-span-2 lg:row-span-2" visual={<ClearanceVisual />} onOpen={() => setOpenProject(clearance)} />
        <ProjectCard
          p={superkalam}
          className="lg:col-span-3"
          visual={<FlowVisual steps={["Answer", "AI feedback", "Reattempt", "Compare"]} active={2} />}
          onOpen={() => setOpenProject(superkalam)}
        />
        <ProjectCard
          p={talentxo}
          className="lg:col-span-3"
          visual={<FlowVisual steps={["Discover", "Claim", "Outreach", "Validate", "Submit"]} active={1} />}
          onOpen={() => setOpenProject(talentxo)}
        />
      </div>

      <div id="research" className="mt-24 scroll-mt-24">
        <Reveal>
          <p className="eyebrow">Research, AI safety and patents</p>
          <h3 className="mt-4 text-[clamp(26px,3vw,36px)] font-medium tracking-[-0.03em]">
            The technical <span className="serif-em">groundwork.</span>
          </h3>
        </Reveal>
        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {research.map((r, i) => (
            <ResearchCard key={r.title} r={r} Icon={researchIcons[i]} index={i} onOpen={() => setOpenResearch(i)} />
          ))}
        </ul>
      </div>

      <ProjectDialog p={openProject} onClose={() => setOpenProject(null)} />
      <ResearchDialog
        r={openResearch === null ? null : research[openResearch]}
        Icon={openResearch === null ? null : researchIcons[openResearch]}
        onClose={() => setOpenResearch(null)}
      />
    </section>
  )
}
