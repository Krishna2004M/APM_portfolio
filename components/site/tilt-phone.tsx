"use client"

import Image from "next/image"
import TiltedCard from "@/components/reactbits/TiltedCard"

const RATIO = 1402 / 644

/** Phone screen with a device bezel, driven by React Bits TiltedCard (tilt, glare, lift, tooltip). */
export function TiltPhone({
  src,
  alt,
  width,
  caption,
  onOpen,
  priority,
}: {
  src: string
  alt: string
  width: number
  caption?: string
  onOpen?: () => void
  priority?: boolean
}) {
  const height = Math.round(width * RATIO) + 14
  const bezel = width > 150 ? 7 : 4
  return (
    <TiltedCard
      containerWidth={width}
      containerHeight={height}
      imageWidth={width}
      imageHeight={height}
      radius={width > 150 ? 36 : 18}
      rotateAmplitude={width > 150 ? 12 : 16}
      scaleOnHover={1.06}
      glare={0.4}
      shadow={0.55}
      captionText={caption}
      altText={alt}
      onClick={onOpen}
      intro={false}
      className="[--tc-rim-color:rgba(0,0,0,0.9)]"
    >
      <div className="absolute inset-0 overflow-hidden rounded-[inherit] bg-[#0b0f1a] ring-1 ring-white/10" style={{ padding: bezel }}>
        <Image
          src={src}
          alt={alt}
          width={644}
          height={1402}
          className="h-full w-full rounded-[calc(var(--tc-radius)-6px)] object-cover object-top"
          sizes={`${width}px`}
          priority={priority}
          loading="eager"
          draggable={false}
        />
      </div>
    </TiltedCard>
  )
}

