/** Pictogram without motion, for lists and the editor */
export function MiniGlyph({ rows, className }: { rows: string[]; className?: string }) {
  return (
    <svg aria-hidden viewBox={`0 0 20 ${rows.length}`} className={className} fill="#f5f5f5">
      {rows.flatMap((r, y) =>
        [...r].map((c, x) =>
          c === "." ? null : (
            <rect key={`${x}.${y}`} x={x + 0.08} y={y + 0.08} width={0.84} height={0.84} fillOpacity={c === "#" ? 1 : 0.38} />
          )
        )
      )}
    </svg>
  )
}
