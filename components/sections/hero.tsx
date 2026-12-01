"use client"

import Link from "next/link"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { useEffect, useState } from "react"
import { ArrowDownToLine, ArrowRight, Check, Copy } from "lucide-react"
import { LineReveal, EASE_OUT } from "@/components/site/motion-primitives"
import { profile, playStoreUrl } from "@/lib/content"
import { cn } from "@/lib/utils"
import Magnet from "@/components/reactbits/Magnet"
import { LinkedinIcon, GithubIcon } from "@/components/brand-icons"

function LocalTime() {
  const [time, setTime] = useState<string | null>(null)
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: profile.timezone })
    const tick = () => setTime(fmt.format(new Date()))
    tick()
    const id = window.setInterval(tick, 30_000)
    return () => window.clearInterval(id)
  }, [])
  return <span className="tabular-nums">{time ?? "--:--"} IST</span>
}

export function CopyEmail({ className }: { className?: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }
  return (
    <>
    <span className="sr-only" aria-live="polite">{copied ? "Email copied" : ""}</span>
    <button
      type="button"
      onClick={copy}
      className={cn("inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground", className)}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={copied ? "y" : "n"}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.16 }}
          className="inline-flex items-center gap-2"
        >
          {copied ? <Check className="size-3.5 text-live" /> : <Copy className="size-3.5" />}
          {copied ? "Copied to clipboard" : profile.email}
        </motion.span>
      </AnimatePresence>
    </button>
    </>
  )
}

const status = [
  { mark: "A", title: "Airlearn · Unacademy Group", sub: "Product Operations Intern", tag: "In role", live: true, href: "/#experience" },
  { mark: "E", title: "Emoline", sub: "Consumer journaling app", tag: "Live on Play", live: true, href: playStoreUrl },
  { mark: "C", title: "Clearance", sub: "OAuth guides for AI agents", tag: "Live", live: true, href: "https://clearance-sigma-nine.vercel.app/" },
  { mark: "N", title: "Google Adversarial Nibbler", sub: "~150 selected of 7,000+", tag: "Selected", href: "/work#research" },
  { mark: "P", title: "Brain tumour detection", sub: "AI medical imaging", tag: "Patent filed", href: "/work#research" },
]

function StatusPanel() {
  const reduce = useReducedMotion()
  const [hover, setHover] = useState<number | null>(null)
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.35, ease: EASE_OUT }}
      className="card overflow-hidden"
    >
      <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
        <p className="eyebrow">Now shipping</p>
        <p className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
          <span className="size-1.5 rounded-full bg-live" aria-hidden /> Updated regularly
        </p>
      </div>
      <motion.ul
        className="p-2"
        onPointerLeave={() => setHover(null)}
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: reduce ? 0 : 0.06, delayChildren: 0.55 } } }}
      >
        {status.map((s, i) => {
          const external = s.href.startsWith("http")
          const Row = (
            <>
              {hover === i && (
                <motion.span
                  layoutId="status-ring"
                  className="absolute inset-0 rounded-xl bg-surface-2"
                  transition={{ type: "spring", stiffness: 500, damping: 38 }}
                />
              )}
              <span className="relative grid size-9 shrink-0 place-items-center rounded-lg border border-border bg-background font-mono text-xs">
                {s.mark}
              </span>
              <span className="relative min-w-0 flex-1">
                <span className="block truncate text-[14.5px] font-medium tracking-[-0.01em]">{s.title}</span>
                <span className="block truncate text-[13px] text-muted-foreground">{s.sub}</span>
              </span>
              <span
                className={cn(
                  "relative inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px]",
                  s.live ? "border-live/30 text-live" : "border-border text-muted-foreground",
                )}
              >
                {s.live && <span className="size-1.5 rounded-full bg-live" aria-hidden />}
                {s.tag}
              </span>
            </>
          )
          const cls = "relative flex items-center gap-3 rounded-xl px-3 py-2.5 outline-offset-0"
          return (
            <motion.li
              key={s.title}
              onPointerEnter={() => setHover(i)}
              onFocus={() => setHover(i)}
              variants={{
                hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.97 },
                show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 380, damping: 30 } },
              }}
            >
              {external ? (
                <a href={s.href} target="_blank" rel="noreferrer" className={cls}>
                  {Row}
                </a>
              ) : (
                <Link href={s.href} className={cls}>
                  {Row}
                </Link>
              )}
            </motion.li>
          )
        })}
      </motion.ul>
    </motion.div>
  )
}

const doing = ["write the PRD", "run UAT and sign-off", "own the go/no-go call", "evaluate AI output", "ship to Google Play"]
const places = [
  { mark: "A", name: "Airlearn · Unacademy Group", note: "Product Ops" },
  { mark: "I", name: "Infosys", note: "AI intern" },
  { mark: "G", name: "Google Adversarial Nibbler", note: "Red-teamer" },
]

/** Fills the space under the hero buttons: a rotating "what I do" line and where I've worked. */
function HeroExtras() {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  useEffect(() => {
    if (reduce) return
    const id = window.setInterval(() => setI((n) => (n + 1) % doing.length), 2200)
    return () => window.clearInterval(id)
  }, [reduce])

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.6, ease: EASE_OUT }}
      className="mt-10 border-t border-border pt-7"
    >
      <p className="flex flex-wrap items-baseline gap-x-2 text-[clamp(20px,2vw,24px)] font-medium tracking-[-0.02em]">
        <span className="text-muted-foreground">On a typical week I</span>
        <span className="relative inline-flex h-[1.3em] min-w-[12ch] overflow-hidden align-bottom">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={doing[i]}
              className="serif-em whitespace-nowrap text-accent"
              initial={reduce ? { opacity: 0 } : { y: "100%", opacity: 0, filter: "blur(4px)" }}
              animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
              exit={reduce ? { opacity: 0 } : { y: "-100%", opacity: 0, filter: "blur(4px)" }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
            >
              {doing[i]}.
            </motion.span>
          </AnimatePresence>
        </span>
      </p>
      <p className="eyebrow mt-7">Where I&apos;ve done it</p>
      <motion.ul
        className="mt-3 flex flex-wrap gap-2"
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.8 } } }}
      >
        {places.map((p) => (
          <motion.li
            key={p.name}
            variants={{
              hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.85 },
              show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 420, damping: 22 } },
            }}
            whileHover={reduce ? undefined : { y: -3, scale: 1.03 }}
            className="cursor-target flex items-center gap-2.5 rounded-[14px] border border-border bg-surface py-1.5 pl-1.5 pr-3.5"
          >
            <span className="grid size-8 place-items-center rounded-[10px] bg-ink font-mono text-[11px] text-ink-foreground">{p.mark}</span>
            <span className="leading-tight">
              <span className="block text-[13.5px] font-medium">{p.name}</span>
              <span className="block text-[11.5px] text-muted-foreground">{p.note}</span>
            </span>
          </motion.li>
        ))}
      </motion.ul>
    </motion.div>
  )
}

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-28 sm:pt-32 md:pt-40" aria-labelledby="hero-heading">
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10" aria-hidden />
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center gap-x-5 gap-y-3 font-mono text-[12px] text-muted-foreground"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-foreground">
            <span className="live-dot" aria-hidden />
            <span className="sm:hidden">Open to APM roles</span>
            <span className="hidden sm:inline">Open to {profile.openTo}</span>
          </span>
          <span>{profile.location}</span>
          <LocalTime />
        </motion.div>

        <div className="mt-10 lg:mt-14">
          <p className="text-[15px] font-medium text-muted-foreground">
            {profile.name} — {profile.role}
          </p>
          <h1 id="hero-heading" className="display mt-4 text-[clamp(42px,7.4vw,104px)]">
            <LineReveal
              delay={0.1}
              lines={[
                "I turn fuzzy problems",
                <>
                  into products <span className="serif-em text-accent">people use.</span>
                </>,
              ]}
            />
          </h1>
        </div>

        <div className="mt-10 grid gap-12 lg:mt-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: EASE_OUT }}
              className="max-w-[34rem] text-pretty text-[17px] leading-relaxed text-muted-foreground sm:text-lg"
            >
              Product Operations at <span className="text-foreground">Airlearn (Unacademy Group)</span>, running
              requirements-to-release for AI learning features. On my own I took{" "}
              <span className="text-foreground">Emoline</span> from PRD to Google Play and shipped{" "}
              <span className="text-foreground">Clearance</span> for AI-agent builders.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.42, ease: EASE_OUT }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <Magnet padding={60} magnetStrength={4} maxOffset={10}>
                <Link
                  href="/#work"
                  className="group inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-[15px] font-medium text-ink-foreground shadow-[0_12px_30px_-12px_rgba(30,64,175,0.7)] transition-shadow duration-300 hover:shadow-[0_18px_40px_-12px_rgba(30,64,175,0.85)]"
                >
                  See the work
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
                </Link>
              </Magnet>
              <Magnet padding={60} magnetStrength={4} maxOffset={10}>
                <a
                  href={profile.cv}
                  download={profile.cvFile}
                  className="group inline-flex h-12 items-center gap-2 rounded-full border border-border bg-surface px-6 text-[15px] font-medium transition-colors hover:border-foreground/40"
                >
                  <ArrowDownToLine className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden />
                  Download CV
                </a>
              </Magnet>
              <Magnet padding={50} magnetStrength={3} maxOffset={12} tilt={8} scale={1.08}>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="M Krishna on LinkedIn (opens in a new tab)"
                  title="LinkedIn"
                  className="grid size-12 place-items-center rounded-full border border-border bg-surface text-[#0a66c2] transition-[background-color,color,border-color] duration-300 hover:border-[#0a66c2] hover:bg-[#0a66c2] hover:text-white dark:text-[#70b5f9]"
                >
                  <LinkedinIcon className="size-5" />
                </a>
              </Magnet>
              <Magnet padding={50} magnetStrength={3} maxOffset={12} tilt={8} scale={1.08}>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="M Krishna on GitHub (opens in a new tab)"
                  title="GitHub"
                  className="grid size-12 place-items-center rounded-full border border-border bg-surface transition-[background-color,color,border-color] duration-300 hover:border-foreground hover:bg-foreground hover:text-background"
                >
                  <GithubIcon className="size-5" />
                </a>
              </Magnet>
            </motion.div>
            <HeroExtras />
          </div>

          <div className="lg:col-span-6 xl:col-span-5 xl:col-start-8">
            <StatusPanel />
          </div>
        </div>
      </div>
    </section>
  )
}
