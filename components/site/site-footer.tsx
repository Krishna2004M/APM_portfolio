import Link from "next/link"
import { LinkedinIcon, GithubIcon } from "@/components/brand-icons"
import { profile } from "@/lib/content"

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-5 py-10 text-sm text-muted-foreground sm:px-8 md:flex-row md:items-center md:justify-between">
        <p>
          <span className="font-medium text-foreground">{profile.name}</span> · {profile.role} · {profile.location}
        </p>
        <div className="-mx-3 flex flex-wrap items-center">
          <Link href="/work" className="inline-flex min-h-11 items-center px-3 hover:text-foreground">Work</Link>
          <Link href="/case-study" className="inline-flex min-h-11 items-center px-3 hover:text-foreground">Emoline</Link>
          <Link href="/about" className="inline-flex min-h-11 items-center px-3 hover:text-foreground">About</Link>
          <a href={`mailto:${profile.email}`} className="inline-flex min-h-11 items-center px-3 hover:text-foreground">Email</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="inline-flex min-h-11 items-center px-3 hover:text-foreground">
            <LinkedinIcon className="size-4" />
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="inline-flex min-h-11 items-center px-3 hover:text-foreground">
            <GithubIcon className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  )
}
