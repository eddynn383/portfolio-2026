"use client"

import { type ReactNode, useLayoutEffect, useRef } from "react"

/**
 * Nudges a horizontal path vertically (at most half a square) so its line falls
 * on the nearest row of the page grid. `line` = distance from the top of the
 * element to the middle of the line. Desktop only: phones stack the path.
 */
export function SnapRow({ line, children, className }: { line: number; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const wide = window.matchMedia("(min-width: 1024px)")
    const snap = () => {
      el.style.top = "0px"
      if (!wide.matches) return
      const y = el.getBoundingClientRect().top + window.scrollY + line
      el.style.top = `${Math.round(y / 80) * 80 - y}px`
    }
    snap()
    // Anything above that changes height (fonts, images) moves the rows
    const ro = new ResizeObserver(snap)
    ro.observe(document.body)
    return () => ro.disconnect()
  }, [line])

  return (
    <div ref={ref} className={className} style={{ position: "relative" }}>
      {children}
    </div>
  )
}
