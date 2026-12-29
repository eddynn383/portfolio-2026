"use client"

import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react"
import { useRef, useState } from "react"
import type { SkillGroup } from "@/content/profile"
import { useMediaQuery } from "@/lib/use-media-query"
import { cn } from "@/lib/utils"

type Skill = { label: string; group: SkillGroup }

// Deterministic "random" tilt per chip so SSR and client agree.
const tilt = (r: number, i: number) => (((r * 7 + i * 13) % 11) - 5) * 0.9

export function SkillChip({
  skill,
  className,
}: {
  skill: Skill
  className?: string
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center whitespace-nowrap rounded-full h-9 px-4 text-[14px] font-medium lg:h-11 lg:px-5 lg:text-[16px]",
        skill.group === "ux"
          ? "bg-fg text-[#0a0a0a]"
          : "border border-chip-border bg-chip text-fg",
        className
      )}
    >
      {skill.label}
    </span>
  )
}

/**
 * "Skills well — chips drop from the sky row by row on scroll".
 * Rows land with a bouncy spring as you scroll; chips can be dragged around.
 */
export function SkillsWell({ rows }: { rows: Skill[][] }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const [landed, setLanded] = useState(reduce ? rows.length : 0)
  const canDrag = useMediaQuery("(pointer: fine)")
  // On phones the rows wrap onto several lines: keep the chips straighter there
  // so the wrapped lines don't collide.
  const narrow = useMediaQuery("(max-width: 767px)")
  const tiltScale = narrow ? 0.4 : 1
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 70%"],
  })

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (reduce) return
    const n = Math.min(rows.length, Math.floor(v * (rows.length + 0.6) + 0.35))
    setLanded((prev) => Math.max(prev, n))
  })

  return (
    <div
      ref={ref}
      className="glass relative w-full rounded-[24px]"
    >
      <span aria-hidden className="reeded pointer-events-none absolute inset-0 -z-10" />
      <span aria-hidden className="sheen pointer-events-none absolute inset-0 -z-10" />
      <ul
        aria-label="Skills"
        className="flex flex-col-reverse items-center gap-2.5 px-2.5 pt-7 pb-6 md:px-10 md:pt-30 md:pb-7"
      >
        {rows.map((row, r) => (
          <li key={r} className="flex flex-wrap justify-center gap-x-1.5 gap-y-2.5 md:gap-x-2">
            {row.map((skill, i) => {
              const down = r < landed
              return (
                <motion.span
                  key={skill.label}
                  drag={canDrag}
                  dragConstraints={ref}
                  dragElastic={0.15}
                  whileHover={canDrag ? { scale: 1.05 } : undefined}
                  whileDrag={{ scale: 1.06, zIndex: 30, cursor: "grabbing" }}
                  initial={false}
                  animate={
                    down
                      ? { y: 0, opacity: 1, rotate: tilt(r, i) * tiltScale }
                      : { y: -420, opacity: 0, rotate: tilt(r, i) * 3 * tiltScale }
                  }
                  transition={
                    down
                      ? {
                          type: "spring",
                          stiffness: 260,
                          damping: 13,
                          mass: 0.9,
                          delay: i * 0.06,
                        }
                      : { duration: 0 }
                  }
                  className="inline-block select-none md:cursor-grab"
                >
                  <SkillChip skill={skill} />
                </motion.span>
              )
            })}
          </li>
        ))}
      </ul>
    </div>
  )
}
