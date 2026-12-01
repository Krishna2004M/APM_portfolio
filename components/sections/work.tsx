"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import type { ReactNode } from "react"
import { projects, research, type Project } from "@/lib/content"
import { Reveal, spotlightHandler } from "@/components/site/motion-primitives"
import { SectionHeading } from "@/components/sections/section-heading"
import { cn } from "@/lib/utils"

function ProjectLink({ href, children, primary }: { href: string; children: ReactNode; primary?: boolean }) {
  const external = href.startsWith("http") || href.endsWith(".pdf")
  const cls = cn(
    "group/l inline-flex h-11 items-center gap-1.5 rounded-full px-4 text-sm font-medium transition-colors",
    primary ? "bg-ink text-ink-foreground hover:bg-ink/90" : "border border-border hover:border-foreground/40",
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

function Meta({ p }: { p: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11.5px] text-muted-foreground">
      <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1", p.live ? "border-live/30 text-live" : "border-border")}>
        {p.live && <span className="size-1.5 rounded-full bg-live" aria-hidden />}
        {p.status}
      </span>
      <span>{p.kicker}</span>
      {p.year && <span>· {p.year}</span>}
    </div>
  )
}

function Card({ p, className, visual, large, details }: { p: Project; className?: string; visual: ReactNode; large?: boolean; details?: boolean }) {
  return (
    <Reveal
      as="article"
      className={cn("card spotlight flex flex-col overflow-hidden", className)}
      onPointerMove={spotlightHandler}
      aria-labelledby={`p-${p.slug}`}
    >
      <div className={cn("flex flex-col p-6 sm:p-7", large && "lg:p-9")}>
        <Meta p={p} />
        <h3 id={`p-${p.slug}`} className={cn("mt-5 font-medium tracking-[-0.03em]", large ? "text-[clamp(30px,3.4vw,44px)] leading-[1.02]" : "text-[26px] leading-tight")}>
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
    </Reveal>
  )
}

/* ---------- Small product visuals, built as UI rather than screenshots ---------- */

function EmolineVisual() {
  return (
    <div className="relative h-[300px] overflow-hidden border-t border-border bg-gradient-to-b from-surface-2 to-accent-soft/60 sm:h-[360px]">
      <div className="absolute left-1/2 top-10 flex -translate-x-1/2 gap-4 sm:gap-6">
        {[
          { src: "/emoline/emoline-03-daily-entry.png", alt: "Emoline daily entry screen: pick a mood and write one sentence", r: "-rotate-[5deg] translate-y-6" },
          { src: "/emoline/emoline-04-calendar.png", alt: "Emoline calendar showing saved days", r: "" },
          { src: "/emoline/emoline-06-insights.png", alt: "Emoline mood insights screen", r: "rotate-[5deg] translate-y-6 hidden sm:block" },
        ].map((s) => (
          <div
            key={s.src}
            className={cn("w-[150px] shrink-0 overflow-hidden rounded-[22px] border-[5px] border-foreground/90 bg-foreground shadow-2xl transition-transform duration-500 ease-[var(--ease-out-expo)] sm:w-[180px]", s.r)}
          >
            <Image src={s.src} alt={s.alt} width={644} height={1402} className="h-auto w-full rounded-[17px]" sizes="180px" />
          </div>
        ))}
      </div>
    </div>
  )
}

function ClearanceVisual() {
  const rows = [
    { k: "Gmail restricted scopes", v: "tested", c: "text-live border-live/30" },
    { k: "Security assessment needed", v: "sourced", c: "text-accent border-accent/30" },
    { k: "Provider review wait", v: "inferred", c: "text-muted-foreground border-border" },
  ]
  return (
    <div className="border-t border-border bg-surface-2 p-5" aria-hidden>
      <div className="rounded-xl border border-border bg-background p-3">
        <p className="font-mono text-[11px] text-muted-foreground">How each claim is labelled · illustrative</p>
        <ul className="mt-2.5 space-y-2">
          {rows.map((r) => (
            <li key={r.k} className="flex items-center justify-between gap-3 text-[13px]">
              <span className="truncate">{r.k}</span>
              <span className={cn("rounded-full border px-2 py-0.5 font-mono text-[10.5px]", r.c)}>{r.v}</span>
            </li>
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
          <li key={s} className="flex items-center gap-1.5">
            <span
              className={cn(
                "rounded-full border px-2.5 py-1 font-mono text-[11px]",
                i === active ? "border-accent bg-ink text-ink-foreground" : "border-border bg-background text-muted-foreground",
              )}
            >
              {s}
            </span>
            {i < steps.length - 1 && <span className="h-px w-3 bg-border" />}
          </li>
        ))}
      </ol>
    </div>
  )
}

export function Work() {
  const [emoline, clearance, superkalam, talentxo] = projects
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

      <div className="mt-12 grid gap-4 lg:grid-cols-6 lg:gap-5">
        <Card p={emoline} large className="lg:col-span-4 lg:row-span-2" visual={<EmolineVisual />} />
        <Card p={clearance} details className="lg:col-span-2 lg:row-span-2" visual={<ClearanceVisual />} />
        <Card
          p={superkalam}
          className="lg:col-span-3"
          visual={<FlowVisual steps={["Answer", "AI feedback", "Reattempt", "Compare"]} active={2} />}
        />
        <Card
          p={talentxo}
          className="lg:col-span-3"
          visual={<FlowVisual steps={["Discover", "Claim", "Outreach", "Validate", "Submit"]} active={1} />}
        />
      </div>

      <div id="research" className="mt-20 scroll-mt-24">
        <Reveal>
          <p className="eyebrow">Research, AI safety and patents</p>
        </Reveal>
        <ul className="mt-5 border-t border-border">
          {research.map((r, i) => (
            <Reveal as="li" key={r.title} delay={i * 0.04} className="grid gap-2 border-b border-border py-5 md:grid-cols-12 md:gap-6">
              <span className="font-mono text-[12px] text-muted-foreground md:col-span-1 md:pt-1">{r.year}</span>
              <div className="md:col-span-5">
                <h3 className="text-lg font-medium tracking-[-0.02em]">{r.title}</h3>
                <p className="mt-1 font-mono text-[12px] text-muted-foreground">{r.kind}</p>
              </div>
              <p className="text-[15px] leading-relaxed text-muted-foreground md:col-span-6">{r.detail}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
