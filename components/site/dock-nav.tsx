"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react"
import { useEffect, useRef, useState } from "react"
import { ArrowDownToLine, Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { profile } from "@/lib/content"
import { ThemeToggle } from "@/components/theme-toggle"
import { goHome } from "@/components/smooth-scroll"

const links = [
  { href: "/#work", label: "Work" },
  { href: "/case-study", label: "Emoline", match: "/case-study" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
  { href: "/#contact", label: "Contact" },
]

/** Proximity: 1 when the pointer is over the item, easing to 0 at 120px away (smoothstep). */
function useProximity(mx: MotionValue<number>, ref: React.RefObject<HTMLElement | null>) {
  const raw = useTransform(mx, (x) => {
    const r = ref.current?.getBoundingClientRect()
    if (!r || !Number.isFinite(x)) return 0
    const d = Math.min(1, Math.abs(x - (r.left + r.width / 2)) / 120)
    const s = 1 - d
    return s * s * (3 - 2 * s)
  })
  return useSpring(raw, { stiffness: 320, damping: 26, mass: 0.5 })
}

const MotionLink = motion.create(Link)

type Bubble = { id: number; x: number; size: number; drift: number; delay: number }

/** Small bubbles that float up out of a nav item and pop. */
function Bubbles({ items }: { items: Bubble[] }) {
  return (
    <span className="pointer-events-none absolute inset-x-0 top-0 h-0" aria-hidden>
      <AnimatePresence>
        {items.map((b) => (
          <motion.span
            key={b.id}
            className="absolute rounded-full border border-accent/60 bg-accent/15"
            style={{ left: `${b.x}%`, width: b.size, height: b.size, marginLeft: -b.size / 2 }}
            initial={{ y: 4, opacity: 0, scale: 0.3 }}
            animate={{ y: -26 - b.size * 1.4, x: b.drift, opacity: [0, 1, 1, 0], scale: [0.3, 1, 1, 1.5] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, delay: b.delay, ease: [0.2, 0.7, 0.3, 1] }}
          />
        ))}
      </AnimatePresence>
    </span>
  )
}

let bubbleId = 0

function DockLink({
  href,
  label,
  active,
  hovered,
  onHover,
  mx,
  enabled,
}: {
  href: string
  label: string
  active: boolean
  hovered: boolean
  onHover: () => void
  mx: MotionValue<number>
  enabled: boolean
}) {
  const ref = useRef<HTMLAnchorElement>(null)
  const k = useProximity(mx, ref)
  const pad = useTransform(k, [0, 1], [14, 21])
  const y = useTransform(k, [0, 1], [0, 2])
  const paddingInline = useMotionTemplate`${pad}px`
  const [bubbles, setBubbles] = useState<Bubble[]>([])

  const blow = (count: number) => {
    if (!enabled) return
    const fresh = Array.from({ length: count }, (_, i) => ({
      id: ++bubbleId,
      x: 20 + Math.random() * 60,
      size: 4 + Math.random() * 6,
      drift: (Math.random() - 0.5) * 18,
      delay: i * 0.06,
    }))
    setBubbles((b) => [...b, ...fresh])
    window.setTimeout(() => setBubbles((b) => b.filter((x) => !fresh.includes(x))), 1300)
  }

  return (
    <MotionLink
      ref={ref}
      href={href}
      aria-current={active ? "page" : undefined}
      style={enabled ? { paddingInline, y } : { paddingInline: 14 }}
      onPointerEnter={() => {
        onHover()
        blow(3)
      }}
      onFocus={onHover}
      onClick={() => blow(7)}
      whileTap={enabled ? { scale: 0.92 } : undefined}
      className={cn(
        "relative isolate flex h-9 items-center rounded-[12px] text-[13.5px] font-medium transition-colors duration-200",
        active ? "text-ink-foreground" : hovered ? "text-foreground" : "text-foreground/70",
      )}
    >
      {hovered && !active && (
        <motion.span
          layoutId="dock-hover"
          className="absolute inset-0 -z-20 rounded-[12px] border border-accent/35 bg-accent/[0.13] shadow-[0_6px_16px_-8px_rgba(11,92,173,0.55)]"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ type: "spring", stiffness: 520, damping: 22, mass: 0.6 }}
        />
      )}
      {active && (
        <motion.span
          layoutId="dock-active"
          className="absolute inset-0 -z-10 rounded-[12px] bg-ink shadow-[0_8px_20px_-8px_rgba(30,64,175,0.8)]"
          transition={{ type: "spring", stiffness: 420, damping: 30 }}
        />
      )}
      <motion.span
        className="relative inline-block"
        animate={enabled && hovered ? { y: -1.5, scale: 1.06 } : { y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 500, damping: 20 }}
      >
        {label}
      </motion.span>
      <Bubbles items={bubbles} />
    </MotionLink>
  )
}

export function DockNav() {
  const pathname = usePathname()
  const reduce = useReducedMotion()
  const mx = useMotionValue(Number.POSITIVE_INFINITY)
  const [fine, setFine] = useState(false)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hover, setHover] = useState<string | null>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)")
    const update = () => setFine(mq.matches)
    update()
    mq.addEventListener("change", update)
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      mq.removeEventListener("change", update)
      window.removeEventListener("scroll", onScroll)
    }
  }, [])

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    menuRef.current?.querySelector("a")?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      setOpen(false)
      toggleRef.current?.focus()
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [open])

  const enabled = fine && !reduce
  const isActive = (match?: string) => !!match && pathname.startsWith(match)

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:pt-4">
      <nav
        aria-label="Primary"
        onPointerMove={(e) => enabled && mx.set(e.clientX)}
        onPointerLeave={() => mx.set(Number.POSITIVE_INFINITY)}
        className={cn(
          "pointer-events-auto flex w-full max-w-[1200px] items-center justify-between gap-2 rounded-[20px] border p-1.5 transition-[background-color,border-color,box-shadow] duration-300 md:w-auto",
          scrolled || open
            ? "border-border bg-background/75 shadow-[0_10px_30px_-18px_rgba(0,0,0,0.35)] backdrop-blur-xl"
            : "border-transparent bg-background/40 backdrop-blur-md",
        )}
      >
        <Link
          href="/"
          onClick={goHome}
          className="flex h-9 items-center gap-2.5 rounded-full pl-2.5 pr-3 text-[14px] font-semibold tracking-[-0.02em]"
          aria-label="M Krishna, back to the top of the home page"
        >
          <span className="grid size-6 place-items-center rounded-[8px] bg-ink font-mono text-[10px] font-medium text-ink-foreground">
            MK
          </span>
          <span className="md:hidden lg:inline">M Krishna</span>
        </Link>

        <div className="isolate hidden items-center gap-0.5 md:flex" onPointerLeave={() => setHover(null)} onBlur={() => setHover(null)}>
          {links.map((l) => (
            <DockLink key={l.href} {...l} active={isActive(l.match)} hovered={hover === l.href} onHover={() => setHover(l.href)} mx={mx} enabled={enabled} />
          ))}
        </div>

        <div className="flex items-center gap-1">
          <a
            href={profile.cv}
            download={profile.cvFile}
            className="hidden h-9 items-center gap-1.5 rounded-[12px] bg-ink px-4 text-[13.5px] font-medium text-ink-foreground transition-transform duration-200 hover:-translate-y-px active:translate-y-0 sm:inline-flex"
          >
            <ArrowDownToLine className="size-3.5" aria-hidden />
            CV
          </a>
          <ThemeToggle />
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-11 items-center justify-center rounded-full border border-border md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={menuRef}
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto absolute inset-x-3 top-[64px] origin-top rounded-3xl border border-border bg-background/95 p-3 shadow-xl backdrop-blur-xl md:hidden"
          >
            <ul className="grid">
              {[{ href: "/", label: "Home", match: undefined as string | undefined }, ...links].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={(e) => {
                      if (l.href === "/") goHome(e)
                      setOpen(false)
                    }}
                    className="flex items-center justify-between rounded-2xl px-4 py-3.5 text-lg font-medium tracking-[-0.02em] hover:bg-surface-2"
                    aria-current={isActive(l.match) ? "page" : undefined}
                  >
                    {l.label}
                    {isActive(l.match) && <span className="size-1.5 rounded-full bg-accent" aria-hidden />}
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href={profile.cv}
              download={profile.cvFile}
              className="mt-2 flex h-12 items-center justify-center gap-2 rounded-2xl bg-ink text-[15px] font-medium text-ink-foreground"
            >
              <ArrowDownToLine className="size-4" aria-hidden /> Download CV
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
