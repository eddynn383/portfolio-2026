"use client"

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react"
import { type ReactNode, useEffect, useRef, useState } from "react"

type Stop = { x: number; y: number; text: number }

/**
 * One line that weaves down the Work page through the dot of every chapter.
 * Between two dots it runs down the margin past the chapter's text, swings out
 * under the empty space below it and comes back to the next dot. Draws itself
 * with the scroll. Desktop only: phones and tablets stack the chapters.
 */
export function Ribbon({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 60%", "end 60%"] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const [stops, setStops] = useState<Stop[]>([])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const measure = () => {
      const r = el.getBoundingClientRect()
      setStops(
        [...el.querySelectorAll<HTMLElement>("[data-dot]")].map((d) => {
          const b = d.getBoundingClientRect()
          return {
            x: b.left - r.left + b.width / 2,
            y: b.top - r.top + b.height / 2,
            text: (d.closest("[data-head]")?.getBoundingClientRect().bottom ?? b.bottom) - r.top,
          }
        })
      )
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  let d = ""
  stops.slice(0, -1).forEach((a, i) => {
    const b = stops[i + 1]
    const start = a.text + 12
    const gap = Math.max(0, b.y - start)
    const mid = start + gap / 2
    const swing = Math.min(320, gap * 0.8)
    d += `${i ? "" : `M${a.x} ${a.y}`}C${a.x - 24} ${a.y} ${a.x - 34} ${a.y + 20} ${a.x - 34} ${a.y + 50}V${start - 30}`
    d += `C${a.x - 34} ${start + gap * 0.15} ${a.x + swing} ${mid - gap * 0.3} ${a.x + swing} ${mid}S${b.x} ${b.y - gap * 0.25} ${b.x} ${b.y}`
  })
  const end = stops.at(-1)?.y ?? 0

  return (
    <div ref={ref} className="relative">
      {d ? (
        <svg
          aria-hidden
          className="pointer-events-none absolute inset-0 hidden size-full overflow-visible lg:block"
          fill="none"
          strokeWidth={1.5}
          strokeLinecap="round"
        >
          <defs>
            <linearGradient id="ribbon-fade" x1="0" y1="0" x2="0" y2={end * 0.6} gradientUnits="userSpaceOnUse">
              <stop stopColor="#fff" />
              <stop offset="1" stopColor="#fff" stopOpacity="0.4" />
            </linearGradient>
          </defs>
          <path d={d} stroke="#fff" strokeOpacity={0.12} />
          <motion.path d={d} stroke="url(#ribbon-fade)" style={reduce ? undefined : { pathLength: progress }} />
        </svg>
      ) : null}
      {children}
    </div>
  )
}
