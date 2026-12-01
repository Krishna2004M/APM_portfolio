import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"
import { ArrowRight, ArrowUpRight, Check, FileText, X } from "lucide-react"
import { playStoreUrl } from "@/lib/content"
import { Reveal } from "@/components/site/motion-primitives"
import { ReadingProgress } from "@/components/site/reading-progress"
import { SectionRail } from "@/components/site/section-rail"

export const metadata = {
  title: "Emoline case study",
  description:
    "How M Krishna took Emoline, a one-mood-one-sentence journaling app, from PRD and scope decisions to a closed test and a public Google Play launch, and what is measured now.",
  alternates: { canonical: "/case-study" },
  openGraph: { title: "Emoline case study — M Krishna", url: "/case-study" },
}

const sections = [
  { id: "problem", label: "Problem" },
  { id: "audience", label: "Audience & JTBD" },
  { id: "hypothesis", label: "Research & hypothesis" },
  { id: "experience", label: "Product experience" },
  { id: "screens", label: "Screens" },
  { id: "scope", label: "Scope decisions" },
  { id: "launch", label: "Build, test, launch" },
  { id: "metrics", label: "Metrics" },
  { id: "next", label: "Next experiments" },
  { id: "takeaway", label: "Takeaway" },
]

const screenshots = [
  { src: "/emoline/emoline-01-start.png", title: "Landing", note: "The promise in one line: one mood, one honest sentence, every day." },
  { src: "/emoline/emoline-02-create-account.png", title: "Account", note: "A private account keeps memories available across devices." },
  { src: "/emoline/emoline-03-daily-entry.png", title: "Daily entry", note: "The core action: a mood and a short memory, not a long entry." },
  { src: "/emoline/emoline-04-calendar.png", title: "Calendar", note: "Saved days become a lightweight archive to revisit." },
  { src: "/emoline/emoline-05-memory.png", title: "Memory", note: "Past entries stay read-only, preserving what felt true that day." },
  { src: "/emoline/emoline-06-insights.png", title: "Insights", note: "Mood rhythm for reflection, deliberately not diagnosis." },
]

const flow = ["Open Emoline", "Sign in", "Choose today's mood", "Write one memory", "Save the day", "Revisit calendar or insights"]

const metrics = [
  { k: "Activation", v: "First memory completion", d: "The clearest sign a new user reached the first value moment." },
  { k: "Engagement", v: "Weekly active memory creators", d: "More useful than installs: value exists only when people record their days." },
  { k: "Retention", v: "D1, D7 and D30 return", d: "Shows whether the light loop becomes a repeated habit." },
  { k: "History value", v: "Calendar and memory revisits", d: "Whether accumulated memories become valuable after the first entry." },
]

const next = [
  "Test a light evening reminder and measure whether it improves return without feeling noisy.",
  "Add a consistency indicator only if it increases meaningful entries, not just screen visits.",
  "Resurface older memories once users have enough history.",
  "Ship PDF export only when users have enough memories and show demand for a permanent archive.",
]

function Block({ id, n, title, children }: { id: string; n: number; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28 border-t border-border py-14 first:border-t-0 first:pt-0" aria-labelledby={`${id}-h`}>
      <Reveal y={10}>
        <p className="font-mono text-[12px] text-accent">{String(n).padStart(2, "0")}</p>
        <h2 id={`${id}-h`} className="mt-3 text-[clamp(26px,3vw,36px)] font-medium tracking-[-0.03em]">
          {title}
        </h2>
      </Reveal>
      {/* Body is always visible so a long section never looks empty while it waits to animate. */}
      <div className="mt-6 space-y-5 text-[17px] leading-relaxed text-foreground/85">{children}</div>
    </section>
  )
}

function Callout({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-accent/25 bg-accent-soft/60 p-5">
      <p className="eyebrow !text-accent">{label}</p>
      <p className="mt-2 text-foreground">{children}</p>
    </div>
  )
}

export default function CaseStudyPage() {
  return (
    <main>
      <ReadingProgress />

      <header className="relative isolate overflow-hidden border-b border-border pt-32 md:pt-44">
        <div className="bg-grid pointer-events-none absolute inset-0 -z-10" aria-hidden />
        <div className="mx-auto grid max-w-[1200px] gap-12 px-5 pb-16 sm:px-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow flex items-center gap-2">
              <span className="live-dot" aria-hidden /> Case study · Live on Google Play
            </p>
            <h1 className="display mt-5 text-[clamp(52px,8vw,112px)]">
              Emoline<span className="serif-em text-accent">.</span>
            </h1>
            <p className="mt-5 max-w-xl text-pretty text-xl leading-relaxed text-muted-foreground">
              A journaling app reduced to one mood and one honest sentence a day, taken from PRD to a public Google Play
              launch.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={playStoreUrl} target="_blank" rel="noreferrer" className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-[15px] font-medium text-ink-foreground">
                Try Emoline <ArrowUpRight className="size-4" aria-hidden />
              </a>
              <a href="/emoline/PRD-Emoline.pdf" target="_blank" rel="noreferrer" className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-surface px-6 text-[15px] font-medium hover:border-foreground/40">
                <FileText className="size-4" aria-hidden /> Read the original PRD
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="card p-6">
              <p className="eyebrow">TL;DR</p>
              <p className="mt-3 text-[16px] leading-relaxed">
                Journaling fails before the habit forms. I tested whether one mood plus one sentence is light enough to do
                daily, scoped everything else out of V1, ran a 15-day closed test with 12 testers, launched, and now measure
                activation and D1/D7/D30 retention in PostHog.
              </p>
              <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border text-[14px]">
                {[
                  ["Role", "Product owner & builder"],
                  ["Platform", "Android"],
                  ["Timeline", "About 3 months"],
                  ["Stack", "React Native, Expo, Supabase"],
                ].map(([k, v]) => (
                  <div key={k} className="bg-surface p-3.5">
                    <dt className="eyebrow !text-[11px]">{k}</dt>
                    <dd className="mt-1 font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1200px] gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">
          <SectionRail items={sections} />
        </aside>

        <article className="min-w-0 lg:col-span-9">
          <Block id="problem" n={1} title="Problem">
            <p>
              Wanting to remember your life and keeping a diary are different things. Journaling usually starts with an
              empty page and asks for a meaningful entry, which creates friction before a habit can form.
            </p>
            <Callout label="Problem statement from the PRD">
              People want to preserve and reflect on their daily experiences, but traditional journaling requires too much
              time and effort to maintain consistently.
            </Callout>
            <p>I reframed it as one question: can remembering a day be light enough to finish in under a minute?</p>
          </Block>

          <Block id="audience" n={2} title="Audience and job to be done">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="card p-5 text-[15.5px]">
                <p className="font-medium">Initial audience</p>
                <p className="mt-2 text-muted-foreground">
                  College students and young professionals who want to reflect but struggle to keep a traditional journal.
                </p>
              </div>
              <div className="card p-5 text-[15.5px]">
                <p className="font-medium">Job to be done</p>
                <p className="mt-2 text-muted-foreground">
                  When my day ends, I want a quick way to capture how I felt and one thing to remember, so I can look back
                  later without keeping a full diary.
                </p>
              </div>
            </div>
          </Block>

          <Block id="hypothesis" n={3} title="Research and hypothesis">
            <p>
              Mature products like Daylio validate demand for low-effort mood logging, and also show how fast the category
              expands into habits, goals, media, analytics, reminders, exports and customisation.
            </p>
            <Callout label="Working hypothesis">
              If daily reflection is reduced to choosing a mood and capturing one meaningful memory, people may record their
              days more consistently than with long-form entries.
            </Callout>
          </Block>

          <Block id="experience" n={4} title="Product experience">
            <p>Emoline starts with a choice instead of a blank page: choose a mood, capture one memory, save, revisit later.</p>
            <ol className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3 lg:grid-cols-6">
              {flow.map((s, i) => (
                <li key={s} className="bg-surface p-4">
                  <p className="font-mono text-[11px] text-accent">{String(i + 1).padStart(2, "0")}</p>
                  <p className="mt-4 text-[14px] font-medium leading-snug">{s}</p>
                </li>
              ))}
            </ol>
          </Block>

          <Block id="screens" n={5} title="Screens">
            <ul className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {screenshots.map((s) => (
                <li key={s.src}>
                  <figure>
                    <div className="overflow-hidden rounded-[22px] border-[5px] border-foreground bg-foreground">
                      <Image src={s.src} alt={`Emoline ${s.title} screen`} width={644} height={1402} className="h-auto w-full rounded-[17px]" sizes="(min-width: 1024px) 260px, 45vw" />
                    </div>
                    <figcaption className="mt-3">
                      <p className="text-[15px] font-medium">{s.title}</p>
                      <p className="mt-1 text-[13.5px] leading-snug text-muted-foreground">{s.note}</p>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </Block>

          <Block id="scope" n={6} title="Scope decisions">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="card p-5">
                <p className="flex items-center gap-2 font-medium">
                  <Check className="size-4 text-live" aria-hidden /> Kept in V1
                </p>
                <ul className="mt-3 space-y-2 text-[15px]">
                  {["Mood selection", "One short memory", "Saved daily history", "Calendar revisit", "Mood insights", "Account-based persistence"].map((x) => (
                    <li key={x} className="flex gap-2">
                      <Check className="mt-1 size-3.5 shrink-0 text-live" aria-hidden />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[var(--radius-xl)] border border-border bg-surface-2 p-5">
                <p className="flex items-center gap-2 font-medium">
                  <X className="size-4 text-muted-foreground" aria-hidden /> Deliberately cut
                </p>
                <ul className="mt-3 space-y-2 text-[15px] text-muted-foreground">
                  {["AI chat and auto-written entries", "PDF export", "Heavy gamification", "Social sharing", "Therapy-style recommendations"].map((x) => (
                    <li key={x} className="flex gap-2">
                      <X className="mt-1 size-3.5 shrink-0" aria-hidden />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <Callout label="The hardest trade-off">
              PDF export was useful eventually, but not for new users with little history to export. I prioritised creating
              history before exporting it.
            </Callout>
          </Block>

          <Block id="launch" n={7} title="Build, test, launch">
            <ol className="relative space-y-6 border-l border-border pl-6">
              {[
                ["PRD", "Defined the problem, user need, scope and core requirements."],
                ["Flow", "Mapped onboarding, daily entry, saved state, calendar, insights and settings."],
                ["Build", "Chose React Native, Expo and Supabase, and directed the build to a live backend."],
                ["Closed test", "Ran a 15-day Google Play closed test with 12 testers."],
                ["Launch", "Released the first production version publicly on Google Play."],
                ["Iterate", "Used PostHog signals and user feedback to ship a post-launch update."],
              ].map(([k, v]) => (
                <li key={k} className="relative">
                  <span className="absolute -left-[29px] top-1.5 size-2.5 rounded-full border-2 border-background bg-accent" aria-hidden />
                  <p className="font-medium">{k}</p>
                  <p className="mt-1 text-[15.5px] text-muted-foreground">{v}</p>
                </li>
              ))}
            </ol>
          </Block>

          <Block id="metrics" n={8} title="Metrics I track">
            <p>After launch the question changes from “can I build this?” to “who returns, why, and what stops everyone else?”</p>
            <div className="grid gap-4 md:grid-cols-2">
              {metrics.map((m) => (
                <div key={m.k} className="card p-5">
                  <p className="eyebrow">{m.k}</p>
                  <p className="mt-2 text-lg font-medium tracking-[-0.01em]">{m.v}</p>
                  <p className="mt-1.5 text-[14.5px] text-muted-foreground">{m.d}</p>
                </div>
              ))}
            </div>
            <Callout label="North-star behaviour">
              Users build a meaningful personal history by recording memories consistently. Repeated saved entries matter
              more than downloads.
            </Callout>
          </Block>

          <Block id="next" n={9} title="Next experiments">
            <ol className="space-y-3">
              {next.map((x, i) => (
                <li key={x} className="flex gap-4">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-surface-2 font-mono text-[12px]">{i + 1}</span>
                  <span>{x}</span>
                </li>
              ))}
            </ol>
          </Block>

          <Block id="takeaway" n={10} title="Takeaway">
            <p className="text-xl leading-relaxed tracking-[-0.01em] text-foreground">
              A strong MVP is not the smallest build. It is the smallest test that can teach you whether the behaviour is
              worth scaling. The next stage for Emoline is less about adding features and more about finding what creates
              lasting value.
            </p>
          </Block>
        </article>
      </div>

      <section className="border-t border-border">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-5 py-16 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="max-w-md text-2xl font-medium tracking-[-0.02em]">
            More problems, decisions and outcomes in the <span className="serif-em">other case studies.</span>
          </p>
          <Link href="/work" className="group inline-flex h-12 items-center gap-2 self-start rounded-full bg-ink px-6 text-[15px] font-medium text-ink-foreground sm:self-auto">
            See all work <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </div>
      </section>
    </main>
  )
}
