"use client"

import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { useEffect, useId, useState, type FormEvent } from "react"
import { Printer, RotateCcw, Scissors } from "lucide-react"
import { profile } from "@/lib/content"
import { cn } from "@/lib/utils"

const orderTypes = ["APM role", "Product Analyst", "AI PM role", "Just a chat"]

const items = [
  { qty: 1, name: "Consumer app, PRD to Google Play", ref: "Emoline" },
  { qty: 1, name: "AI developer tool, shipped", ref: "Clearance" },
  { qty: 1, name: "Release owner, go/no-go calls", ref: "Airlearn" },
  { qty: 1, name: "AI red-teamer, ~150 of 7,000+", ref: "Google" },
  { qty: 1, name: "NLP paper + provisional patent", ref: "Research" },
]

const line = {
  hidden: { opacity: 0, x: -6 },
  show: { opacity: 1, x: 0, transition: { duration: 0.18 } },
}

function Barcode() {
  const bars = "1101001011101101001101011100101101011011001011101001011011010011"
  return (
    <div className="flex h-10 items-stretch gap-[1.5px]" aria-hidden>
      {bars.split("").map((b, i) => (
        <span key={i} className={cn("bg-[#1a1a1a]", b === "1" ? (i % 3 ? "w-[2px]" : "w-[3px]") : "w-px opacity-20")} />
      ))}
    </div>
  )
}

/**
 * Contact as a receipt: it prints out of a slot when scrolled into view, lines tick in,
 * and "Tear off & send" rips it away and opens the visitor's mail app with the note.
 */
export function Receipt() {
  const reduce = useReducedMotion()
  const id = useId()
  const [order, setOrder] = useState(orderTypes[0])
  const [note, setNote] = useState("")
  const [stage, setStage] = useState<"print" | "torn">("print")
  const [printKey, setPrintKey] = useState(0)
  const [today, setToday] = useState("")
  const [inView, setInView] = useState(false)
  const [printed, setPrinted] = useState(false)

  useEffect(() => {
    setToday(new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric" }).format(new Date()))
  }, [])

  const send = (e: FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`${order} — via your portfolio`)
    const body = encodeURIComponent(note || "Hi Krishna,\n\n")
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setStage("torn")
  }

  const reprint = () => {
    setNote("")
    setPrinted(false)
    setStage("print")
    setPrintKey((k) => k + 1)
  }

  return (
    <div className="relative mx-auto w-full max-w-[420px]">
      {/* Printer body */}
      <div className="relative z-20 rounded-[22px] border border-border bg-surface-2 px-5 pb-4 pt-4 shadow-[0_20px_40px_-24px_rgba(0,0,0,0.5)]">
        <div className="flex items-center justify-between">
          <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
            <Printer className="size-3.5" aria-hidden /> Hiring receipt
          </p>
          <span className="flex items-center gap-1.5 font-mono text-[10.5px] text-muted-foreground">
            <span className={cn("size-2 rounded-full", inView && !printed ? "live-dot" : printed ? "bg-live" : "bg-border")} aria-hidden />
            {stage === "torn" ? "Sent" : printed ? "Printed" : inView ? "Printing" : "Ready"}
          </span>
        </div>
        <div className="mt-3 h-2.5 rounded-full bg-[#050b1c] shadow-[inset_0_2px_3px_rgba(0,0,0,0.8)]" aria-hidden />
      </div>

      {/* Paper coming out of the slot */}
      <motion.div
        className="relative -mt-3 min-h-[200px] overflow-hidden px-4 pb-6"
        onViewportEnter={() => setInView(true)}
        viewport={{ once: true, margin: "0px 0px -20% 0px" }}
      >
        <AnimatePresence mode="wait" initial={false}>
          {stage === "print" ? (
            <motion.form
              key={`paper-${printKey}`}
              onSubmit={send}
              onAnimationComplete={() => inView && setPrinted(true)}
              className="receipt-paper relative mx-auto w-full pb-6 pt-7 font-mono text-[12.5px] text-[#1a1a1a]"
              initial={reduce ? { opacity: 0 } : { y: "-100%" }}
              animate={!inView ? undefined : reduce ? { opacity: 1 } : { y: ["-100%", "-72%", "-70%", "-42%", "-40%", "-12%", "0%"] }}
              transition={reduce ? { duration: 0.2 } : { duration: 1.6, times: [0, 0.2, 0.3, 0.5, 0.6, 0.85, 1], ease: "easeOut" }}
              exit={
                reduce
                  ? { opacity: 0 }
                  : { y: 140, rotate: 7, x: 30, opacity: 0, transition: { duration: 0.55, ease: [0.5, 0, 0.75, 0] } }
              }
            >
              <motion.div
                className="px-6"
                initial="hidden"
                animate={inView ? "show" : "hidden"}
                variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: reduce ? 0 : 0.9 } } }}
              >
                <motion.p variants={line} className="text-center text-[15px] font-bold tracking-[0.14em]">
                  M KRISHNA
                </motion.p>
                <motion.p variants={line} className="text-center text-[11px] uppercase tracking-[0.1em] text-[#555]">
                  Associate Product Manager · Bangalore
                </motion.p>
                <motion.p variants={line} className="mt-3 flex justify-between text-[11px] text-[#555]">
                  <span>No. 2026-APM</span>
                  <span>{today}</span>
                </motion.p>
                <motion.div variants={line} className="my-3 border-t border-dashed border-[#999]" />

                {items.map((it) => (
                  <motion.p key={it.name} variants={line} className="flex items-baseline gap-2 py-0.5">
                    <span className="text-[#777]">{it.qty}×</span>
                    <span className="min-w-0 flex-1">
                      {it.name}
                      <span className="block text-[10.5px] text-[#777]">{it.ref}</span>
                    </span>
                    <span className="text-[#1e40af]">✓</span>
                  </motion.p>
                ))}

                <motion.div variants={line} className="my-3 border-t border-dashed border-[#999]" />
                <motion.p variants={line} className="flex justify-between font-bold">
                  <span>TOTAL</span>
                  <span>1 APM, ready to ship</span>
                </motion.p>
                <motion.p variants={line} className="text-[11px] text-[#555]">
                  Open to APM, Product Analyst and AI PM roles
                </motion.p>
                <motion.div variants={line} className="my-3 border-t border-dashed border-[#999]" />

                <motion.fieldset variants={line}>
                  <legend className="text-[11px] uppercase tracking-[0.08em] text-[#555]">Order type</legend>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {orderTypes.map((t) => (
                      <label
                        key={t}
                        className={cn(
                          "inline-flex min-h-11 cursor-pointer items-center rounded-[10px] border px-3 text-[12px] transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[#1e40af]",
                          order === t ? "border-[#1a1a1a] bg-[#1a1a1a] text-white" : "border-[#bbb] hover:border-[#1a1a1a]",
                        )}
                      >
                        <input type="radio" name="order" value={t} checked={order === t} onChange={() => setOrder(t)} className="sr-only" />
                        {t}
                      </label>
                    ))}
                  </div>
                </motion.fieldset>

                <motion.div variants={line} className="mt-4">
                  <label htmlFor={`${id}-note`} className="text-[11px] uppercase tracking-[0.08em] text-[#555]">
                    Notes
                  </label>
                  <textarea
                    id={`${id}-note`}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    rows={3}
                    placeholder="Hi Krishna, I'm hiring for…"
                    className="mt-1.5 w-full resize-none rounded-[10px] border border-[#999] bg-white/60 px-3 py-2 text-[13px] leading-relaxed text-[#1a1a1a] placeholder:text-[#666] focus:border-[#1e40af]"
                  />
                </motion.div>

                <motion.div variants={line} className="mt-4 flex flex-col items-center gap-1">
                  <Barcode />
                  <span className="text-[10.5px] tracking-[0.2em] text-[#555]">{profile.email}</span>
                </motion.div>

                <motion.button
                  variants={line}
                  type="submit"
                  whileHover={reduce ? undefined : { scale: 1.02 }}
                  whileTap={reduce ? undefined : { scale: 0.97 }}
                  className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-[12px] bg-[#1e40af] font-sans text-[14.5px] font-medium text-white shadow-[0_12px_24px_-12px_rgba(30,64,175,0.9)]"
                >
                  <Scissors className="size-4" aria-hidden /> Tear off &amp; send
                </motion.button>
              </motion.div>
              <div className="receipt-edge absolute inset-x-0 bottom-0 h-3 translate-y-full" aria-hidden />
            </motion.form>
          ) : (
            <motion.div
              key="torn"
              className="flex h-[420px] flex-col items-center justify-center text-center"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              role="status"
            >
              <motion.span
                className="grid size-14 place-items-center rounded-2xl bg-ink text-ink-foreground"
                initial={{ scale: 0.4, rotate: -20 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 380, damping: 16 }}
              >
                <Scissors className="size-6" aria-hidden />
              </motion.span>
              <p className="mt-6 text-xl font-medium tracking-[-0.02em]">Receipt torn off. Your mail app has the note.</p>
              <p className="mt-2 max-w-xs text-[15px] text-muted-foreground">If nothing opened, email me at {profile.email}.</p>
              <button
                type="button"
                onClick={reprint}
                className="mt-6 inline-flex h-11 items-center gap-2 rounded-[12px] border border-border px-4 text-sm font-medium hover:border-foreground/40"
              >
                <RotateCcw className="size-3.5" aria-hidden /> Print another
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
