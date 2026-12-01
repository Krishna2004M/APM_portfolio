import type { ReactNode } from "react"
import { Reveal } from "@/components/site/motion-primitives"
import { cn } from "@/lib/utils"

export function SectionHeading({
  index,
  label,
  title,
  intro,
  id,
  className,
  aside,
}: {
  index: string
  label: string
  title: ReactNode
  intro?: ReactNode
  id?: string
  className?: string
  aside?: ReactNode
}) {
  return (
    <div className={cn("flex flex-col gap-6 md:flex-row md:items-end md:justify-between", className)}>
      <Reveal className="max-w-3xl">
        <p className="eyebrow flex items-center gap-3">
          <span className="text-foreground">{index}</span>
          <span className="h-px w-8 bg-border" aria-hidden />
          {label}
        </p>
        <h2 id={id} className="h-section mt-5 text-balance">
          {title}
        </h2>
        {intro && <p className="mt-5 max-w-xl text-pretty text-[17px] leading-relaxed text-muted-foreground">{intro}</p>}
      </Reveal>
      {aside && <Reveal delay={0.1} className="shrink-0 whitespace-nowrap">{aside}</Reveal>}
    </div>
  )
}
