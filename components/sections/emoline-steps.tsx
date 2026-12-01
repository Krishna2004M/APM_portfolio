"use client"

import Image from "next/image"
import Link from "next/link"
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react"
import { useEffect, useRef, useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { emolineSteps } from "@/lib/content"
import { SectionHeading } from "@/components/sections/section-heading"
import { Reveal } from "@/components/site/motion-primitives"
import { cn } from "@/lib/utils"

function Phone({ src, alt, priority }: { src: string; alt: string; priority?: boolean }) {
  return (
    <div className="w-[230px] overflow-hidden rounded-[34px] border-[7px] border-foreground bg-foreground shadow-[0_40px_80px_-30px_rgba(0,0,0,0.45)] xl:w-[260px]">
      <Image src={src} alt={alt} width={644} height={1402} className="h-auto w-full rounded-[27px]" sizes="260px" priority={priority} loading="eager" />
    </div>
  )
}

function Stacked() {
  return (
    <ol className="mt-12 grid gap-4 sm:grid-cols-2">
      {emolineSteps.map((s, i) => (
        <Reveal as="li" key={s.label} delay={i * 0.04} className="card flex gap-5 p-5">
          <div className="w-[96px] shrink-0 overflow-hidden rounded-[16px] border-[4px] border-foreground bg-foreground">
            <Image src={s.image} alt="" width={644} height={1402} className="h-auto w-full rounded-[12px]" sizes="96px" />
          </div>
          <div>
            <p className="eyebrow">
              {String(i + 1).padStart(2, "0")} · {s.label}
            </p>
            <h3 className="mt-2 text-lg font-medium leading-snug tracking-[-0.02em]">{s.title}</h3>
            <p className="mt-2 text-[14.5px] leading-relaxed text-muted-foreground">{s.body}</p>
          </div>
        </Reveal>
      ))}
    </ol>
  )
}

function Pinned() {
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] })
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const i = Math.min(emolineSteps.length - 1, Math.max(0, Math.floor(v * emolineSteps.length)))
    setActive((prev) => (prev === i ? prev : i))
  })
  const step = emolineSteps[active]

  return (
    <div ref={ref} style={{ height: `${emolineSteps.length * 70}svh` }} className="relative mt-4">
      <div className="sticky top-0 flex h-svh items-center">
        <div className="grid w-full grid-cols-12 items-center gap-10">
          <ol className="col-span-6 space-y-1">
            {emolineSteps.map((s, i) => (
              <li key={s.label}>
                <div
                  className={cn(
                    "rounded-2xl border p-5 transition-[background-color,border-color,opacity] duration-300",
                    i === active ? "border-border bg-surface opacity-100 shadow-[var(--shadow-card)]" : "border-transparent opacity-70",
                  )}
                  aria-current={i === active ? "step" : undefined}
                >
                  <p className="eyebrow flex items-center gap-2">
                    <span className={cn("size-1.5 rounded-full", i === active ? "bg-accent" : "bg-border")} aria-hidden />
                    {String(i + 1).padStart(2, "0")} · {s.label}
                  </p>
                  <h3 className="mt-2 text-xl font-medium tracking-[-0.02em]">{s.title}</h3>
                  <div
                    className={cn(
                      "grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out-expo)]",
                      i === active ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    )}
                  >
                    <p className="overflow-hidden text-[15.5px] leading-relaxed text-muted-foreground">
                      <span className="block pt-2">{s.body}</span>
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <div className="relative col-span-6 flex h-[600px] items-center justify-center">
            <div className="absolute inset-8 rounded-[40px] bg-gradient-to-b from-accent-soft to-transparent" aria-hidden />
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={step.image}
                initial={{ opacity: 0, y: 24, rotate: -2 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                exit={{ opacity: 0, y: -16, rotate: 2 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                <Phone src={step.image} alt={`Emoline: ${step.title}`} />
              </motion.div>
            </AnimatePresence>
            <div className="absolute bottom-10 left-1/2 flex -translate-x-1/2 gap-1.5" aria-hidden>
              {emolineSteps.map((s, i) => (
                <span key={s.label} className={cn("h-1 rounded-full transition-all duration-300", i === active ? "w-6 bg-ink" : "w-2 bg-border")} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function useIsDesktop() {
  const [desktop, setDesktop] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)")
    const update = () => setDesktop(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])
  return desktop
}

export function EmolineSteps() {
  const reduce = useReducedMotion()
  const desktop = useIsDesktop()
  return (
    <section id="emoline" className="mx-auto max-w-[1200px] scroll-mt-24 px-5 pt-28 sm:px-8 md:pt-40" aria-labelledby="emoline-heading">
      <SectionHeading
        id="emoline-heading"
        index="02"
        label="Case study · Emoline"
        title={
          <>
            From blank page to <span className="serif-em">one honest sentence.</span>
          </>
        }
        intro="How a deliberately small V1 tested one behavioural hypothesis, and what I measure now that it is live."
        aside={
          <Link
            href="/case-study"
            className="inline-flex h-11 items-center gap-1.5 rounded-full border border-border px-5 text-sm font-medium transition-colors hover:border-foreground/40"
          >
            Full case study <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        }
      />
      {desktop && !reduce ? <Pinned /> : <Stacked />}
    </section>
  )
}
