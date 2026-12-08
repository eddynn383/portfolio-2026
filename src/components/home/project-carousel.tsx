"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import { motion, type PanInfo, useReducedMotion } from "motion/react"
import { useRef, useState } from "react"
import { TimelineCard } from "@/components/home/project-timeline"
import type { Project } from "@/content/projects"
import { cn } from "@/lib/utils"

/** Signed distance from the active card, wrapping around so both sides are always filled. */
function offsetOf(i: number, active: number, n: number) {
  let d = i - active
  if (n >= 3) {
    if (d > n / 2) d -= n
    if (d < -n / 2) d += n
  }
  return d
}

/**
 * Phones / tablets: the featured projects as a fanned carousel — one card in
 * focus, its neighbours peeking out on both sides, tilted like a hand of cards.
 * Swipe, tap a side card, or use the arrows / dots.
 */
export function ProjectCarousel({ items }: { items: Project[] }) {
  const n = items.length
  const [active, setActive] = useState(0)
  const reduce = useReducedMotion()
  const panned = useRef(false)

  const go = (i: number) => setActive(((i % n) + n) % n)

  const onPanEnd = (_: PointerEvent, info: PanInfo) => {
    const { offset, velocity } = info
    if (Math.abs(offset.x) < Math.abs(offset.y)) return
    if (offset.x < -50 || velocity.x < -400) go(active + 1)
    else if (offset.x > 50 || velocity.x > 400) go(active - 1)
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured projects"
      className="-mx-5 w-[calc(100%+2.5rem)] max-w-none overflow-x-clip px-5 md:-mx-10 lg:hidden md:w-[calc(100%+5rem)] md:px-10"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(active + 1)
        if (e.key === "ArrowLeft") go(active - 1)
      }}
    >
      <motion.div
        className="grid w-full pt-12 pb-6"
        style={{ touchAction: "pan-y" }}
        onPanStart={() => (panned.current = true)}
        onPanEnd={onPanEnd}
        onPointerDown={() => (panned.current = false)}
      >
        {items.map((p, i) => {
          const off = offsetOf(i, active, n)
          const abs = Math.abs(off)
          const side = Math.sign(off)
          const isActive = off === 0
          return (
            <motion.div
              key={p.slug}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${n}: ${p.title}`}
              aria-hidden={!isActive}
              className={cn("relative [grid-area:1/1]", !isActive && "cursor-pointer")}
              style={{ transformOrigin: "50% 100%", zIndex: 10 - abs, willChange: "transform, opacity" }}
              initial={false}
              animate={{
                // Neighbours sit behind the focused card, tilted around the
                // bottom so their top corners fan out past its edges.
                x: abs === 0 ? "0%" : `${side * (abs === 1 ? 7 : 40)}%`,
                y: abs === 0 ? 0 : -34,
                rotate: side * (abs === 1 ? 7 : 14),
                scale: abs === 0 ? 1 : 0.94,
                opacity: abs === 0 ? 1 : abs === 1 ? 0.6 : 0,
                visibility: abs <= 1 ? "visible" : "hidden",
              }}
              transition={
                reduce
                  ? { duration: 0 }
                  : { duration: 0.55, ease: [0.22, 1, 0.36, 1], visibility: { delay: abs <= 1 ? 0 : 0.55 } }
              }
              onClickCapture={(e) => {
                // A swipe or a tap on a side card only moves the carousel.
                if (panned.current || !isActive) {
                  e.preventDefault()
                  e.stopPropagation()
                  if (!panned.current && abs === 1) go(i)
                }
              }}
            >
              <TimelineCard
                p={p}
                tabIndex={isActive ? 0 : -1}
                flat
                className={cn("h-full select-none", !isActive && "pointer-events-none")}
              />
            </motion.div>
          )
        })}
      </motion.div>

      <div className="flex items-center justify-center gap-4">
        <button
          type="button"
          aria-label="Previous project"
          onClick={() => go(active - 1)}
          className="flex size-10 items-center justify-center rounded-full border border-white/12 bg-white/6 text-fg outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ChevronLeft aria-hidden className="size-5" />
        </button>
        <div className="flex items-center gap-1.5">
          {items.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              aria-label={`Show ${p.title}`}
              aria-current={i === active}
              onClick={() => go(i)}
              className="flex h-6 items-center outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span
                className={cn(
                  "block h-1.5 rounded-full transition-all duration-300",
                  i === active ? "w-5 bg-fg" : "w-1.5 bg-white/25"
                )}
              />
            </button>
          ))}
        </div>
        <button
          type="button"
          aria-label="Next project"
          onClick={() => go(active + 1)}
          className="flex size-10 items-center justify-center rounded-full border border-white/12 bg-white/6 text-fg outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ChevronRight aria-hidden className="size-5" />
        </button>
      </div>
    </div>
  )
}
