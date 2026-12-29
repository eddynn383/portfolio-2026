import { ArrowRight, Download } from "lucide-react"
import { cn } from "@/lib/utils"

const kinds = {
  /** Goes somewhere: the arrow leaves to the right, the next one follows */
  go: { Icon: ArrowRight, out: "group-hover/pill:translate-x-[130%]", from: "-translate-x-[130%]" },
  /** Downloads: the arrow drops, the next one lands */
  download: { Icon: Download, out: "group-hover/pill:translate-y-[130%]", from: "-translate-y-[130%]" },
} as const

/** Icon of a pill button; on hover it moves the way the action goes */
export function SwapIcon({ kind = "go" }: { kind?: keyof typeof kinds }) {
  const { Icon, out, from } = kinds[kind]
  const move = "transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
  return (
    <span aria-hidden className="relative block size-4 overflow-hidden">
      <Icon className={cn(move, out)} />
      <Icon className={cn("absolute inset-0", move, from, "group-hover/pill:translate-0")} />
    </span>
  )
}
