import { principles } from "@/lib/content"
import { Reveal } from "@/components/site/motion-primitives"
import { SectionHeading } from "@/components/sections/section-heading"

export function Principles() {
  return (
    <section className="mx-auto max-w-[1200px] px-5 pt-28 sm:px-8 md:pt-40" aria-labelledby="principles-heading">
      <SectionHeading
        id="principles-heading"
        index="03"
        label="How I work"
        title={
          <>
            Build less. <span className="serif-em">Notice more.</span>
          </>
        }
      />
      <ol className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-xl)] border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {principles.map((p, i) => (
          <Reveal as="li" key={p.n} delay={i * 0.06} className="flex flex-col bg-surface p-6 sm:p-7">
            <span className="font-mono text-[12px] text-accent">{p.n}</span>
            <h3 className="mt-10 text-[19px] font-medium leading-snug tracking-[-0.02em]">{p.title}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{p.body}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}
