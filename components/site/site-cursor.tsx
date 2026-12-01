"use client"

import TargetCursor from "@/components/reactbits/TargetCursor"

/**
 * Corner brackets that trail the pointer, slowly spin while idle, and snap around
 * links, buttons and cards. The system cursor stays visible. Mouse/trackpad only.
 */
export function SiteCursor() {
  return (
    <TargetCursor
      targetSelector="a, button, [role='button'], [role='tab'], label, .cursor-target"
      cursorColor="#ffffff"
      blendMode="difference"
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
