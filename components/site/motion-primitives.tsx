"use client"

import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type HTMLMotionProps,
} from "motion/react"
import { useEffect, useRef, type PointerEvent, type ReactNode } from "react"
import { cn } from "@/lib/utils"

export const EASE_OUT = [0.16, 1, 0.3, 1] as const

/** The one entrance used across the site: fade, small rise, slight blur. Runs once. */
export function Reveal({
  children,
  delay = 0,
  y = 16,
  className,
  as = "div",
  ...rest
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
  as?: "div" | "section" | "li" | "article" | "p" | "span"
} & Omit<HTMLMotionProps<"div">, "children">) {
  const reduce = useReducedMotion()
  const Comp = motion[as] as typeof motion.div
  return (
    <Comp
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y, scale: 0.97, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: reduce ? 0.2 : 0.6, delay, ease: EASE_OUT }}
      {...rest}
    >
      {children}
    </Comp>
  )
}

/**
 * Masked line reveal for headlines. Each line slides up from behind a clip.
 * Text stays in the DOM in reading order, so screen readers get the full sentence.
 */
export function LineReveal({
  lines,
  className,
  lineClassName,
  delay = 0,
  stagger = 0.08,
}: {
  lines: ReactNode[]
  className?: string
  lineClassName?: string
  delay?: number
  stagger?: number
}) {
  const reduce = useReducedMotion()
  return (
    <span className={className}>
      {lines.map((line, i) => (
        <span key={i} className={cn("block overflow-hidden pb-[0.12em] -mb-[0.12em]", lineClassName)}>
          <motion.span
            className="block"
            initial={reduce ? { opacity: 0 } : { y: "105%" }}
            animate={reduce ? { opacity: 1 } : { y: "0%" }}
            transition={{ duration: reduce ? 0.2 : 0.85, delay: delay + i * stagger, ease: EASE_OUT }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

/** Spring-driven counter that writes straight to the DOM (no re-render per frame). */
export function NumberTicker({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  className,
}: {
  value: number
  decimals?: number
  prefix?: string
  suffix?: string
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const reduce = useReducedMotion()
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" })
  const mv = useMotionValue(0)
  const spring = useSpring(mv, { stiffness: 90, damping: 20, restDelta: 0.01 })
  const format = (n: number) =>
    prefix +
    new Intl.NumberFormat("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(n) +
    suffix

  useEffect(() => {
    if (!inView) return
    if (reduce) {
      if (ref.current) ref.current.textContent = format(value)
      return
    }
    mv.set(value)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce, value])

  useEffect(
    () =>
      spring.on("change", (v) => {
        if (ref.current) ref.current.textContent = format(v)
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [spring],
  )

  return (
    <span className={className}>
      <span ref={ref} className="tabular-nums" aria-hidden>
        {format(reduce ? value : 0)}
      </span>
      <span className="sr-only">{format(value)}</span>
    </span>
  )
}

/** Pointer-follow spotlight: sets --mx / --my used by the .spotlight class. */
export function spotlightHandler(e: PointerEvent<HTMLElement>) {
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  el.style.setProperty("--mx", `${e.clientX - r.left}px`)
  el.style.setProperty("--my", `${e.clientY - r.top}px`)
}
