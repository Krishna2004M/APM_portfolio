"use client"

import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { useEffect, useId, useRef, useState, type ReactNode } from "react"
import { createPortal } from "react-dom"
import { X } from "lucide-react"
import { setScrollLocked } from "@/components/smooth-scroll"
import { cn } from "@/lib/utils"

/**
 * The site's pop-up. Springs up from slightly below with a small overshoot,
 * leaves faster than it arrived, traps focus, closes on Escape or backdrop click,
 * and hands focus back to whatever opened it.
 */
export function PopDialog({
  open,
  onClose,
  title,
  eyebrow,
  children,
  className,
  size = "md",
}: {
  open: boolean
  onClose: () => void
  title: ReactNode
  eyebrow?: ReactNode
  children: ReactNode
  className?: string
  size?: "md" | "lg"
}) {
  const reduce = useReducedMotion()
  const panelRef = useRef<HTMLDivElement>(null)
  const returnTo = useRef<HTMLElement | null>(null)
  const titleId = useId()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  useEffect(() => {
    if (!open) return
    returnTo.current = document.activeElement as HTMLElement | null
    setScrollLocked(true)
    const t = window.setTimeout(() => panelRef.current?.querySelector<HTMLElement>("[data-autofocus], button, a")?.focus(), 60)

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault()
        onClose()
        return
      }
      if (e.key !== "Tab" || !panelRef.current) return
      const items = [...panelRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), [tabindex='0']")]
      if (!items.length) return
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener("keydown", onKey)
    return () => {
      window.clearTimeout(t)
      document.removeEventListener("keydown", onKey)
      setScrollLocked(false)
      returnTo.current?.focus?.()
    }
  }, [open, onClose])

  if (!mounted) return null

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80] flex items-end justify-center p-3 sm:items-center sm:p-6">
          <motion.div
            className="absolute inset-0 bg-black/40 backdrop-blur-md dark:bg-[#020617]/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.18 } }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            aria-hidden
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className={cn(
              "relative max-h-[88svh] w-full overflow-y-auto rounded-[28px] border border-border bg-surface p-6 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.5)] sm:p-9",
              size === "lg" ? "max-w-4xl" : "max-w-2xl",
              className,
            )}
            data-lenis-prevent
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.97, transition: { duration: 0.18, ease: [0.3, 0, 1, 1] } }}
            transition={reduce ? { duration: 0.15 } : { type: "spring", stiffness: 380, damping: 30, mass: 0.9 }}
          >
            <div className="flex items-start justify-between gap-6">
              <div className="min-w-0">
                {eyebrow && <div className="eyebrow">{eyebrow}</div>}
                <h2 id={titleId} className="mt-2 text-[clamp(26px,3.4vw,40px)] font-medium leading-[1.05] tracking-[-0.03em]">
                  {title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                data-autofocus
                className="grid size-11 shrink-0 place-items-center rounded-full border border-border bg-background transition-transform duration-150 hover:rotate-90 hover:border-foreground/40"
                aria-label="Close"
              >
                <X className="size-4" />
              </button>
            </div>
            <motion.div
              className="mt-6"
              initial={reduce ? false : "hidden"}
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.05, delayChildren: 0.08 } } }}
            >
              {children}
            </motion.div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

/** Keeps the last non-null value so a dialog's content stays put during its exit animation. */
export function useLastDefined<T>(value: T | null): T | null {
  const ref = useRef<T | null>(value)
  if (value !== null) ref.current = value
  return value === null ? ref.current : value
}

/** Child block of a PopDialog that rises in on the dialog's stagger. */
export function PopItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 420, damping: 32 } } }}
    >
      {children}
    </motion.div>
  )
}
