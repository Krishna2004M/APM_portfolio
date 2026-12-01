"use client"

import { ArrowDownToLine, ArrowUpRight } from "lucide-react"
import { Receipt } from "@/components/sections/receipt"
import { LinkedinIcon, GithubIcon } from "@/components/brand-icons"
import { profile } from "@/lib/content"
import { Reveal } from "@/components/site/motion-primitives"
import { CopyEmail } from "@/components/sections/hero"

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
          <Receipt />
        </Reveal>
      </div>
    </section>
  )
}
