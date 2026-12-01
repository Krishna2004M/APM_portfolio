import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { projects, research } from "@/lib/content"
import { Reveal } from "@/components/site/motion-primitives"
import { cn } from "@/lib/utils"

export const metadata = {
  title: "Work",
  description: "Product case studies by M Krishna: Emoline, Clearance, SuperKalam Reattempt, TalentXO Leads, plus research and AI safety work.",
  alternates: { canonical: "/work" },
  openGraph: { title: "Work — M Krishna", url: "/work" },
}

export default function WorkPage() {
  return (
    <main className="mx-auto max-w-[1200px] px-5 pb-24 pt-32 sm:px-8 md:pt-44">
      <Reveal>
        <p className="eyebrow">Work · {projects.length} case studies</p>
        <h1 className="display mt-5 max-w-4xl text-balance text-[clamp(44px,7vw,92px)]">
          Problems, decisions, <span className="serif-em text-accent">and what happened.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
          Each project is written the same way: the problem I saw, the decision I made and why, and the outcome. Where a
          result is a proposal rather than a measured number, it says so.
        </p>
      </Reveal>

      <nav aria-label="Projects" className="mt-12 flex flex-wrap gap-2">
        {projects.map((p) => (
          <a key={p.slug} href={`#${p.slug}`} className="rounded-full border border-border px-4 py-2 text-sm font-medium hover:border-foreground/40">
            {p.title}
          </a>
        ))}
        <a href="#research" className="rounded-full border border-border px-4 py-2 text-sm font-medium hover:border-foreground/40">
          Research
        </a>
      </nav>

      <div className="mt-16 space-y-6">
        {projects.map((p, idx) => (
          <Reveal as="article" key={p.slug} id={p.slug} className="card scroll-mt-28 p-6 sm:p-9" aria-labelledby={`${p.slug}-h`}>
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="font-mono text-[12px] text-muted-foreground">{String(idx + 1).padStart(2, "0")}</p>
                <p className="mt-6 flex flex-wrap items-center gap-2 font-mono text-[11.5px] text-muted-foreground">
                  <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1", p.live ? "border-live/30 text-live" : "border-border")}>
                    {p.live && <span className="size-1.5 rounded-full bg-live" aria-hidden />}
                    {p.status}
                  </span>
                  {p.year}
                </p>
                <h2 id={`${p.slug}-h`} className="mt-4 text-[clamp(28px,3vw,38px)] font-medium leading-tight tracking-[-0.03em]">
                  {p.title}
                </h2>
                <p className="mt-1 text-[15px] text-muted-foreground">{p.kicker}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {p.links.map((l, i) => {
                    const external = l.href.startsWith("http") || l.href.endsWith(".pdf")
                    const cls = cn(
                      "inline-flex h-11 items-center gap-1.5 rounded-full px-4 text-sm font-medium",
                      i === 0 ? "bg-ink text-ink-foreground" : "border border-border hover:border-foreground/40",
                    )
                    return external ? (
                      <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className={cls}>
                        {l.label} <ArrowUpRight className="size-3.5" aria-hidden />
                      </a>
                    ) : (
                      <Link key={l.href} href={l.href} className={cls}>
                        {l.label} <ArrowUpRight className="size-3.5" aria-hidden />
                      </Link>
                    )
                  })}
                </div>
              </div>
              <div className="lg:col-span-8">
                <p className="text-pretty text-[19px] leading-relaxed tracking-[-0.01em]">{p.summary}</p>
                <dl className="mt-8 grid gap-6 border-t border-border pt-8 sm:grid-cols-3">
                  {[
                    ["Problem", p.problem],
                    ["Decision", p.decision],
                    ["Outcome", p.outcome],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt className="eyebrow">{k}</dt>
                      <dd className="mt-2 text-[15px] leading-relaxed text-foreground/85">{v}</dd>
                    </div>
                  ))}
                </dl>
                <ul className="mt-8 flex flex-wrap gap-2" aria-label="Skills used">
                  {p.tags.map((t) => (
                    <li key={t} className="rounded-full bg-surface-2 px-3 py-1.5 font-mono text-[11.5px] text-muted-foreground">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <section id="research" className="mt-24 scroll-mt-28" aria-labelledby="research-h">
        <Reveal>
          <p className="eyebrow">Research, AI safety and patents</p>
          <h2 id="research-h" className="h-section mt-4">
            The technical <span className="serif-em">groundwork.</span>
          </h2>
        </Reveal>
        <ul className="mt-10 border-t border-border">
          {research.map((r) => (
            <Reveal as="li" key={r.title} className="grid gap-2 border-b border-border py-6 md:grid-cols-12 md:gap-6">
              <span className="font-mono text-[12px] text-muted-foreground md:col-span-1 md:pt-1">{r.year}</span>
              <div className="md:col-span-5">
                <h3 className="text-lg font-medium tracking-[-0.02em]">{r.title}</h3>
                <p className="mt-1 font-mono text-[12px] text-muted-foreground">{r.kind}</p>
              </div>
              <p className="text-[15px] leading-relaxed text-muted-foreground md:col-span-6">{r.detail}</p>
            </Reveal>
          ))}
        </ul>
      </section>
    </main>
  )
}
