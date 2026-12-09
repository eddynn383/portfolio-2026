"use client"

import { ChevronsLeftRight, Minus, Plus } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import Image from "next/image"
import type React from "react"
import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

/* ── Chapter — a numbered section that opens and closes (accordion) ── */
const OPEN_EVENT = "chapter:open"
/** Fired when a chapter opens, so the others in its group close (one open at a time) */
const OPENED_EVENT = "chapter:opened"
const DURATION = 500

/** Brings the chapter's header back into view once the others have closed */
function settleInView(id: string) {
  setTimeout(() => {
    const el = document.getElementById(id)
    if (!el) return
    const top = el.getBoundingClientRect().top
    if (top < 0 || top > window.innerHeight * 0.6) el.scrollIntoView({ behavior: "smooth" })
  }, DURATION + 40)
}

/** Opens the chapter with this id, then scrolls to it */
export function openChapter(id: string) {
  window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: id }))
  requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }))
  settleInView(id)
}

export function Chapter({
  id,
  group,
  title,
  description,
  defaultOpen = false,
  children,
}: {
  id: string
  /** Chapters of the same group close each other */
  group: string
  title: string
  description: string
  defaultOpen?: boolean
  children: React.ReactNode
}) {
  const [open, setOpen] = useState(defaultOpen)
  // Clip the body only while it opens or closes, so hover effects aren't cut
  const [moving, setMoving] = useState(false)

  useEffect(() => {
    const show = () => {
      setMoving(true)
      setOpen(true)
      window.dispatchEvent(new CustomEvent(OPENED_EVENT, { detail: { id, group } }))
    }
    const onOpen = (e: Event) => {
      if ((e as CustomEvent<string>).detail === id) show()
    }
    const onOpened = (e: Event) => {
      const d = (e as CustomEvent<{ id: string; group: string }>).detail
      if (d.group === group && d.id !== id) {
        setOpen((o) => {
          if (o) setMoving(true)
          return false
        })
      }
    }
    const onHash = () => {
      if (window.location.hash.slice(1) === id) show()
    }
    onHash()
    window.addEventListener(OPEN_EVENT, onOpen)
    window.addEventListener(OPENED_EVENT, onOpened)
    window.addEventListener("hashchange", onHash)
    return () => {
      window.removeEventListener(OPEN_EVENT, onOpen)
      window.removeEventListener(OPENED_EVENT, onOpened)
      window.removeEventListener("hashchange", onHash)
    }
  }, [id, group])

  return (
    <section id={id} className="scroll-mt-24 border-t border-white/10">
      <h2>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-body`}
          onClick={() => {
            setMoving(true)
            if (open) return setOpen(false)
            setOpen(true)
            window.dispatchEvent(new CustomEvent(OPENED_EVENT, { detail: { id, group } }))
            settleInView(id)
          }}
          className="group flex w-full items-center gap-5 py-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring md:py-7"
        >
          <span className="flex min-w-0 flex-1 flex-col gap-1">
            <span className="text-[20px] leading-[1.3] font-medium tracking-[-0.01em] text-fg md:text-[22px]">{title}</span>
            <span className="text-[14px] leading-[1.5] text-dim md:text-[15px]">{description}</span>
          </span>
          <span
            aria-hidden
            className="relative flex size-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-fg transition-colors duration-300 group-hover:border-white/30 group-hover:bg-white/6"
          >
            <Plus
              className={cn(
                "absolute size-[18px] transition-all duration-300",
                open ? "rotate-90 opacity-0" : "rotate-0 opacity-100"
              )}
            />
            <Minus
              className={cn(
                "absolute size-[18px] transition-all duration-300",
                open ? "rotate-0 opacity-100" : "-rotate-90 opacity-0"
              )}
            />
          </span>
        </button>
      </h2>
      <div
        id={`${id}-body`}
        inert={!open}
        onTransitionEnd={(e) => {
          if (e.target === e.currentTarget) setMoving(false)
        }}
        className={cn(
          "grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
      >
        <div className={cn("min-h-0", (!open || moving) && "overflow-hidden")}>
          <div className="flex flex-col gap-12 pt-4 pb-14 md:gap-20 md:pt-6 md:pb-20">{children}</div>
        </div>
      </div>
    </section>
  )
}

/* ── "On this page" — sticky, highlights the section in view ── */
export function SectionNav({
  items,
}: {
  items: { id: string; label: string; sub?: boolean }[]
}) {
  const [active, setActive] = useState(items[0]?.id)

  useEffect(() => {
    // Active = the last section whose top has passed 30% of the viewport
    let raf = 0
    const update = () => {
      raf = 0
      const line = window.innerHeight * 0.3
      let current = items[0]?.id
      for (const i of items) {
        const el = document.getElementById(i.id)
        if (el && el.getBoundingClientRect().top <= line) current = i.id
      }
      setActive(current)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [items])

  return (
    <nav
      aria-label="On this page"
      className="flex flex-col gap-0.5 rounded-[20px] border border-white/22 bg-[rgba(20,20,20,0.6)] px-[18px] py-5 backdrop-blur-[12px]"
    >
      <p className="pb-2.5 text-[12px] font-medium tracking-[0.1em] text-dim uppercase">
        On this page
      </p>
      {items.map((item) => {
        const on = item.id === active
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={(e) => {
              e.preventDefault()
              openChapter(item.id)
              history.replaceState(null, "", `#${item.id}`)
            }}
            aria-current={on ? "location" : undefined}
            className={cn(
              "relative flex items-center gap-2.5 rounded-[10px] py-2 pr-2 text-[14px] leading-4 transition-colors duration-300 outline-none focus-visible:ring-2 focus-visible:ring-ring",
              item.sub ? "pl-4" : "pl-2",
              on ? "font-medium text-fg" : "text-dim hover:text-fg"
            )}
          >
            {on ? (
              <motion.span
                layoutId="toc-active"
                className="absolute inset-0 -z-10 rounded-[10px] bg-white/8"
                transition={{ type: "spring", stiffness: 400, damping: 35 }}
              />
            ) : null}
            <span
              aria-hidden
              className={cn(
                "size-1.5 shrink-0 rounded-full transition-all duration-300",
                on ? "bg-fg shadow-[0_0_8px_rgba(255,255,255,0.9)]" : "bg-white/25"
              )}
            />
            {item.label}
          </a>
        )
      })}
    </nav>
  )
}

/* ── Figure 1.0 — personality sliders, dots slide into place ── */
export function PersonalitySliders({
  rows,
}: {
  rows: { left: string; right: string; value: number }[]
}) {
  const reduce = useReducedMotion()
  return (
    <div className="flex flex-col gap-7 md:gap-9">
      {rows.map((r, i) => (
        <div
          key={r.left}
          className="grid grid-cols-[1fr_1fr] items-center gap-x-4 gap-y-3 md:grid-cols-[150px_1fr_150px] md:gap-7"
        >
          <span className="text-[14px] text-fg md:text-[16px]">{r.left}</span>
          <span className="order-last col-span-2 md:order-none md:col-span-1">
            <span className="relative block h-0.5 rounded-full bg-white/12">
              <motion.span
                aria-hidden
                className="absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3B82F6] shadow-[0_0_14px_rgba(59,130,246,0.8)]"
                initial={reduce ? false : { left: "50%", opacity: 0 }}
                whileInView={{ left: `${r.value}%`, opacity: 1 }}
                viewport={{ once: true, margin: "-15% 0px" }}
                transition={{ type: "spring", stiffness: 70, damping: 14, delay: i * 0.1 }}
                style={reduce ? { left: `${r.value}%` } : undefined}
              />
            </span>
          </span>
          <span className="text-right text-[14px] text-dim md:text-[16px]">{r.right}</span>
        </div>
      ))}
    </div>
  )
}

/* ── Figure 5.0 — mode chips you can actually toggle ── */
export function ModeChips({ modes }: { modes: string[] }) {
  const [active, setActive] = useState(modes[0])
  return (
    <div role="radiogroup" aria-label="Editor mode" className="flex flex-wrap gap-2.5">
      {modes.map((m) => {
        const on = m === active
        return (
          <button
            key={m}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => setActive(m)}
            className={cn(
              "relative rounded-full border px-3.5 py-2 text-[13px] font-semibold transition-colors duration-200 outline-none focus-visible:ring-4 focus-visible:ring-[#3B82F6]/40",
              on
                ? "border-transparent text-white"
                : "border-[#2e2e33] bg-[#1c1c1f] text-[#ededed] hover:border-[#3B82F6]/60"
            )}
          >
            {on ? (
              <motion.span
                layoutId="aion-mode"
                className="absolute inset-0 -z-0 rounded-full bg-[#3B82F6]"
                transition={{ type: "spring", stiffness: 500, damping: 35 }}
              />
            ) : null}
            <span className="relative">{m}</span>
          </button>
        )
      })}
    </div>
  )
}

/* ── Colour swatch — click to copy the hex ── */
export function Swatch({
  name,
  hex,
  role,
}: {
  name: string
  hex: string
  role: string
}) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard?.writeText(hex).then(() => {
          setCopied(true)
          setTimeout(() => setCopied(false), 1400)
        })
      }}
      className="group flex flex-col gap-3 text-left outline-none"
      aria-label={`Copy ${name} ${hex}`}
    >
      <span
        className="relative block h-[140px] w-full rounded-[16px] border border-white/10 transition-transform duration-300 group-hover:-translate-y-1 group-focus-visible:ring-2 group-focus-visible:ring-ring md:h-[180px] lg:h-[220px]"
        style={{ backgroundColor: hex }}
      >
        <span
          className={cn(
            "absolute right-3 bottom-3 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur transition-opacity duration-200",
            copied ? "opacity-100" : "opacity-0 group-hover:opacity-100"
          )}
        >
          {copied ? "Copied" : "Copy"}
        </span>
      </span>
      <span className="flex flex-col gap-1.5">
        <span className="text-[16px] font-medium text-fg">{name}</span>
        <span className="text-[13px] text-dim">
          {hex} — {role}
        </span>
      </span>
    </button>
  )
}

/* ── Case study page shell: "Case study / Design system" switch + "On this page" ── */
type TocItem = { id: string; label: string; sub?: boolean }

export function CaseStudyShell({
  hero,
  story,
  design,
  storyToc,
  designToc = [],
  after,
  accent,
}: {
  hero: React.ReactNode
  story: React.ReactNode
  design?: React.ReactNode
  storyToc: TocItem[]
  designToc?: TocItem[]
  after: React.ReactNode
  accent?: string
}) {
  const [view, setView] = useState<"story" | "design">("story")
  const panels = useRef<HTMLDivElement>(null)

  // Deep links (#design, #colour…) open the Design system view
  useEffect(() => {
    if (!design) return
    const sync = () => {
      const id = window.location.hash.slice(1)
      if (id === "design" || designToc.some((t) => t.id === id)) setView("design")
      else if (storyToc.some((t) => t.id === id)) setView("story")
    }
    sync()
    window.addEventListener("hashchange", sync)
    return () => window.removeEventListener("hashchange", sync)
  }, [design, designToc, storyToc])

  const choose = (v: "story" | "design") => {
    if (v === view) return
    setView(v)
    // Already reading below the switch? Start the other view from its top.
    const el = panels.current
    if (el && el.getBoundingClientRect().top < 0) {
      window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top - 72 })
    }
  }

  return (
    <div
      className="relative mx-auto flex max-w-[1440px] gap-14 px-5 md:px-10 xl:pl-[120px]"
      style={accent ? ({ "--accent": accent } as React.CSSProperties) : undefined}
    >
      <article className="min-w-0 flex-1 xl:max-w-[1040px]">
        {hero}
        {design ? (
          <div className="sticky top-3 z-30 flex pt-2 pb-6 md:top-5 md:pb-8">
            <div
              role="tablist"
              aria-label="View"
              className="flex w-full gap-1 rounded-full border border-white/12 bg-[#141414] p-1 shadow-[0_12px_40px_rgba(0,0,0,0.5)] md:w-fit"
            >
              {(
                [
                  ["story", "Case study"],
                  ["design", "Design system"],
                ] as const
              ).map(([v, label]) => (
                <button
                  key={v}
                  type="button"
                  role="tab"
                  id={`view-${v}`}
                  aria-selected={view === v}
                  aria-controls={`panel-${v}`}
                  onClick={() => choose(v)}
                  className={cn(
                    "relative isolate flex-1 rounded-full px-4 py-2.5 text-center text-[14px] md:flex-none md:py-2 font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring md:px-5",
                    view === v ? "text-[#0a0a0a]" : "text-dim hover:text-fg"
                  )}
                >
                  {view === v ? (
                    <motion.span
                      layoutId="case-view"
                      className="absolute inset-0 -z-10 rounded-full bg-fg"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  ) : null}
                  {label}
                </button>
              ))}
            </div>
          </div>
        ) : null}
        <div ref={panels}>
          <div
            id="panel-story"
            role={design ? "tabpanel" : undefined}
            aria-labelledby={design ? "view-story" : undefined}
            hidden={view !== "story"}
          >
            {story}
          </div>
          {design ? (
            <div id="panel-design" role="tabpanel" aria-labelledby="view-design" hidden={view !== "design"}>
              {design}
            </div>
          ) : null}
        </div>
        {after}
      </article>

      <aside className="hidden w-[184px] shrink-0 xl:block">
        <div className="sticky top-6 mt-6">
          <SectionNav key={view} items={view === "design" ? designToc : storyToc} />
        </div>
      </aside>
    </div>
  )
}

/* ── Before / after — drag (or use the arrow keys) to compare ── */
export function BeforeAfter({
  before,
  after,
}: {
  before: { src: string; width?: number; height?: number; alt: string }
  after: { src: string; width?: number; height?: number; alt: string }
}) {
  const [pos, setPos] = useState(50)
  return (
    <div className="relative select-none">
      <Image
        src={after.src}
        alt={after.alt}
        width={after.width ?? 2880}
        height={after.height ?? 1560}
        sizes="(min-width: 1280px) 1040px, 100vw"
        className="h-auto w-full"
      />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image
          src={before.src}
          alt={before.alt}
          width={before.width ?? 2880}
          height={before.height ?? 1560}
          sizes="(min-width: 1280px) 1040px, 100vw"
          className="h-full w-full object-cover"
        />
      </div>
      <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-medium text-fg">
        Before
      </span>
      <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-medium text-fg">
        After
      </span>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-fg shadow-[0_0_10px_rgba(255,255,255,0.8)]"
        style={{ left: `${pos}%` }}
      >
        <span className="absolute top-1/2 left-1/2 flex size-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-fg text-[#0a0a0a]">
          <ChevronsLeftRight className="size-4" />
        </span>
      </span>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Compare before and after"
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  )
}
