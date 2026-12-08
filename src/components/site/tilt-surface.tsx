"use client"

import { motion, useReducedMotion, useSpring } from "motion/react"
import { type CSSProperties, type ReactNode, useRef } from "react"
import { cn } from "@/lib/utils"

/** Corner highlights: each corner glows more the closer the cursor is. */
const cornerGlow = (a: number): CSSProperties => ({
  backgroundImage: [
    `radial-gradient(110px circle at 0% 0%, rgba(255,255,255,calc(var(--tl,0)*${a})), transparent 70%)`,
    `radial-gradient(110px circle at 100% 0%, rgba(255,255,255,calc(var(--tr,0)*${a})), transparent 70%)`,
    `radial-gradient(110px circle at 0% 100%, rgba(255,255,255,calc(var(--bl,0)*${a})), transparent 70%)`,
    `radial-gradient(110px circle at 100% 100%, rgba(255,255,255,calc(var(--br,0)*${a})), transparent 70%)`,
  ].join(","),
})

/** Ring mask: paints only a 1px band along the card's edge. */
const ring: CSSProperties = {
  padding: 1,
  WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
  WebkitMaskComposite: "xor",
  mask: "linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)",
}

/**
 * Card surface that tilts toward the cursor in 3D and lights up its corners
 * (the corner nearest the cursor glows most). Tilt is gentler on big cards.
 */
export function TiltSurface({
  as = "div",
  className,
  children,
  tilt = true,
}: {
  as?: "div" | "article"
  className?: string
  children: ReactNode
  /** false: no 3D tilt (no perspective transform at all), e.g. inside an animated carousel */
  tilt?: boolean
}) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const rx = useSpring(0, { stiffness: 220, damping: 22 })
  const ry = useSpring(0, { stiffness: 220, damping: 22 })
  const Tag = as === "article" ? motion.article : motion.div

  return (
    <Tag
      ref={ref as never}
      className={cn("group/tilt", className)}
      style={reduce || !tilt ? undefined : { rotateX: rx, rotateY: ry, transformPerspective: 1100 }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return
        const el = e.currentTarget as HTMLElement
        const r = el.getBoundingClientRect()
        const px = (e.clientX - r.left) / r.width
        const py = (e.clientY - r.top) / r.height
        // Corner intensity: 1 at the corner, fading to 0 across the card
        const near = (cx: number, cy: number) =>
          Math.max(0, 1 - Math.hypot(px - cx, py - cy) / 1.1) ** 1.6
        el.style.setProperty("--tl", near(0, 0).toFixed(3))
        el.style.setProperty("--tr", near(1, 0).toFixed(3))
        el.style.setProperty("--bl", near(0, 1).toFixed(3))
        el.style.setProperty("--br", near(1, 1).toFixed(3))
        if (reduce || !tilt) return
        const max = Math.min(7, 2600 / Math.max(r.width, r.height))
        ry.set((px - 0.5) * 2 * max)
        rx.set(-(py - 0.5) * 2 * max)
      }}
      onPointerLeave={() => {
        rx.set(0)
        ry.set(0)
      }}
    >
      {/* Soft light pooling in the corners */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/tilt:opacity-100"
        style={cornerGlow(0.1)}
      />
      {/* Bright edge highlight at the corners */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/tilt:opacity-100"
        style={{ ...ring, ...cornerGlow(0.95) }}
      />
      {children}
    </Tag>
  )
}
