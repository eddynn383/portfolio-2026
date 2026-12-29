"use client"

import { type ReactNode, useLayoutEffect, useRef } from "react"
import { cn } from "@/lib/utils"

/**
 * Vertical path: a line from the first to the last `[data-dot]` inside it, at
 * their centre. Lay the dots out on a line of the page grid, so the path
 * replaces that line instead of running next to it.
 */
export function PathLine({ children, className }: { children: ReactNode; className?: string }) {
  const box = useRef<HTMLDivElement>(null)
  const line = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    const measure = () => {
      const dots = el.querySelectorAll<HTMLElement>("[data-dot]")
      if (!line.current || dots.length < 2) return
      const r = el.getBoundingClientRect()
      const a = dots[0].getBoundingClientRect()
      const z = dots[dots.length - 1].getBoundingClientRect()
      Object.assign(line.current.style, {
        left: `${a.left - r.left + a.width / 2 - 1}px`,
        top: `${a.top - r.top + a.height / 2}px`,
        height: `${z.top - a.top}px`,
      })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    // Draws itself once, when it comes into view
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        if (line.current) line.current.style.scale = "1 1"
      },
      { rootMargin: "0px 0px -25% 0px" }
    )
    io.observe(el)
    return () => {
      ro.disconnect()
      io.disconnect()
    }
  }, [])

  return (
    <div ref={box} className={cn("relative", className)}>
      <span
        ref={line}
        aria-hidden
        style={{ scale: "1 0" }}
        className="absolute w-0.5 origin-top transition-[scale] duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] bg-[linear-gradient(180deg,#f0f0f0,#6a6a6a_40%,#3a3a3a)]"
      />
      {children}
    </div>
  )
}
