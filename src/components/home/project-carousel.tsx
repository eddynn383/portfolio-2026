"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import { animate, motion, type PanInfo, useMotionValue, useReducedMotion } from "motion/react"
import { useRef, useState } from "react"
import { TimelineCard } from "@/components/home/project-timeline"
import type { Project } from "@/content/projects"
import { cn } from "@/lib/utils"

const SLIDE = { duration: 0.42, ease: [0.32, 0.72, 0, 1] } as const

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
 * focus, smaller neighbours peeking out on both sides, tilted like a hand of cards.
 * Swipe, tap a side card, or use the arrows / dots.
 */
export function ProjectCarousel({ items }: { items: Project[] }) {
  const n = items.length
  const [active, setActive] = useState(0)
  const reduce = useReducedMotion()
  const panned = useRef(false)

  const go = (i: number) => setActive(((i % n) + n) % n)

  // The fan follows the finger while swiping, then settles back as the
  // next card slides in.
  const dragX = useMotionValue(0)
  const onPan = (_: PointerEvent, info: PanInfo) => {
    if (Math.abs(info.offset.x) < Math.abs(info.offset.y)) return
    dragX.set(info.offset.x * 0.35)
  }
  const onPanEnd = (_: PointerEvent, info: PanInfo) => {
    const { offset, velocity } = info
    animate(dragX, 0, reduce ? { duration: 0 } : SLIDE)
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
        className="relative z-0 grid w-full pt-12 pb-10"
        style={{ touchAction: "pan-y", x: dragX }}
        onPanStart={() => (panned.current = true)}
        onPan={onPan}
        onPanEnd={onPanEnd}
        // Native link dragging would swallow the swipe.
        onDragStartCapture={(e) => e.preventDefault()}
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
              className={cn(
                "relative [grid-area:1/1]",
                !isActive && "cursor-pointer",
                abs > 1 && "pointer-events-none",
                // Cards further out are not painted at all: fewer big layers
                // for the GPU, which is what made other elements flicker on phones.
                abs > 2 && "hidden"
              )}
              style={{ transformOrigin: "50% 100%" }}
              initial={false}
              animate={{
                // Neighbours sit behind the focused card, a bit smaller and
                // tilted around the bottom: they fan out at the sides without
                // rising above its top edge.
                x: abs === 0 ? "0%" : `${side * (abs === 1 ? 10 : 30)}%`,
                y: 0,
                rotate: side * (abs === 1 ? 6 : 10),
                scale: abs === 0 ? 1 : 0.86,
                // Only the far cards fade: visible cards stay opaque (dimmed by
                // the overlay below), so nothing shows through them mid-slide.
                opacity: abs <= 1 ? 1 : 0,
                // Stacking flips halfway through the move, not at its start.
                zIndex: 10 - abs,
              }}
              transition={reduce ? { duration: 0 } : SLIDE}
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
              <motion.span
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-[24px] bg-black md:rounded-[28px]"
                initial={false}
                animate={{ opacity: isActive ? 0 : 0.55 }}
                transition={reduce ? { duration: 0 } : SLIDE}
              />
            </motion.div>
          )
        })}
      </motion.div>

      <div className="relative z-20 flex items-center justify-center gap-4 pt-2 [transform:translateZ(0)]">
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
                  "block h-1.5 rounded-full transition-[width,background-color] duration-300",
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
