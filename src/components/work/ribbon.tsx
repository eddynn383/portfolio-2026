"use client"

import { motion, type MotionValue, useReducedMotion } from "motion/react"
import { type RefObject, useEffect, useState } from "react"

type Box = { top: number; bottom: number }

/**
 * A single curved line that weaves down the Work path: it passes under each
 * chapter through its left or right part (alternating), and crosses the middle
 * between chapters. Draws itself with the scroll progress.
 */
export function Ribbon({
  container,
  progress,
}: {
  container: RefObject<HTMLElement | null>
  progress: MotionValue<number>
}) {
  const reduce = useReducedMotion()
  const [size, setSize] = useState({ w: 0, h: 0 })
  const [boxes, setBoxes] = useState<Box[]>([])

  useEffect(() => {
    const el = container.current
    if (!el) return
    const measure = () => {
      const r = el.getBoundingClientRect()
      setSize({ w: r.width, h: r.height })
      setBoxes(
        [...el.querySelectorAll<HTMLElement>("[data-chapter]")].map((s) => {
          const b = s.getBoundingClientRect()
          return { top: b.top - r.top, bottom: b.bottom - r.top }
        })
      )
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    el.querySelectorAll("[data-chapter]").forEach((s) => ro.observe(s))
    return () => ro.disconnect()
  }, [container])

  if (!size.w || boxes.length === 0) return null

  const { w, h } = size
  const cx = w / 2
  // Swing through the left / right part of each chapter, passing *under* its
  // content (the SVG sits behind the chapters) rather than around the outside.
  const left = w * 0.2
  const right = w * 0.8

  /** Path through the chapters; `o` shifts the edge (sign flips at each crossing → twist). */
  const build = (o: number) => {
    let x = cx
    let y = Math.max(0, boxes[0].top - 24)
    let d = `M ${x - o} ${y}`
    boxes.forEach((b, i) => {
      const side = i % 2 === 0 ? left : right
      const out = i % 2 === 0 ? 1 : -1 // push the edge outwards on its side
      const mid = (b.top + b.bottom) / 2
      const dy1 = mid - y
      d += ` C ${x - o} ${y + dy1 * 0.55}, ${side + o * out} ${mid - dy1 * 0.45}, ${side + o * out} ${mid}`
      const end = i === boxes.length - 1 ? Math.min(h, b.bottom + 24) : b.bottom
      const dy2 = end - mid
      d += ` C ${side + o * out} ${mid + dy2 * 0.45}, ${cx + o} ${end - dy2 * 0.55}, ${cx + o} ${end}`
      x = cx
      y = end
      o = -o
    })
    return d
  }

  /**
   * Phones / tablets: the chapters are stacked and span the full width, so a
   * line through the middle would cut across headings and text. Run it down the
   * side gutter instead and switch sides only in the empty gap between chapters.
   */
  const buildNarrow = () => {
    const gutter = 10
    const sides = [gutter, w - gutter]
    const pad = 36 // stays inside the chapters' vertical padding
    let y = Math.max(0, boxes[0].top - 24)
    let d = `M ${cx} ${y}`
    boxes.forEach((b, i) => {
      const side = sides[i % 2]
      const top = b.top + pad
      const dy = top - y
      d += ` C ${i === 0 ? cx : sides[(i + 1) % 2]} ${y + dy * 0.5}, ${side} ${top - dy * 0.5}, ${side} ${top}`
      y = b.bottom - pad
      d += ` L ${side} ${y}`
    })
    const end = Math.min(h, boxes[boxes.length - 1].bottom + 24)
    d += ` C ${sides[(boxes.length - 1) % 2]} ${y + (end - y) * 0.5}, ${cx} ${end - (end - y) * 0.5}, ${cx} ${end}`
    return d
  }

  const line = w < 1024 ? buildNarrow() : build(0)
  const draw = reduce ? undefined : { pathLength: progress }

  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute inset-0 z-0 hidden overflow-visible md:block"
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
    >
      <defs>
        <linearGradient id="ribbon-fade" x1="0" y1="0" x2="0" y2={h} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.35" />
        </linearGradient>
      </defs>

      {/* Faint guide of the full route */}
      <path d={line} fill="none" stroke="#fff" strokeOpacity={0.08} strokeWidth={1.5} strokeLinecap="round" />
      {/* The line itself, drawn with the scroll */}
      <motion.path d={line} fill="none" stroke="url(#ribbon-fade)" strokeWidth={1.5} strokeLinecap="round" style={draw} />
    </svg>
  )
}
