"use client"

import { useReducedMotion } from "motion/react"
import { skills, tools } from "@/lib/content"
import ScrollVelocity from "@/components/reactbits/ScrollVelocity"

const dot = <span className="mx-2 inline-block size-2 rounded-full bg-accent align-middle" aria-hidden />

/**
 * Two rows that drift in opposite directions and speed up, skew and stretch with scroll velocity.
 * Drag to fling them. Reduced motion shows a static list instead.
 */
export function Toolkit() {
  const reduce = useReducedMotion()
  const toolLine = tools.join(" · ")
  const skillLine = skills.flatMap((g) => g.items.slice(0, 3)).join(" · ")

  return (
    <section aria-labelledby="tools-h" className="overflow-hidden pt-24 md:pt-36">
      <p id="tools-h" className="eyebrow text-center">
        Tools and craft · scroll or drag the rows
      </p>
      <ul className="sr-only">
        {tools.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      {reduce ? (
        <p className="mx-auto mt-6 max-w-4xl px-5 text-center text-2xl font-medium tracking-[-0.02em] text-foreground/80" aria-hidden>
          {toolLine}
        </p>
      ) : (
        <div className="mt-8 select-none" aria-hidden>
          <ScrollVelocity
            texts={[toolLine, skillLine]}
            velocity={40}
            numCopies={3}
            separator={dot}
            gap={24}
            fadeEdges
            pauseOnHover
            draggable
            skewWithVelocity={8}
            scaleWithVelocity={0.06}
            outlineAlternate
            className="text-foreground"
            scrollerClassName="!font-sans !text-[clamp(34px,5vw,64px)] !font-medium !leading-[1.15] !tracking-[-0.035em] !drop-shadow-none py-1"
          />
        </div>
      )}
    </section>
  )
}
