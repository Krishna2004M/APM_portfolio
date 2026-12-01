import { Hero } from "@/components/sections/hero"
import { Proof } from "@/components/sections/proof"
import { Work } from "@/components/sections/work"
import { EmolineSteps } from "@/components/sections/emoline-steps"
import { Principles } from "@/components/sections/principles"
import { Experience } from "@/components/sections/experience"
import { Toolkit } from "@/components/sections/toolkit"
import { Skills } from "@/components/sections/skills"
import { Contact } from "@/components/sections/contact"

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Proof />
      <Work />
      <EmolineSteps />
      <Principles />
      <Experience />
      <Skills />
      <Toolkit />
      <Contact index="06" />
    </main>
  )
}
