"use client"

import { useInView } from "motion/react"
import { useRef, useState } from "react"
import { Pause, Play } from "lucide-react"
import { tools } from "@/lib/content"

/** One slow, edge-faded marquee. Pauses on hover, keyboard focus, the pause button, and while off-screen. */
export function Toolkit() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref)
  const [paused, setPaused] = useState(false)
  const row = [...tools, ...tools]
  return (
    <section aria-labelledby="tools-h" className="pt-24 md:pt-32">
      <div className="flex items-center justify-center gap-2">
        <p id="tools-h" className="eyebrow">Tools I work with</p>
        <button
          type="button"
          onClick={() => setPaused((v) => !v)}
          className="inline-flex size-11 items-center justify-center rounded-full text-muted-foreground hover:text-foreground"
          aria-label={paused ? "Play tools animation" : "Pause tools animation"}
          aria-pressed={paused}
        >
          {paused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
        </button>
      </div>
      <div ref={ref} className="marquee mt-3 overflow-hidden" data-paused={paused || !inView}>
        <ul className="marquee-track py-1">
          {row.map((t, i) => (
            <li
              key={`${t}-${i}`}
              aria-hidden={i >= tools.length}
              className="mr-3 whitespace-nowrap rounded-full border border-border bg-surface px-5 py-2.5 text-[15px] font-medium text-foreground/80"
            >
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
