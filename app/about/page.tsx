import { ArrowDownToLine } from "lucide-react"
import { principles, profile, skills, tools } from "@/lib/content"
import { Reveal } from "@/components/site/motion-primitives"
import { Contact } from "@/components/sections/contact"

export const metadata = {
  title: "About",
  description: "About M Krishna: how he works as a product person, skills, tools, achievements and education.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About — M Krishna", url: "/about" },
}

const achievements = [
  { k: "Google Adversarial Nibbler", v: "Selected among ~150 of 7,000+ applicants to red-team text-to-image models (Jan 2025)." },
  { k: "Published NLP research", v: "Code-mixing detection across English, Hindi and Tamil, 91.5% accuracy. Presented Dec 2024, published in GIJET 2025." },
  { k: "Provisional patent", v: "AI brain-tumour detection and clinical report generator (Nov 2025)." },
]

const education = [
  { k: "B.Tech, Computer Science & Engineering", v: "Lovely Professional University · July 2026" },
  { k: "Diploma, Computer Science & Engineering", v: "Tamil Nadu Govt. Polytechnic College · 88.7% · May 2023" },
]

export default function AboutPage() {
  return (
    <main>
      <section className="relative isolate overflow-hidden pt-32 md:pt-44">
        <div className="bg-grid pointer-events-none absolute inset-0 -z-10" aria-hidden />
        <div className="mx-auto grid max-w-[1200px] gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <p className="eyebrow">About</p>
            <h1 className="display mt-5 text-balance text-[clamp(44px,6.6vw,88px)]">
              Early in my career, <span className="serif-em text-accent">already shipping.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.1} className="space-y-5 text-[17px] leading-relaxed text-muted-foreground lg:col-span-7">
            <p>
              I&apos;m Krishna, a computer-science graduate working in product. At <span className="text-foreground">Airlearn (Unacademy Group)</span> I
              run the path from requirements to in-app release for AI-powered learning features: educator coordination,
              design reviews, UAT and the final go/no-go call.
            </p>
            <p>
              Outside work I build to learn. <span className="text-foreground">Emoline</span>{" "}taught me what it takes to
              launch and measure a consumer app; <span className="text-foreground">Clearance</span>{" "}taught me how to make AI
              output trustworthy enough to act on. My background in NLP research and AI red-teaming means I&apos;m
              comfortable evaluating model behaviour, not just specifying it.
            </p>
            <p>
              I&apos;m looking for {profile.openTo}, where I can own a problem end to end.
            </p>
            <a
              href={profile.cv}
              download={profile.cvFile}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-[15px] font-medium text-ink-foreground"
            >
              <ArrowDownToLine className="size-4" aria-hidden /> Download CV
            </a>
          </Reveal>
          <Reveal delay={0.15} className="lg:col-span-4 lg:col-start-9">
            <dl className="card divide-y divide-border text-[15px]">
              {[
                ["Currently", "Product Operations Intern, Airlearn (Unacademy Group)"],
                ["Based in", profile.location],
                ["Shipped", "Emoline (Google Play), Clearance (web)"],
                ["Education", "B.Tech, Computer Science · 2026"],
                ["Looking for", profile.openTo],
              ].map(([k, v]) => (
                <div key={k} className="px-5 py-4">
                  <dt className="eyebrow">{k}</dt>
                  <dd className="mt-1 font-medium leading-snug">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 pt-28 sm:px-8" aria-labelledby="how-h">
        <Reveal>
          <p className="eyebrow">How I work</p>
          <h2 id="how-h" className="h-section mt-4">
            Four habits I <span className="serif-em">bring to a team.</span>
          </h2>
        </Reveal>
        <ol className="mt-10 grid gap-px overflow-hidden rounded-[var(--radius-xl)] border border-border bg-border sm:grid-cols-2">
          {principles.map((p, i) => (
            <Reveal as="li" key={p.n} delay={i * 0.05} className="bg-surface p-7">
              <span className="font-mono text-[12px] text-accent">{p.n}</span>
              <h3 className="mt-6 text-xl font-medium tracking-[-0.02em]">{p.title}</h3>
              <p className="mt-2 text-[15.5px] leading-relaxed text-muted-foreground">{p.body}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 pt-28 sm:px-8" aria-labelledby="skills-h">
        <Reveal>
          <p className="eyebrow">Skills</p>
          <h2 id="skills-h" className="h-section mt-4">
            What I&apos;m <span className="serif-em">good at.</span>
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((g, i) => (
            <Reveal key={g.group} delay={i * 0.05} className="card p-6">
              <h3 className="text-[17px] font-medium">{g.group}</h3>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {g.items.map((s) => (
                  <li key={s} className="rounded-full bg-surface-2 px-3 py-1.5 text-[13px]">
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-6">
          <p className="text-[15px] text-muted-foreground">
            <span className="font-medium text-foreground">Tools:</span> {tools.join(", ")}.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto grid max-w-[1200px] gap-12 px-5 pt-28 sm:px-8 lg:grid-cols-2" aria-label="Achievements and education">
        {[
          { title: "Achievements", rows: achievements },
          { title: "Education", rows: education },
        ].map((block) => (
          <Reveal key={block.title}>
            <h2 className="text-[28px] font-medium tracking-[-0.03em]">{block.title}</h2>
            <ul className="mt-6 border-t border-border">
              {block.rows.map((r) => (
                <li key={r.k} className="border-b border-border py-5">
                  <p className="font-medium">{r.k}</p>
                  <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">{r.v}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </section>

      <Contact index="04" />
    </main>
  )
}
