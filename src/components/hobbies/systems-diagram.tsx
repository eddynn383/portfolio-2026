"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

const W = 430
const H = 420
// Node centres from Figma frame 31:213
const nodes = {
  Economy: [90, 89],
  Policies: [329, 110],
  Players: [209, 219],
  Events: [99, 329],
  Budget: [339, 319],
} as const
type Node = keyof typeof nodes

const links: [Node, Node][] = [
  ["Economy", "Players"],
  ["Policies", "Players"],
  ["Events", "Players"],
  ["Budget", "Players"],
  ["Policies", "Budget"],
]

/** "Game systems diagram — nodes pulse": dashed links flow, hover a node to highlight its links. */
export function SystemsDiagram() {
  const [hover, setHover] = useState<Node | null>(null)

  return (
    <div className="relative h-[300px] w-full overflow-hidden rounded-[18px] border border-white/8 bg-[#0b0b0b] md:h-[340px] lg:h-[420px]">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="none"
        className="absolute inset-0 size-full"
        aria-hidden
      >
        {links.map(([a, b]) => {
          const on = hover === null || hover === a || hover === b
          return (
            <line
              key={`${a}-${b}`}
              x1={nodes[a][0]}
              y1={nodes[a][1]}
              x2={nodes[b][0]}
              y2={nodes[b][1]}
              stroke="white"
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
              strokeDasharray="4 4"
              className="animate-[dash-flow_1.2s_linear_infinite] transition-opacity duration-300"
              style={{ opacity: on ? (hover ? 0.8 : 0.35) : 0.08 }}
            />
          )
        })}
      </svg>
      {(Object.keys(nodes) as Node[]).map((n) => {
        const [x, y] = nodes[n]
        const center = n === "Players"
        return (
          <button
            key={n}
            type="button"
            onPointerEnter={() => setHover(n)}
            onPointerLeave={() => setHover(null)}
            onFocus={() => setHover(n)}
            onBlur={() => setHover(null)}
            className={cn(
              "absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/25 px-3.5 py-2 text-[13px] font-medium whitespace-nowrap transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-ring",
              center
                ? "animate-[soft-glow_2.4s_ease-in-out_infinite] bg-fg text-[#0a0a0a] shadow-[0_0_18px_rgba(255,255,255,0.7)]"
                : "bg-[#1a1a1a] text-fg hover:border-white/60",
              hover === n && !center && "bg-[#2a2a2a] shadow-[0_0_14px_rgba(255,255,255,0.35)]"
            )}
            style={{ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` }}
          >
            {n}
          </button>
        )
      })}
    </div>
  )
}
