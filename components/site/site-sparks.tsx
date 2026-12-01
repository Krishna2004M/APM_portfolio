"use client"

import type { ReactNode } from "react"
import ClickSpark from "@/components/reactbits/ClickSpark"

/** Small blue spark burst wherever the visitor clicks. Reduced motion is handled inside ClickSpark. */
export function SiteSparks({ children }: { children: ReactNode }) {
  return (
    <ClickSpark sparkColor={["#1e40af", "#3b82f6", "#60a5fa"]} sparkCount={9} sparkRadius={26} sparkSize={11} sparkWidth={2} duration={520} randomness={0.35} ring className="!h-auto">
      {children}
    </ClickSpark>
  )
}
