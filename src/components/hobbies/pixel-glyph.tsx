"use client"

import { type CSSProperties, useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

/*
 * Pictograms lit up on a small copy of the page grid, one square at a time:
 * "#" is on, "+" is dim, "." stays empty. 20 squares wide, an even number of rows.
 */
const glyphs = {
  game: [
    "....................",
    ".##.##.##...........",
    ".##.##.##...........",
    ".########...........",
    "..######......+++...",
    "..######.....+++++..",
    "..######.....+++++..",
    "..######......+++...",
    "..######......+++...",
    "..######.....+++++..",
    ".########....+++++..",
    "##########..+++++++.",
    "++..++..++..++..++..",
    "++..++..++..++..++..",
    "..++..++..++..++..++",
    "..++..++..++..++..++",
  ],
  belt: [
    "....................",
    "....................",
    "++++++++####++++++++",
    "++++++++####++++++++",
    "+++++++######+++++++",
    ".......##..##.......",
    "......###..###......",
    ".....###....###.....",
    "....###......###....",
    "...###........###...",
    "...##..........##...",
    "....................",
  ],
  camera: [
    "....................",
    "......++++++........",
    ".....++++++++...##..",
    "..++++++++++++++++..",
    "..++++++####++++++..",
    "..+++++#....#+++++..",
    "..+++++#.##.#+++++..",
    "..+++++#.##.#+++++..",
    "..+++++#....#+++++..",
    "..++++++####++++++..",
    "..++++++++++++++++..",
    "....................",
  ],
  manga: [
    "....................",
    "..++++++++.+++++++..",
    "..+......+.+.....+..",
    "..+.###..+.+.....+..",
    "..+.##...+.+..##.+..",
    "..++++++++.+.###.+..",
    "...........+.....+..",
    "..+++++....+++++++..",
    "..+...+.............",
    "..+.#.+.++++++++++..",
    "..+++++.++++++++++..",
    "....................",
  ],
  music: [
    "....................",
    ".............#......",
    ".......#.....+......",
    ".#.....+..#..+..#...",
    ".+..#..+..+..+..+...",
    ".+..+..+..+..+..+.#.",
    ".+..+..+..+..+..+.+.",
    ".+..+..+..+..+..+.+.",
    ".+..+..+..+..+..+.+.",
    ".+..+..+..+..+..+.+.",
    ".+..+..+..+..+..+.+.",
    "....................",
  ],
  policy: [
    "....................",
    ".........##.........",
    ".......######.......",
    ".....##########.....",
    "...##############...",
    "....................",
    "....++...++...++....",
    "....++...++...++....",
    "....++...++...++....",
    "....++...++...++....",
    "...++++++++++++++...",
    "....................",
  ],
} satisfies Record<string, string[]>

export type GlyphName = keyof typeof glyphs

/**
 * Lights up square by square when it comes into view; hovering the card sends
 * a wave through it. Decorative: the title of the card says what it is.
 */
export function PixelGlyph({ name, className }: { name: GlyphName; className?: string }) {
  const rows: string[] = glyphs[name]
  const cells = rows.flatMap((row, y) => [...row].map((c, x) => ({ x, y, c })).filter((p) => p.c !== "."))
  // The belt runs on to both edges of the panel
  if (name === "belt")
    for (const y of [2, 3, 4])
      for (let i = 1; i <= 8; i++) cells.push({ x: -i, y, c: "+" }, { x: 19 + i, y, c: "+" })

  const ref = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<"off" | "drawing" | "on">("off")
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let t: ReturnType<typeof setTimeout>
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        setState("drawing")
        t = setTimeout(() => setState("on"), 1200)
      },
      { threshold: 0.35 }
    )
    io.observe(el)
    return () => {
      io.disconnect()
      clearTimeout(t)
    }
  }, [])

  return (
    <div
      ref={ref}
      data-state={state}
      aria-hidden
      className={cn(
        "pixel-glyph relative overflow-hidden rounded-[16px] bg-[#0b0b0b] [--px:clamp(12px,calc((100vw-62px)/20.5),16px)] md:[--px:20px]",
        className
      )}
    >
      {/* Laid out from the centre, so the lines run between the squares */}
      <span className="absolute top-1/2 left-1/2 h-[calc(60*var(--px))] w-[calc(100*var(--px))] -translate-1/2 bg-[linear-gradient(90deg,rgba(255,255,255,.07)_1px,transparent_1px),linear-gradient(rgba(255,255,255,.07)_1px,transparent_1px)] bg-size-[var(--px)_var(--px)]" />
      <svg
        viewBox={`0 0 20 ${rows.length}`}
        className="absolute top-1/2 left-1/2 w-[calc(20*var(--px))] -translate-1/2 overflow-visible"
        fill="#f5f5f5"
      >
        {cells.map((p) => (
          <rect
            key={`${p.x}.${p.y}`}
            x={p.x + 0.1}
            y={p.y + 0.1}
            width={0.85}
            height={0.85}
            style={{ "--d": `${(p.x + rows.length - p.y) * 20}ms`, "--w": `${p.x * 22}ms` } as CSSProperties}
            fillOpacity={p.c === "#" ? 1 : 0.38}
          />
        ))}
      </svg>
    </div>
  )
}
