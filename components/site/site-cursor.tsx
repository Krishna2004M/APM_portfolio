"use client"

import TargetCursor from "@/components/reactbits/TargetCursor"
import { useTheme } from "@/components/theme-provider"

/**
 * Corner brackets that trail the pointer, slowly spin while idle, and snap around
 * links, buttons and cards. The system cursor stays visible. Mouse/trackpad only.
 */
export function SiteCursor() {
  const { resolvedTheme } = useTheme()
  const dark = resolvedTheme === "dark"
  return (
    <TargetCursor
      targetSelector="a, button, [role='button'], [role='tab'], label, .cursor-target, .case-body > p, .case-body > ol > li, .case-body .card li, .case-body .callout, .case-body figure"
      cursorColor={dark ? "#8fc0ff" : "#ffffff"}
      cursorColorOnTarget={dark ? "#e9efff" : undefined}
      blendMode={dark ? "normal" : "difference"}
      hideDefaultCursor={false}
      size={28}
      cornerSize={8}
      thickness={2}
      padding={5}
      dotSize={0}
      spinDuration={4}
      hoverDuration={0.18}
      showLabel
    />
  )
}
