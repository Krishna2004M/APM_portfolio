import { metrics } from "@/lib/content"
import { NumberTicker, Reveal } from "@/components/site/motion-primitives"

export function Proof() {
  return (
    <section aria-label="Proof in numbers" className="mx-auto mt-20 max-w-[1200px] px-5 sm:mt-28 sm:px-8">
      <ul className="grid grid-cols-2 border-y border-border lg:grid-cols-4">
        {metrics.map((m, i) => (
          <Reveal
            as="li"
            key={m.label}
            delay={i * 0.06}
            className="border-border px-1 py-7 even:border-l sm:px-6 lg:border-l lg:first:border-l-0 [&:nth-child(n+3)]:border-t lg:[&:nth-child(n+3)]:border-t-0"
          >
            <p className="text-[clamp(36px,4.4vw,56px)] font-medium leading-none tracking-[-0.045em]">
              <NumberTicker value={m.value} decimals={m.decimals} prefix={m.prefix} suffix={m.suffix} />
            </p>
            <p className="mt-3 text-[15px] font-medium">{m.label}</p>
            <p className="mt-1 text-[13.5px] leading-snug text-muted-foreground">{m.note}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
