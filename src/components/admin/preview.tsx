"use client"

import dynamic from "next/dynamic"
import { type ReactNode, useEffect, useRef, useState } from "react"
import { StudyDetails } from "@/components/education/study-details"
import { EntryRow } from "@/components/education/study"
import { HobbyCard, HobbyDetails } from "@/components/hobbies/hobby"
import { PathDot } from "@/components/site/primitives"
import { ProjectCard } from "@/components/work/project-card"
import {
  isEntry,
  isHobby,
  isNow,
  isProject,
  isStudy,
  type Item,
  period,
  projectHasDetails,
  type ProjectData,
  studyLine,
} from "@/content/types"

const CasePreview = dynamic(() => import("@/components/admin/case-preview"), { ssr: false })

const asProject = (i: Item<ProjectData>) => ({
  slug: i.slug,
  number: "",
  title: i.data.title || "Untitled",
  description: i.data.description,
  chapter: i.section as "now",
  tint: i.data.tint,
  caseStudy: projectHasDetails(i.data),
  image: i.data.image || undefined,
})

export const hasDetailsPage = (i: Item) => isProject(i) || isStudy(i) || isHobby(i)

/** The same components as on the site, so what you see is what gets published */
export function Preview({ item: i, view }: { item: Item; view: "page" | "details" }) {
  if (view === "details") {
    return (
      <Page>
        {isProject(i) ? (
          <CasePreview data={i.data} slug={i.slug} project={asProject(i)} />
        ) : isStudy(i) ? (
          <StudyDetails study={{ ...i.data, title: i.data.title || "Untitled" }} />
        ) : isHobby(i) ? (
          <HobbyDetails hobby={{ ...i.data, title: i.data.title || "Untitled" }} />
        ) : null}
      </Page>
    )
  }
  return (
    <Still>
      {isProject(i) ? (
        <ProjectCard p={asProject(i)} sizes="(min-width: 1024px) 480px, 100vw" />
      ) : isStudy(i) ? (
        <div className="flex gap-4 pt-2 text-[16px] leading-[1.5]">
          <PathDot on className="mt-8" />
          <div className="min-w-0">
            <p className="text-dim">{period(i.data)}</p>
            <p className="font-display-serif text-[32px] leading-[1.12] tracking-[-0.02em] md:text-[36px]">
              {i.data.title || "Untitled"}
            </p>
            <p className="mt-1">{studyLine(i.data)}</p>
            {i.data.note ? <p className="text-dim">{i.data.note}</p> : null}
          </div>
        </div>
      ) : isEntry(i) ? (
        <ul>
          <EntryRow entry={{ ...i.data, title: i.data.title || "Untitled" }} />
        </ul>
      ) : isHobby(i) ? (
        <HobbyCard hobby={{ ...i.data, title: i.data.title || "Untitled" }} slug={i.slug} />
      ) : isNow(i) ? (
        <dl className="glass rounded-[20px] p-5 text-[16px] md:text-[17px]">
          <div className="flex gap-4">
            <dt className="w-[92px] shrink-0 text-dim">{i.data.label || "Label"}</dt>
            <dd className="font-medium">{i.data.title || "Untitled"}</dd>
          </div>
        </dl>
      ) : null}
    </Still>
  )
}

/** Links inside a preview lead nowhere */
function Still({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      data-preview
      className={className}
      onClickCapture={(e) => {
        if ((e.target as HTMLElement).closest("a")) e.preventDefault()
      }}
    >
      {children}
    </div>
  )
}

const WIDE = 1280

/** The details page as on a laptop, made smaller to fit. Phones show it at their own size. */
function Page({ children }: { children: ReactNode }) {
  const outer = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLDivElement>(null)
  const [fit, setFit] = useState<{ scale: number; height: number } | null>(null)
  useEffect(() => {
    const o = outer.current
    const n = inner.current
    if (!o || !n) return
    const measure = () => {
      const scale = window.innerWidth >= 1024 ? o.clientWidth / WIDE : 1
      setFit({ scale, height: n.offsetHeight * scale })
    }
    const ro = new ResizeObserver(measure)
    ro.observe(o)
    ro.observe(n)
    return () => ro.disconnect()
  }, [])
  const small = fit && fit.scale !== 1
  return (
    <Still className="overflow-x-clip overflow-y-auto overscroll-contain rounded-[20px] border border-white/24 bg-ink max-lg:-mx-3 lg:max-h-[calc(100svh-120px)]">
      <div ref={outer} style={small ? { height: fit.height } : undefined} className="overflow-hidden">
        <div
          ref={inner}
          className="origin-top-left pb-6"
          style={small ? { width: WIDE, transform: `scale(${fit.scale})` } : undefined}
        >
          {children}
        </div>
      </div>
    </Still>
  )
}
