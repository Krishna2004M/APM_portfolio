"use client"

import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { useId, useState, type FormEvent } from "react"
import { ArrowDownToLine, ArrowUpRight, RotateCcw, Send } from "lucide-react"
import { LinkedinIcon, GithubIcon } from "@/components/brand-icons"
import { profile } from "@/lib/content"
import { Reveal } from "@/components/site/motion-primitives"
import { CopyEmail } from "@/components/sections/hero"
import { cn } from "@/lib/utils"

const topics = ["Hiring for an APM role", "Product chat", "Feedback on my work"]

function Plane({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 30" className={className} aria-hidden>
      <path d="M1 15 L47 1 L23 29 L20 18 Z" fill="var(--surface)" stroke="var(--foreground)" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M20 18 L47 1" stroke="var(--foreground)" strokeOpacity=".5" strokeWidth="1" />
      <path d="M20 18 L17 25 L23 29" fill="var(--accent-soft)" stroke="var(--foreground)" strokeWidth="1" strokeLinejoin="round" />
    </svg>
  )
}

/** Inspired by a "postcard → paper plane" interaction, rebuilt as a light SVG flight. Opens the visitor's mail app. */
function NoteComposer() {
  const reduce = useReducedMotion()
  const id = useId()
  const [topic, setTopic] = useState(topics[0])
  const [note, setNote] = useState("")
  const [stage, setStage] = useState<"compose" | "fly" | "sent">("compose")

  const send = (e: FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`${topic} — via your portfolio`)
    const body = encodeURIComponent(note || "Hi Krishna,\n\n")
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setStage(reduce ? "sent" : "fly")
    if (!reduce) window.setTimeout(() => setStage("sent"), 1300)
  }

  return (
    <div className="card relative overflow-hidden p-6 sm:p-7">
      <AnimatePresence mode="wait" initial={false}>
        {stage === "compose" && (
          <motion.form
            key="compose"
            onSubmit={send}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.92, rotate: -3, y: -10 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center justify-between">
              <p className="eyebrow">To: {profile.name}</p>
              <p className="font-mono text-[11px] text-muted-foreground">Opens your mail app</p>
            </div>
            <fieldset className="mt-5">
              <legend className="text-[14px] font-medium">What is this about?</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {topics.map((t) => (
                  <label
                    key={t}
                    className={cn(
                      "inline-flex min-h-11 cursor-pointer items-center rounded-full border px-4 text-[13.5px] transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent",
                      topic === t ? "border-ink bg-ink text-ink-foreground" : "border-border hover:border-foreground/40",
                    )}
                  >
                    <input type="radio" name="topic" value={t} checked={topic === t} onChange={() => setTopic(t)} className="sr-only" />
                    {t}
                  </label>
                ))}
              </div>
            </fieldset>
            <label htmlFor={`${id}-note`} className="mt-6 block text-[14px] font-medium">
              Your note
            </label>
            <textarea
              id={`${id}-note`}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={4}
              placeholder="Hi Krishna, I'm hiring for…"
              className="mt-2 w-full resize-none rounded-xl border border-foreground/30 bg-background px-4 py-3 text-[15px] leading-relaxed transition-colors placeholder:text-muted-foreground focus:border-accent"
            />
            <button
              type="submit"
              className="group mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-ink text-[15px] font-medium text-ink-foreground transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
            >
              Fold it into a plane and send
              <Send className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
            </button>
          </motion.form>
        )}

        {stage === "fly" && (
          <motion.div key="fly" className="relative h-[360px]" initial={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute left-1/2 top-0 h-[360px] w-[400px] -translate-x-1/2">
            <svg className="absolute inset-0" width="400" height="360" viewBox="0 0 400 360" aria-hidden>
              <motion.path
                d="M60 300 C 140 300, 160 120, 250 150 S 360 60, 380 30"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="1.5"
                strokeDasharray="4 6"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
              />
            </svg>
            <motion.div
              className="absolute left-0 top-0 w-12"
              style={{ offsetPath: "path('M60 300 C 140 300, 160 120, 250 150 S 360 60, 380 30')", offsetRotate: "auto" }}
              initial={{ offsetDistance: "0%" }}
              animate={{ offsetDistance: "100%" }}
              transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
            >
              <Plane className="w-full" />
            </motion.div>
            </div>
            <p className="absolute inset-x-0 bottom-2 text-center text-sm text-muted-foreground" role="status">Sending…</p>
          </motion.div>
        )}

        {stage === "sent" && (
          <motion.div
            key="sent"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="flex h-[360px] flex-col items-center justify-center text-center"
            role="status"
          >
            <motion.div
              initial={{ scale: 0.6, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 380, damping: 16 }}
              className="w-14"
            >
              <Plane className="w-full" />
            </motion.div>
            <p className="mt-6 text-xl font-medium tracking-[-0.02em]">Your note is ready in your mail app.</p>
            <p className="mt-2 max-w-xs text-[15px] text-muted-foreground">
              If nothing opened, email me directly at {profile.email}.
            </p>
            <button
              type="button"
              onClick={() => setStage("compose")}
              className="mt-6 inline-flex h-11 items-center gap-2 rounded-full border border-border px-4 text-sm font-medium hover:border-foreground/40"
            >
              <RotateCcw className="size-3.5" aria-hidden /> Write another
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Contact({ index = "05" }: { index?: string }) {
  return (
    <section id="contact" className="mx-auto max-w-[1200px] scroll-mt-24 px-5 pb-24 pt-28 sm:px-8 md:pb-32 md:pt-40" aria-labelledby="contact-heading">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
        <Reveal className="lg:col-span-6">
          <p className="eyebrow flex items-center gap-3">
            <span className="text-foreground">{index}</span>
            <span className="h-px w-8 bg-border" aria-hidden />
            Contact
          </p>
          <h2 id="contact-heading" className="display mt-5 text-balance text-[clamp(40px,5vw,68px)]">
            Let&apos;s build something people <span className="serif-em text-accent">come back to.</span>
          </h2>
          <p className="mt-6 max-w-md text-[17px] leading-relaxed text-muted-foreground">
            I&apos;m open to {profile.openTo}. I&apos;m based in Bangalore. Email is the fastest way to reach me.
          </p>
          <div className="mt-8">
            <CopyEmail className="text-base text-foreground" />
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full border border-border px-5 text-sm font-medium hover:border-foreground/40">
              <LinkedinIcon className="size-4" /> LinkedIn <ArrowUpRight className="size-3.5" aria-hidden />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full border border-border px-5 text-sm font-medium hover:border-foreground/40">
              <GithubIcon className="size-4" /> GitHub <ArrowUpRight className="size-3.5" aria-hidden />
            </a>
            <a href={profile.cv} download={profile.cvFile} className="inline-flex h-11 items-center gap-2 rounded-full border border-border px-5 text-sm font-medium hover:border-foreground/40">
              <ArrowDownToLine className="size-4" aria-hidden /> CV
            </a>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-6">
          <NoteComposer />
        </Reveal>
      </div>
    </section>
  )
}
