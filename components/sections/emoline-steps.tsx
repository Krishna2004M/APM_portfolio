"use client"

import Image from "next/image"
import Link from "next/link"
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react"
import { useEffect, useRef, useState } from "react"
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2 } from "lucide-react"
import { emolineSteps } from "@/lib/content"
import { SectionHeading } from "@/components/sections/section-heading"
import { Reveal } from "@/components/site/motion-primitives"
import { PopDialog, PopItem } from "@/components/site/pop-dialog"
import { TiltPhone } from "@/components/site/tilt-phone"
import { cn } from "@/lib/utils"

/** Lightbox: step through every Emoline screen with arrows or keyboard. */
function ScreenLightbox({ index, onClose, setIndex }: { index: number | null; onClose: () => void; setIndex: (i: number) => void }) {
  const reduce = useReducedMotion()
  const [dir, setDir] = useState(1)
  const last = useRef(0)
  if (index !== null) last.current = index
  const i = index ?? last.current
  const step = emolineSteps[i]
  const go = (d: number) => {
    setDir(d)
    setIndex((i + d + emolineSteps.length) % emolineSteps.length)
  }

  useEffect(() => {
    if (index === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1)
      if (e.key === "ArrowLeft") go(-1)
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  })

  return (
    <PopDialog open={index !== null} onClose={onClose} size="lg" eyebrow={`${String(i + 1).padStart(2, "0")} · ${step.label}`} title={step.title}>
      <div className="grid items-center gap-8 sm:grid-cols-[auto_1fr]">
        <PopItem className="relative mx-auto h-[460px] w-[214px]">
          <AnimatePresence mode="popLayout" initial={false} custom={dir}>
            <motion.div
              key={step.image}
              custom={dir}
              initial={reduce ? { opacity: 0 } : { opacity: 0, x: dir * 60, rotate: dir * 4, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, rotate: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, x: dir * -40, rotate: dir * -3, scale: 0.97, transition: { duration: 0.16 } }}
              transition={{ type: "spring", stiffness: 340, damping: 30 }}
              className="absolute inset-0 overflow-hidden rounded-[32px] border-[7px] border-foreground bg-foreground shadow-2xl"
            >
              <Image src={step.image} alt={`Emoline: ${step.title}`} width={644} height={1402} className="h-full w-full rounded-[25px] object-cover object-top" sizes="214px" />
            </motion.div>
          </AnimatePresence>
        </PopItem>
        <PopItem>
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={step.body}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6, transition: { duration: 0.12 } }}
              className="text-[18px] leading-relaxed"
            >
              {step.body}
            </motion.p>
          </AnimatePresence>
          <div className="mt-8 flex items-center gap-3">
            <button type="button" onClick={() => go(-1)} className="grid size-11 place-items-center rounded-full border border-border bg-background transition-transform hover:-translate-x-0.5" aria-label="Previous screen">
              <ArrowLeft className="size-4" />
            </button>
            <button type="button" onClick={() => go(1)} className="grid size-11 place-items-center rounded-full bg-ink text-ink-foreground transition-transform hover:translate-x-0.5" aria-label="Next screen">
              <ArrowRight className="size-4" />
            </button>
            <span className="ml-2 font-mono text-[12px] text-muted-foreground" aria-live="polite">
              {i + 1} / {emolineSteps.length}
            </span>
          </div>
          <div className="mt-6 flex gap-2">
            {emolineSteps.map((s, n) => (
              <button
                key={s.label}
                type="button"
                onClick={() => {
                  setDir(n > i ? 1 : -1)
                  setIndex(n)
                }}
                className={cn(
                  "h-14 w-7 overflow-hidden rounded-md border-2 transition-[transform,border-color,opacity] duration-200 hover:-translate-y-1",
                  n === i ? "border-accent" : "border-transparent opacity-60 hover:opacity-100",
                )}
                aria-label={`Show ${s.label}`}
                aria-current={n === i ? "true" : undefined}
              >
                <Image src={s.image} alt="" width={644} height={1402} className="h-full w-full object-cover object-top" sizes="28px" />
              </button>
            ))}
          </div>
        </PopItem>
      </div>
    </PopDialog>
  )
}

function Stacked({ onOpen }: { onOpen: (i: number) => void }) {
  return (
    <ol className="mt-12 grid gap-4 sm:grid-cols-2">
      {emolineSteps.map((s, i) => (
        <Reveal as="li" key={s.label} delay={i * 0.04} className="card flex items-center gap-5 p-5">
          <div className="shrink-0">
            <TiltPhone src={s.image} alt={`Emoline: ${s.title}`} width={96} onOpen={() => onOpen(i)} caption="Tap to enlarge" />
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

function Pinned({ onOpen }: { onOpen: (i: number) => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [hover, setHover] = useState(false)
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
                <motion.button
                  type="button"
                  onClick={() => onOpen(i)}
                  whileHover={{ x: 6 }}
                  transition={{ type: "spring", stiffness: 400, damping: 28 }}
                  className={cn(
                    "group/s relative block w-full rounded-2xl border p-5 text-left transition-[background-color,border-color,opacity] duration-300",
                    i === active ? "border-border bg-surface opacity-100 shadow-[var(--shadow-card)]" : "border-transparent opacity-70 hover:opacity-100",
                  )}
                  aria-current={i === active ? "step" : undefined}
                >
                  {i === active && (
                    <motion.span layoutId="emo-active-bar" className="absolute inset-y-4 left-0 w-[3px] rounded-full bg-ink" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
                  )}
                  <span className="eyebrow flex items-center gap-2">
                    <span className={cn("size-1.5 rounded-full transition-colors", i === active ? "bg-accent" : "bg-border group-hover/s:bg-accent/60")} aria-hidden />
                    {String(i + 1).padStart(2, "0")} · {s.label}
                    <Maximize2 className="ml-auto size-3.5 opacity-0 transition-opacity group-hover/s:opacity-100" aria-hidden />
                  </span>
                  <span className="mt-2 block text-xl font-medium tracking-[-0.02em]">{s.title}</span>
                  <span
                    className={cn(
                      "grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out-expo)]",
                      i === active ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    )}
                  >
                    <span className="overflow-hidden text-[15.5px] leading-relaxed text-muted-foreground">
                      <span className="block pt-2">{s.body}</span>
                    </span>
                  </span>
                </motion.button>
              </li>
            ))}
          </ol>

          <div
            className="relative col-span-6 flex h-[640px] items-center justify-center"
            onPointerEnter={() => setHover(true)}
            onPointerLeave={() => setHover(false)}
          >
            <div className="absolute inset-8 rounded-[40px] bg-gradient-to-b from-accent-soft to-transparent" aria-hidden />
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={step.image}
                initial={{ opacity: 0, y: 30, rotate: -3, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, rotate: 3, scale: 0.97, transition: { duration: 0.2 } }}
                transition={{ type: "spring", stiffness: 260, damping: 26 }}
                className="relative"
              >
                <TiltPhone src={step.image} alt={`Emoline: ${step.title}. Opens a larger view.`} width={250} caption="Click to enlarge" onOpen={() => onOpen(active)} priority />
              </motion.div>
            </AnimatePresence>

            {/* Callouts that pop out of the phone on hover */}
            <AnimatePresence>
              {hover && (
                <>
                  <motion.div
                    key="c1"
                    className="pointer-events-none absolute left-2 top-24 z-10 rounded-2xl border border-border bg-surface px-4 py-3 shadow-xl xl:left-6"
                    initial={{ opacity: 0, scale: 0.6, x: 40, y: 10 }}
                    animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8, x: 20, transition: { duration: 0.15 } }}
                    transition={{ type: "spring", stiffness: 420, damping: 22 }}
                  >
                    <p className="eyebrow !text-accent">{step.label}</p>
                    <p className="mt-1 max-w-[11rem] text-[14px] font-medium leading-snug">{step.title}</p>
                  </motion.div>
                  <motion.div
                    key="c2"
                    className="pointer-events-none absolute bottom-28 right-2 z-10 flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-[13px] font-medium text-ink-foreground shadow-xl xl:right-6"
                    initial={{ opacity: 0, scale: 0.6, x: -40 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.15 } }}
                    transition={{ type: "spring", stiffness: 420, damping: 22, delay: 0.06 }}
                  >
                    <Maximize2 className="size-3.5" aria-hidden /> Tap the phone to open all screens
                  </motion.div>
                </>
              )}
            </AnimatePresence>

            <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-1.5" aria-hidden>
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
  const [lightbox, setLightbox] = useState<number | null>(null)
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
      {desktop && !reduce ? <Pinned onOpen={setLightbox} /> : <Stacked onOpen={setLightbox} />}
      <ScreenLightbox index={lightbox} onClose={() => setLightbox(null)} setIndex={(i) => setLightbox(i)} />
    </section>
  )
}
