"use client"

import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react"
import { useEffect, useRef, useState } from "react"
import type { SkillGroup } from "@/content/profile"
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
        "inline-flex items-center whitespace-nowrap rounded-full px-4 py-2.5 text-[14px] font-medium md:px-6 md:py-[15px] md:text-[18px]",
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
  const [canDrag, setCanDrag] = useState(false)
  useEffect(() => {
    setCanDrag(window.matchMedia("(pointer: fine)").matches)
  }, [])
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
      className="glass relative h-[520px] w-full rounded-[24px] shadow-[0_30px_70px_rgba(0,0,0,0.55)] md:h-[640px] md:rounded-[32px]"
    >
      <span aria-hidden className="etched pointer-events-none absolute inset-0 -z-10" />
      <span aria-hidden className="sheen pointer-events-none absolute inset-0 -z-10" />
      <p className="absolute top-4 left-4 right-4 text-[13px] text-dim md:top-[27px] md:left-[31px] md:text-[14px]">
        ↓  Keep scrolling — the skills drop in row by row.
        <span className="hidden md:inline"> You can drag them around.</span>
      </p>

      <ul
        aria-label="Skills"
        className="absolute inset-x-3 bottom-3 flex flex-col-reverse items-center md:inset-x-7 md:bottom-4"
      >
        {rows.map((row, r) => (
          <li key={r} className="-mb-1.5 flex flex-wrap justify-center md:-mb-2">
            {row.map((skill, i) => {
              const down = r < landed
              return (
                <motion.span
                  key={skill.label}
                  drag={canDrag}
                  dragConstraints={ref}
                  dragElastic={0.15}
                  whileDrag={{ scale: 1.06, zIndex: 30, cursor: "grabbing" }}
                  initial={false}
                  animate={
                    down
                      ? { y: 0, opacity: 1, rotate: tilt(r, i) }
                      : { y: -720, opacity: 0, rotate: tilt(r, i) * 3 }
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
                  className="-mx-0.5 mb-0 inline-block select-none md:cursor-grab md:mx-0.5"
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
