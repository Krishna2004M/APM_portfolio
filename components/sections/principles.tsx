"use client"

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react"
import { useRef } from "react"
import { Eye, FlaskConical, Rocket, ShieldCheck, type LucideIcon } from "lucide-react"
import { principles } from "@/lib/content"
import { useTheme } from "@/components/theme-provider"
import GlareHover from "@/components/reactbits/GlareHover"

const icons: LucideIcon[] = [Eye, FlaskConical, ShieldCheck, Rocket]

const statement = "Most products don't fail at launch. They fail quietly, one skipped step at a time. So I build less, and notice more."

function Word({ word, progress, range, accent }: { word: string; progress: MotionValue<number>; range: [number, number]; accent: boolean }) {
  const opacity = useTransform(progress, range, [0.14, 1])
  const y = useTransform(progress, range, [8, 0])
  return (
    <motion.span style={{ opacity, y }} className={accent ? "serif-em mr-[0.26em] inline-block text-accent" : "mr-[0.26em] inline-block"}>
      {word}
    </motion.span>
  )
}

/** Scroll-linked word reveal: each word brightens as the paragraph moves through the viewport. */
function ScrollStatement() {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] })
  const words = statement.split(" ")
  const accentFrom = words.indexOf("build")
  if (reduce) {
    return (
      <p className="max-w-4xl text-balance text-[clamp(28px,3.8vw,48px)] font-medium leading-[1.15] tracking-[-0.03em]">{statement}</p>
    )
  }
  return (
    <p ref={ref} className="max-w-4xl text-[clamp(28px,3.8vw,48px)] font-medium leading-[1.15] tracking-[-0.03em]">
      <span className="sr-only">{statement}</span>
      <span aria-hidden className="contents">
        {words.map((w, i) => {
          const start = i / words.length
          return <Word key={i} word={w} progress={scrollYProgress} range={[start, start + 1.5 / words.length]} accent={i >= accentFrom} />
        })}
      </span>
    </p>
  )
}

export function Principles() {
  const { resolvedTheme } = useTheme()
  const reduce = useReducedMotion()
  const dark = resolvedTheme === "dark"
  return (
    <section className="mx-auto max-w-[1200px] px-5 pt-28 sm:px-8 md:pt-40" aria-labelledby="principles-heading">
      <h2 className="eyebrow flex items-center gap-3">
        <span className="text-foreground" aria-hidden>
          03
        </span>
        <span className="h-px w-8 bg-border" aria-hidden />
        <span id="principles-heading">How I work: build less, notice more</span>
      </h2>
      <div className="mt-6">
        <ScrollStatement />
      </div>

      <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {principles.map((p, i) => {
          const Icon = icons[i]
          return (
            <motion.li
              key={p.n}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40, scale: 0.9, rotate: i % 2 ? 2 : -2 }}
              whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ delay: i * 0.08, type: "spring", stiffness: 260, damping: 22 }}
              whileHover={reduce ? undefined : { y: -8 }}
              className="group/p h-full"
            >
              <GlareHover
                width="100%"
                height="100%"
                background="var(--surface)"
                borderRadius="22px"
                borderColor="var(--border)"
                glareColor={dark ? "#93c5fd" : "#3b82f6"}
                glareOpacity={dark ? 0.35 : 0.2}
                glareSize={50}
                blendMode={dark ? "screen" : "multiply"}
                className="!grid h-full !place-items-stretch"
              >
                <div className="flex h-full flex-col p-6 sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="grid size-12 place-items-center rounded-2xl bg-accent-soft text-accent transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover/p:-rotate-12 group-hover/p:scale-110">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span className="font-mono text-[28px] font-medium tracking-[-0.04em] text-border transition-colors duration-300 group-hover/p:text-accent/40">
                      {p.n}
                    </span>
                  </div>
                  <h3 className="mt-8 text-[19px] font-medium leading-snug tracking-[-0.02em]">{p.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{p.body}</p>
                  <div className="mt-auto pt-6">
                    <div className="overflow-hidden rounded-xl border border-dashed border-accent/30 bg-accent-soft/40 px-3.5 py-3 transition-[transform,background-color] duration-300 [@media(hover:hover)]:translate-y-2 [@media(hover:hover)]:opacity-80 group-hover/p:translate-y-0 group-hover/p:bg-accent-soft group-hover/p:opacity-100">
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-accent">In practice</p>
                      <p className="mt-1 text-[13.5px] font-medium leading-snug">{p.practice}</p>
                    </div>
                  </div>
                </div>
              </GlareHover>
            </motion.li>
          )
        })}
      </ol>
    </section>
  )
}
