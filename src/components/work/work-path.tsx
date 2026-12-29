"use client"

import { ArrowUpRight } from "lucide-react"
import { useScroll, useSpring } from "motion/react"
import Link from "next/link"
import { type ReactNode, useRef } from "react"
import { GlassCard } from "@/components/site/primitives"
import { chapters, type Project, projectHref, projects } from "@/content/projects"
import { cn } from "@/lib/utils"
import { Ribbon } from "@/components/work/ribbon"
import { PageHero } from "@/components/site/page-hero"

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
        // Without this the image repeats under the border as a thin line
        backgroundOrigin: "border-box",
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

export function WorkPath({ title, lead }: { title?: ReactNode; lead: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 60%", "end 60%"],
  })
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <>
      <PageHero
        title={title}
        description={<p>{lead}</p>}
        scrollTo="path"
        scrollLabel="Scroll to travel through the years"
      />

      <div id="path" ref={ref} className="relative scroll-mt-4 px-5 md:px-10">
        {/* Ribbon that weaves around the chapters */}
        <Ribbon container={ref} progress={fill} />

        {chapters.map((c) => {
          const items = projects.filter((p) => p.chapter === c.id)
          if (items.length === 0) return null
          return (
            <section
              key={c.id}
              aria-labelledby={`chapter-${c.id}`}
              data-chapter
              className="relative z-10 flex flex-col md:min-h-svh justify-center gap-5 py-12 md:py-16 lg:flex-row lg:items-center lg:gap-10"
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
                {items.map((p) => (
                  <li key={p.slug}>
                    <PathRow p={p} />
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>
    </>
  )
}
