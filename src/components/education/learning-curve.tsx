"use client"

import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react"
import { useEffect, useRef, useState } from "react"
import { Marker } from "@/components/site/list"
import { cn } from "@/lib/utils"

type Milestone = { title: string; detail: string; current?: boolean }

const W = 1360
const H = 440
// Node centres from the Figma frame (Learning curve 30:202)
const points = [
  [0, 360],
  [240, 320],
  [480, 240],
  [760, 160],
  [1040, 100],
  [1320, 40],
] as const
const CURVE =
  "M0 360C120 360 120 320 240 320C360 320 360 240 480 240C620 240 620 160 760 160C900 160 900 100 1040 100C1180 100 1180 40 1320 40"

/**
 * "Learning curve — draws itself on scroll, nodes light up".
 * Horizontal curve on md+, vertical line on mobile.
 */
export function LearningCurve({
  milestones,
  autoplay = false,
}: {
  milestones: Milestone[]
  /** Draw on load (e.g. in the page hero) instead of with the scroll */
  autoplay?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "end 55%"],
  })
  const scrolled = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const auto = useMotionValue(0)
  useEffect(() => {
    if (!autoplay || reduce) return
    const c = animate(auto, 1, { duration: 2.6, delay: 1.1, ease: [0.45, 0, 0.2, 1] })
    return () => c.stop()
  }, [autoplay, reduce, auto])
  const progress = autoplay ? auto : scrolled
  const [lit, setLit] = useState(reduce ? milestones.length : 1)

  useMotionValueEvent(progress, "change", (v) => {
    if (reduce) return
    const n = points.filter(([x]) => x / points[5][0] <= v + 0.02).length
    setLit(Math.max(1, n))
  })


  return (
    <div ref={ref} className="relative">
      {/* Desktop / tablet: horizontal curve on its own ink field (the page grid fades out behind it) */}
      <div className="relative">
        <span
          aria-hidden
          className="pointer-events-none absolute -inset-x-5 -inset-y-8 bg-ink md:-inset-x-10"
          style={{
            maskImage: "radial-gradient(ellipse 60% 65% at 50% 55%, #000 55%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 60% 65% at 50% 55%, #000 55%, transparent 100%)",
          }}
        />
        <div className="relative mt-6 h-[130px] md:mt-12 md:h-[200px] lg:h-[210px]">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            preserveAspectRatio="none"
            className="absolute inset-0 size-full overflow-visible"
            aria-hidden
          >
            <defs>
              <linearGradient id="curve-area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#fff" stopOpacity="0.14" />
                <stop offset="1" stopColor="#fff" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="curve-stroke" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
                <stop offset="1" stopColor="#fff" stopOpacity="1" />
              </linearGradient>
              <filter id="curve-glow" x="-5%" y="-30%" width="110%" height="160%">
                <feGaussianBlur stdDeviation="6" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            {/* Baseline + drop lines from each milestone */}
            <line x1={0} y1={H} x2={W} y2={H} stroke="white" strokeOpacity={0.14} vectorEffect="non-scaling-stroke" />
            {points.map(([x, y], i) => (
              <line
                key={i}
                x1={x}
                y1={y}
                x2={x}
                y2={H}
                stroke="white"
                strokeOpacity={i < lit ? 0.22 : 0.07}
                strokeDasharray="3 5"
                vectorEffect="non-scaling-stroke"
                style={{ transition: "stroke-opacity 0.6s" }}
              />
            ))}
            {/* Area under the curve, revealed with the line */}
            <motion.path
              d={`${CURVE} L${W} 40 L${W} ${H} L0 ${H} Z`}
              fill="url(#curve-area)"
              style={reduce ? undefined : { opacity: progress }}
            />
            {/* Ghost track + drawn line */}
            <path d={CURVE} stroke="white" strokeOpacity={0.1} strokeWidth={2} fill="none" vectorEffect="non-scaling-stroke" />
            <motion.path
              d={CURVE}
              stroke="url(#curve-stroke)"
              strokeWidth={2.5}
              strokeLinecap="round"
              fill="none"
              filter="url(#curve-glow)"
              vectorEffect="non-scaling-stroke"
              style={reduce ? undefined : { pathLength: progress }}
            />
          </svg>

          {milestones.map((m, i) => {
            const [x, y] = points[i]
            const on = i < lit
            const first = i === 0
            return (
              <div key={m.title}>
                {/* Node */}
                <span
                  className={cn(
                    "absolute size-[12px] -translate-x-1/2 -translate-y-1/2 rounded-full border transition-all duration-500",
                    on
                      ? "scale-100 border-fg bg-fg shadow-[0_0_16px_rgba(255,255,255,0.85)]"
                      : "scale-75 border-white/30 bg-ink"
                  )}
                  style={{ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` }}
                >
                  {m.current && on ? (
                    <span className="absolute -inset-[7px] animate-ping rounded-full border border-fg/60" />
                  ) : null}
                </span>
                {/* Label: above the node, on its left (the curve comes in from below-left) */}
                <div
                  className={cn(
                    "absolute hidden -translate-y-full flex-col gap-0.5 pb-4 whitespace-nowrap transition-all duration-700 md:flex",
                    first ? "items-start text-left" : "-translate-x-full items-end pr-4 text-right",
                    on ? "opacity-100" : "translate-y-[calc(-100%+8px)] opacity-0"
                  )}
                  style={{ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` }}
                >
                  <p className={cn("text-[14px] font-medium text-fg lg:text-[15px]", m.current && "font-display-serif text-[20px] lg:text-[22px]")}>
                    {m.title}
                  </p>
                  <p className="text-[12px] text-dim lg:text-[13px]">{m.detail}</p>
                </div>
                {/* Index on the baseline */}
                <span
                  className={cn(
                    "absolute top-full mt-2.5 -translate-x-1/2 font-mono text-[11px] transition-colors duration-500",
                    on ? "text-fg" : "text-dim/60",
                    first && "translate-x-0"
                  )}
                  style={{ left: `${(x / W) * 100}%` }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
            )
          })}
        </div>
        <div className="h-6" />
      </div>

      {/* Mobile: compact legend under the curve */}
      <ol className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5 md:hidden">
        {milestones.map((m, i) => (
          <li
            key={m.title}
            className={cn("flex min-w-0 gap-2 text-[12px] transition-opacity duration-500", i < lit ? "opacity-100" : "opacity-40")}
          >
            <Marker n={i + 1} size="xs" />
            <span className="min-w-0 truncate">
              <span className="font-medium text-fg">{m.title}</span>{" "}
              <span className="text-dim">{m.detail}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}
