"use client"

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react"
import { type ReactNode, useLayoutEffect, useRef, useState } from "react"
import { ProjectCard } from "@/components/work/project-card"
import type { Project } from "@/content/projects"
import { cn } from "@/lib/utils"

/**
 * Zig-zag timeline, latest first: the centre line draws with scroll; each card
 * slides in from its own side. The first card sits on the right, next to
 * `start`; `end` fills the empty slot next to the last one. Desktop only:
 * below lg the same cards are shown in `ProjectCarousel`.
 */
export function ProjectTimeline({ items, start, end }: { items: Project[]; start: ReactNode; end: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 60%"],
  })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  // The line runs only between the first and the last dot: measure their centres
  // (the dots are opaque, so the line seems to start and end at their edges).
  const dots = useRef<(HTMLSpanElement | null)[]>([])
  const [span, setSpan] = useState<{ top: number; bottom: number } | null>(null)
  useLayoutEffect(() => {
    const box = ref.current
    if (!box) return
    const measure = () => {
      const first = dots.current[0]
      const last = dots.current[items.length - 1]
      if (!first || !last || first.offsetParent === null) return setSpan(null)
      const b = box.getBoundingClientRect()
      const f = first.getBoundingClientRect()
      const l = last.getBoundingClientRect()
      setSpan({
        top: f.top + f.height / 2 - b.top,
        bottom: b.bottom - (l.top + l.height / 2),
      })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(box)
    return () => ro.disconnect()
  }, [items.length])
  const lineStyle = span ?? { top: 0, bottom: 0, opacity: 0 }

  return (
    <div ref={ref} className="relative hidden w-full lg:block">
      {/* Ink band under the line: hides the background grid around it, fading out sideways and at both ends */}
      <span
        aria-hidden
        className="pointer-events-none absolute -translate-x-1/2 lg:left-1/2 lg:w-[160px]"
        style={{
          top: span ? span.top - 40 : 0,
          bottom: span ? span.bottom - 40 : 0,
          background:
            "linear-gradient(90deg, transparent, var(--color-ink) 30%, var(--color-ink) 70%, transparent)",
          maskImage: "linear-gradient(180deg, transparent, #000 6%, #000 94%, transparent)",
          WebkitMaskImage: "linear-gradient(180deg, transparent, #000 6%, #000 94%, transparent)",
        }}
      />
      {/* Track + drawn line */}
      <span
        aria-hidden
        className="absolute w-[2px] bg-gradient-to-b from-white/20 to-white/10 lg:left-1/2 lg:-translate-x-1/2"
        style={lineStyle}
      />
      <motion.span
        aria-hidden
        className="absolute w-[2px] origin-top bg-gradient-to-b from-white/60 to-white/25 lg:left-1/2 lg:-translate-x-1/2"
        style={{ ...lineStyle, scaleY: reduce ? 1 : scaleY }}
      />

      <ol className="flex flex-col">
        {items.map((p, i) => {
          const right = i % 2 === 0
          const last = i === items.length - 1
          const card = (
            <motion.div
              className="pointer-events-auto"
              // The first card is in the first screen: no entrance to wait for
              initial={reduce || i === 0 ? false : { opacity: 0, x: right ? 60 : -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProjectCard p={p} eager={i === 0} />
            </motion.div>
          )
          const aside = i === 0 ? start : last ? end : null
          const slot = (
            <div className={cn("pointer-events-auto flex h-full flex-col", last ? "justify-end" : "pt-7")}>{aside}</div>
          )
          return (
            <li
              key={p.slug}
              className={cn(
                // Rows overlap (zig-zag): clicks and hover pass through the empty
                // slots so the whole card underneath stays interactive.
                "pointer-events-none relative flex",
                !last && "-mb-[112px]"
              )}
            >
              <div className="min-w-0 flex-1">{right ? (aside ? slot : null) : card}</div>

              <div className="flex w-20 shrink-0 justify-center pt-10">
                {/* Off: dim ring. Lights up when the node reaches the drawn line (≈ 55% of the viewport), dims again if you scroll back. */}
                <motion.span
                  ref={(el) => {
                    dots.current[i] = el
                  }}
                  className="relative size-[18px]"
                  initial={reduce || i === 0 ? "on" : "off"}
                  whileInView="on"
                  viewport={{ once: i === 0, margin: i === 0 ? "0px" : "0px 0px -45% 0px" }}
                >
                  <span className="absolute inset-0 rounded-full border border-white/45 bg-ink" />
                  <motion.span
                    className="absolute inset-0 rounded-full bg-fg shadow-[0_0_20px_rgba(255,255,255,0.8),0_0_6px_rgba(255,255,255,0.9)]"
                    variants={{
                      off: { opacity: 0, scale: 0.4 },
                      on: { opacity: 1, scale: [0.4, 1.25, 1] },
                    }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  />
                </motion.span>
              </div>

              <div className="min-w-0 flex-1">{right ? card : aside ? slot : null}</div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
