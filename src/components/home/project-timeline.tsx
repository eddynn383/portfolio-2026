"use client"

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react"
import Link from "next/link"
import { useLayoutEffect, useRef, useState } from "react"
import { Chip, GlassCard } from "@/components/site/primitives"
import { type Project, projectHref } from "@/content/projects"
import { cn } from "@/lib/utils"

export function TimelineCard({
  p,
  className,
  tabIndex,
  flat,
}: {
  p: Project
  className?: string
  tabIndex?: number
  /** Solid background, no backdrop blur: cheaper to animate and nothing shows through (carousel) */
  flat?: boolean
}) {
  return (
    <Link
      href={projectHref(p)}
      tabIndex={tabIndex}
      className={cn(
        "group pointer-events-auto block cursor-pointer rounded-[28px] outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className
      )}
    >
      <GlassCard
        tilt={!flat}
        className={cn(
          "flex h-full flex-col gap-[18px] rounded-[24px] px-3 pt-3 pb-6 shadow-[0_30px_70px_rgba(0,0,0,0.55)] md:rounded-[28px] md:px-3.5 md:pt-3.5 md:pb-[26px]",
          flat &&
            [
              "!bg-[#151515] ![backdrop-filter:none] ![-webkit-backdrop-filter:none] !shadow-[0_16px_36px_rgba(0,0,0,0.45)]",
              // The tag chips blur their backdrop too: on Android Chrome those
              // layers escape the moving card and flash on top of the others.
              "[&_*]:![backdrop-filter:none] [&_*]:![-webkit-backdrop-filter:none]",
            ]
        )}
      >
        <div
          className="h-[200px] w-full rounded-[14px] border border-white/6 md:h-[260px] md:rounded-[18px] lg:h-[340px]"
          style={{
            backgroundImage: p.image
              ? `url(${p.image})`
              : `linear-gradient(150deg, ${p.tint[0]} 0%, ${p.tint[1]} 71%)`,
            backgroundSize: "cover",
            backgroundPosition: "top center",
            // Without this the image repeats under the border as a thin line
            backgroundOrigin: "border-box",
          }}
        />
        <div className="flex flex-col gap-3 px-2 md:px-3">
          {p.kicker ? (
            <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-dim">
              {p.kicker}
            </p>
          ) : null}
          <h3 className="text-[28px] leading-[1.1] font-medium tracking-[-0.03em] text-fg md:text-[36px]">
            {p.title}
          </h3>
          <p className="text-[15px] leading-[1.5] text-dim md:text-[16px]">
            {p.summary ?? p.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <Chip key={t} variant="tag">
                {t}
              </Chip>
            ))}
          </div>
        </div>
      </GlassCard>
    </Link>
  )
}

/**
 * "03 Projects — zig-zag timeline (latest first)": the centre line draws with
 * scroll; each card slides in from its own side. Desktop only: below lg the
 * same cards are shown in `ProjectCarousel`.
 */
export function ProjectTimeline({ items }: { items: Project[] }) {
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

      <ol className="flex flex-col gap-10 lg:gap-0">
        {items.map((p, i) => {
          const left = i % 2 === 0
          return (
            <li
              key={p.slug}
              className={cn(
                // Rows overlap on desktop (zig-zag): let clicks/hover pass through the
                // empty slots so the whole card underneath stays interactive.
                "pointer-events-none relative flex items-start pl-10 lg:pl-0",
                i < items.length - 1 && "lg:-mb-[200px]"
              )}
            >
              {/* Left slot */}
              <div className="hidden flex-1 lg:block">
                {left ? (
                  <motion.div
                    initial={reduce ? false : { opacity: 0, x: -60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-15% 0px" }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <TimelineCard p={p} />
                  </motion.div>
                ) : null}
              </div>

              {/* Node */}
              <div className="absolute top-[52px] left-0 flex w-[18px] flex-col items-center lg:relative lg:top-auto lg:left-auto lg:w-[120px] lg:shrink-0 lg:pt-[60px]">
                {/* Off: dim ring. Lights up when the node reaches the drawn line (≈ 55% of the viewport), dims again if you scroll back. */}
                <motion.span
                  ref={(el) => {
                    dots.current[i] = el
                  }}
                  className="relative size-[18px]"
                  initial={reduce ? "on" : "off"}
                  whileInView="on"
                  viewport={{ once: false, margin: "0px 0px -45% 0px" }}
                >
                  <span className="absolute inset-0 rounded-full border border-white/25 bg-ink" />
                  <motion.span
                    className="absolute inset-0 rounded-full bg-fg shadow-[0_0_20px_rgba(255,255,255,0.8),0_0_6px_rgba(255,255,255,0.9)]"
                    variants={{
                      off: { opacity: 0, scale: 0.4 },
                      on: { opacity: 1, scale: [0.4, 1.25, 1] },
                    }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  />
                </motion.span>
                {/* Label above its dot (absolute, so the dot keeps its place next to the card) */}
                {p.featured?.node ? (
                  <span className="absolute bottom-[calc(100%-60px+10px)] left-1/2 hidden -translate-x-1/2 whitespace-nowrap text-[12px] font-medium uppercase tracking-[0.08em] text-dim lg:block">
                    {p.featured.node}
                  </span>
                ) : null}
              </div>

              {/* Right slot (and mobile) */}
              <div className="flex-1">
                <div className={cn(left && "lg:hidden")}>
                  <motion.div
                    initial={reduce ? false : { opacity: 0, x: 60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-15% 0px" }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <TimelineCard p={p} />
                  </motion.div>
                </div>
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
