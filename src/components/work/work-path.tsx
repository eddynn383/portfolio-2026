"use client"

import { ArrowUpRight } from "lucide-react"
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react"
import Link from "next/link"
import { type ReactNode, useRef, useState } from "react"
import { GlassCard } from "@/components/site/primitives"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  chapters,
  type Project,
  type ProjectCategory,
  projectHref,
  projects,
} from "@/content/projects"
import { cn } from "@/lib/utils"
import { Ribbon } from "@/components/work/ribbon"
import { PageHero } from "@/components/site/page-hero"

type Filter = "all" | ProjectCategory

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "ux", label: "UX" },
  { value: "fe", label: "Front-end" },
  { value: "side", label: "Side projects" },
]

function Thumb({ p, className }: { p: Project; className?: string }) {
  return (
    <div
      className={cn("rounded-[14px] border border-white/6", className)}
      style={{
        backgroundImage: p.image
          ? `url(${p.image})`
          : `linear-gradient(146deg, ${p.tint[0]} 0%, ${p.tint[1]} 71%)`,
        backgroundSize: "cover",
        backgroundPosition: "top center",
      }}
    />
  )
}

/** "Story / Path Row" — hover expands the thumbnail, title shifts right. */
function PathRow({ p }: { p: Project }) {
  return (
    <Link
      href={projectHref(p)}
      {...(projectHref(p).startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
      className="group block rounded-[24px] outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {/* md+: horizontal row */}
      <GlassCard className="hidden items-center gap-5 rounded-[24px] py-5 pr-7 pl-5 shadow-[0_20px_50px_rgba(0,0,0,0.5)] md:flex lg:gap-7">
        <span className="w-5 shrink-0 text-[13px] font-medium text-dim">{p.number}</span>
        <Thumb
          p={p}
          className="h-[112px] w-[168px] shrink-0"
        />
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <p className="text-[24px] font-medium tracking-[-0.02em] text-fg lg:text-[28px]">
            {p.title}
          </p>
          <p className="text-[15px] leading-[1.5] text-dim">{p.description}</p>
        </div>
        <p className="hidden w-[170px] shrink-0 text-[13px] font-medium text-dim lg:block">
          {p.tagLine}
        </p>
        <span
          aria-hidden
          className="text-[24px] text-fg transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
        >
          <ArrowUpRight className="size-6" strokeWidth={1.75} />
        </span>
      </GlassCard>

      {/* mobile: project card */}
      {/* No backdrop-filter on phones: Android Chrome paints blurred layers inside
          scrolling/animated lists as dark blocks over neighbouring cards */}
      <GlassCard
        tilt={false}
        className="flex flex-col gap-3.5 rounded-[22px] !bg-[#151515] p-[13px] pb-5 ![backdrop-filter:none] ![-webkit-backdrop-filter:none] md:hidden"
      >
        <Thumb p={p} className="h-[170px] w-full" />
        <div className="flex flex-col gap-2 px-2">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-medium text-dim">{p.number}</span>
            <ArrowUpRight aria-hidden className="size-5 text-fg" strokeWidth={1.75} />
          </div>
          <p className="text-[22px] leading-tight font-medium tracking-[-0.02em] text-fg">{p.title}</p>
          <p className="text-[15px] leading-[1.5] text-dim">{p.description}</p>
          <p className="text-[13px] font-medium text-dim">{p.tagLine}</p>
        </div>
      </GlassCard>
    </Link>
  )
}

export function WorkFilter({
  value,
  onChange,
}: {
  value: Filter
  onChange: (v: Filter) => void
}) {
  return (
    <ToggleGroup
      aria-label="Filter projects"
      value={[value]}
      onValueChange={(v: string[]) => v[0] && onChange(v[0] as Filter)}
      spacing={2}
      className="flex-nowrap"
    >
      {filters.map((f) => (
        <ToggleGroupItem
          key={f.value}
          value={f.value}
          className="relative h-auto shrink-0 rounded-full border border-[#2e2e2e] bg-transparent px-3.5 py-2 text-[13px] whitespace-nowrap sm:px-5 sm:py-[11px] sm:text-[14px] font-medium text-fg hover:bg-white/8 hover:text-fg aria-pressed:border-transparent aria-pressed:bg-transparent aria-pressed:text-[#0a0a0a] data-[pressed]:text-[#0a0a0a]"
        >
          {value === f.value ? (
            <motion.span
              layoutId="work-filter"
              className="absolute inset-0 -z-10 rounded-full bg-fg"
              transition={{ type: "spring", stiffness: 420, damping: 34 }}
            />
          ) : null}
          <span className="relative">{f.label}</span>
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}

export function WorkPath({ title, lead }: { title?: ReactNode; lead: string }) {
  const [filter, setFilter] = useState<Filter>("all")
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 60%", "end 60%"],
  })
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  const visible = projects.filter(
    (p) => filter === "all" || p.categories.includes(filter)
  )

  return (
    <>
      <PageHero
        title={title}
        description={<p>{lead}</p>}
        scrollTo="path"
        scrollLabel="Scroll to travel through the years"
      />

      <div id="path" ref={ref} className="relative scroll-mt-4 px-5 md:px-10">
        {/* Filters stay in reach while travelling through the chapters */}
        <div className="sticky top-4 z-20 flex justify-center pt-6 md:justify-end">
          <div className="isolate max-w-full overflow-x-auto rounded-full border border-white/12 bg-[rgba(20,20,20,0.94)] p-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.5)] md:bg-[rgba(20,20,20,0.7)] md:backdrop-blur-md">
            <WorkFilter value={filter} onChange={setFilter} />
          </div>
        </div>

        {/* Ribbon that weaves around the chapters */}
        <Ribbon container={ref} progress={fill} />

        <LayoutGroup>
          {chapters.map((c) => {
            const items = visible.filter((p) => p.chapter === c.id)
            return (
              <motion.section
                layout={!reduce}
                key={c.id}
                aria-labelledby={`chapter-${c.id}`}
                data-chapter
                className={cn(
                  "relative z-10 flex min-h-svh flex-col justify-center gap-5 py-12 md:py-16 lg:flex-row lg:items-center lg:gap-10",
                  items.length === 0 && "opacity-40"
                )}
              >
                <div className="lg:w-[380px] lg:shrink-0">
                  <p className="text-[13px] font-medium text-dim">Chapter {c.number}</p>
                  <h2
                    id={`chapter-${c.id}`}
                    className="mt-2 text-[40px] leading-[1.2] font-medium tracking-[-0.04em] text-fg md:text-[48px] lg:mt-3 lg:text-[53px]"
                  >
                    {c.title}
                  </h2>
                  <p className="mt-2 max-w-[300px] text-[15px] leading-[1.5] text-dim md:max-w-none lg:mt-3 lg:max-w-[300px] lg:text-[16px]">
                    {c.lead}
                  </p>
                </div>
                <ul className="flex w-full flex-1 flex-col gap-3">
                  <AnimatePresence mode="popLayout" initial={false}>
                    {items.map((p) => (
                      <motion.li
                        key={p.slug}
                        layout={!reduce}
                        initial={{ opacity: 0, scale: 0.97 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.97 }}
                        transition={{ type: "spring", stiffness: 300, damping: 32 }}
                      >
                        <PathRow p={p} />
                      </motion.li>
                    ))}
                  </AnimatePresence>
                  {items.length === 0 ? (
                    <li className="py-6 text-[15px] text-dim">No projects in this chapter for this filter.</li>
                  ) : null}
                </ul>
              </motion.section>
            )
          })}
        </LayoutGroup>
      </div>
    </>
  )
}
