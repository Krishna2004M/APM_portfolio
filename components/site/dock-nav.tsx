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

const links = [
  { href: "/#work", label: "Work", match: "/work" },
  { href: "/case-study", label: "Emoline", match: "/case-study" },
  { href: "/#experience", label: "Experience" },
  { href: "/about", label: "About", match: "/about" },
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

function DockLink({
  href,
  label,
  active,
  mx,
  enabled,
}: {
  href: string
  label: string
  active: boolean
  mx: MotionValue<number>
  enabled: boolean
}) {
  const ref = useRef<HTMLAnchorElement>(null)
  const k = useProximity(mx, ref)
  const pad = useTransform(k, [0, 1], [14, 21])
  const y = useTransform(k, [0, 1], [0, 2])
  const paddingInline = useMotionTemplate`${pad}px`

  return (
    <MotionLink
      ref={ref}
      href={href}
      aria-current={active ? "page" : undefined}
      style={enabled ? { paddingInline, y } : { paddingInline: 14 }}
      className={cn(
        "relative isolate flex h-9 items-center rounded-full text-[13.5px] font-medium transition-colors",
        active ? "text-ink-foreground" : "text-foreground/70 hover:text-foreground",
      )}
    >
      {active && (
        <motion.span
          layoutId="dock-active"
          className="absolute inset-0 -z-10 rounded-full bg-ink"
          transition={{ type: "spring", stiffness: 420, damping: 34 }}
        />
      )}
      <span className="relative">{label}</span>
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
          "pointer-events-auto flex w-full max-w-[1200px] items-center justify-between gap-2 rounded-full border p-1.5 transition-[background-color,border-color,box-shadow] duration-300 md:w-auto",
          scrolled || open
            ? "border-border bg-background/75 shadow-[0_10px_30px_-18px_rgba(0,0,0,0.35)] backdrop-blur-xl"
            : "border-transparent bg-background/40 backdrop-blur-md",
        )}
      >
        <Link
          href="/"
          className="flex h-9 items-center gap-2.5 rounded-full pl-2.5 pr-3 text-[14px] font-semibold tracking-[-0.02em]"
          aria-label="M Krishna, home"
        >
          <span className="grid size-6 place-items-center rounded-full bg-ink font-mono text-[10px] font-medium text-ink-foreground">
            MK
          </span>
          <span className="md:hidden lg:inline">M Krishna</span>
        </Link>

        <div className="isolate hidden items-center md:flex">
          {links.map((l) => (
            <DockLink key={l.href} {...l} active={isActive(l.match)} mx={mx} enabled={enabled} />
          ))}
        </div>

        <div className="flex items-center gap-1">
          <a
            href={profile.cv}
            download={profile.cvFile}
            className="hidden h-9 items-center gap-1.5 rounded-full bg-ink px-4 text-[13.5px] font-medium text-ink-foreground transition-transform duration-200 hover:-translate-y-px active:translate-y-0 sm:inline-flex"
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
                    onClick={() => setOpen(false)}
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
