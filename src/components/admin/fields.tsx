"use client"

import { ChevronDown, CircleAlert, ImageIcon, Plus, X } from "lucide-react"
import Image from "next/image"
import { createContext, type ReactNode, use, useEffect, useId, useRef, useState } from "react"
import { iconButton, Squares, Switch } from "@/components/admin/controls"
import { pillClass } from "@/components/site/primitives"
import type { FieldErrors } from "@/content/clean"
import { GLYPH_WIDTH } from "@/content/empty"
import type { Image as Picture, Pair } from "@/content/types"
import { cn } from "@/lib/utils"

/** What every field of the form needs to know */
export const FormContext = createContext<{
  errors: FieldErrors
  canUpload: boolean
  /** Pictures on their way: saving waits for them */
  uploading: (change: 1 | -1) => void
}>({ errors: {}, canUpload: false, uploading: () => {} })

const box = (error?: boolean) =>
  cn(
    "w-full rounded-[12px] border bg-[#0c0c0c] px-3.5 text-[16px] text-fg transition-colors outline-none placeholder:text-[#8a8a8a] focus-visible:border-fg focus-visible:ring-1 focus-visible:ring-fg md:text-[15px]",
    error ? "border-[#ff8a80] ring-1 ring-[#ff8a80]" : "border-[#6b6b6b] hover:border-[#8a8a8a]"
  )
const single = "h-11 md:h-9"

function Wrap({
  id,
  label,
  error,
  hint,
  className,
  children,
}: {
  id: string
  label: string
  error?: string
  hint?: string
  className?: string
  children: ReactNode
}) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-2", className)}>
      <label htmlFor={id} className="text-[15px] leading-[22px] font-medium">
        {label}
      </label>
      {children}
      {hint && !error ? (
        <p id={`${id}-hint`} className="text-[15px] leading-[1.45] text-dim">
          {hint}
        </p>
      ) : null}
      {error ? <Problem id={`${id}-error`}>{error}</Problem> : null}
    </div>
  )
}

export function Problem({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <p id={id} className="flex animate-in gap-2 text-[15px] leading-[22px] text-[#ff9d95] duration-200 fade-in slide-in-from-top-1">
      <CircleAlert aria-hidden className="mt-0.5 size-[18px] shrink-0" />
      {children}
    </p>
  )
}

type TextProps = {
  label: string
  value: string
  onChange: (v: string) => void
  /** Key of the field in the list of errors */
  name?: string
  placeholder?: string
  hint?: string
  rows?: number
  className?: string
  type?: "text" | "url"
}

export function Text({ label, value, onChange, name, placeholder, hint, rows, className, type = "text" }: TextProps) {
  const id = useId()
  const error = use(FormContext).errors[name ?? ""]
  const props = {
    id,
    value,
    placeholder,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? `${id}-error` : hint ? `${id}-hint` : undefined,
    onChange: (e: { target: { value: string } }) => onChange(e.target.value),
  }
  return (
    <Wrap id={id} label={label} error={error} hint={hint} className={className}>
      {rows ? (
        // Grows with the text
        <textarea {...props} rows={rows} className={cn(box(Boolean(error)), "field-sizing-content resize-y py-2 leading-[1.5]")} />
      ) : (
        <input {...props} type="text" inputMode={type === "url" ? "url" : undefined} autoCapitalize={type === "url" ? "none" : undefined} className={cn(box(Boolean(error)), single)} />
      )}
    </Wrap>
  )
}

/** A list edited as text: one item per line, or paragraphs with a blank line between */
export function TextList({
  value,
  onChange,
  by = "\n",
  ...props
}: Omit<TextProps, "value" | "onChange"> & {
  value: string[] | undefined
  onChange: (v: string[]) => void
  by?: "\n" | "\n\n" | ","
}) {
  // Kept as typed; empty items are dropped when it's saved
  const text = (value ?? []).join(by)
  return <Text rows={by === "," ? undefined : 3} {...props} value={text} onChange={(t) => onChange(t ? t.split(by) : [])} />
}

export function Select({
  label,
  value,
  onChange,
  options,
  name,
  className,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  options: { value: string; label: string }[]
  name?: string
  className?: string
}) {
  const id = useId()
  const error = use(FormContext).errors[name ?? ""]
  return (
    <Wrap id={id} label={label} error={error} className={className}>
      <span className="relative">
        <select
          id={id}
          value={value}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          onChange={(e) => onChange(e.target.value)}
          className={cn(box(Boolean(error)), single, "cursor-pointer appearance-none truncate pr-10 [&>option]:bg-[#141414]")}
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2" />
      </span>
    </Wrap>
  )
}

export function Toggle({ label, hint, value, onChange }: { label: string; hint: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between gap-5">
      <div className="text-[15px] leading-[1.5]">
        <p className="font-medium">{label}</p>
        <p className="text-dim">{hint}</p>
      </div>
      <Switch checked={value} onChange={onChange} label={label} />
    </div>
  )
}

const small = "h-9 px-4 text-[14px] md:h-7 md:px-3 md:text-[13px]"

export function AddButton({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className={pillClass("ghost", "S", cn("w-fit", small))}>
      <Plus aria-hidden />
      {children}
    </button>
  )
}

/** Rows made of a short and a long text: goals, steps, details */
export function Pairs({
  legend,
  value,
  onChange,
  labels = ["Title", "Text"],
  add,
  long = true,
}: {
  legend: string
  value: Pair[] | undefined
  onChange: (v: Pair[]) => void
  labels?: [string, string]
  add: string
  /** The second text is a paragraph */
  long?: boolean
}) {
  const list = value ?? []
  const set = (i: number, p: Partial<Pair>) => onChange(list.map((x, n) => (n === i ? { ...x, ...p } : x)))
  return (
    <fieldset className="flex min-w-0 flex-col gap-3">
      <legend className="mb-2 text-[15px] leading-[22px] font-medium">{legend}</legend>
      {list.map((p, i) => (
        <div key={i} className="flex items-start gap-1.5">
          <div className={cn("grid min-w-0 flex-1 gap-2", long ? "md:grid-cols-[2fr_3fr]" : "grid-cols-2")}>
            <input
              aria-label={`${legend}, ${labels[0]} ${i + 1}`}
              placeholder={labels[0]}
              value={p.title}
              onChange={(e) => set(i, { title: e.target.value })}
              className={cn(box(), single)}
            />
            {long ? (
              <textarea
                aria-label={`${legend}, ${labels[1]} ${i + 1}`}
                placeholder={labels[1]}
                rows={1}
                value={p.text}
                onChange={(e) => set(i, { text: e.target.value })}
                className={cn(box(), "field-sizing-content min-h-11 resize-none py-2.5 leading-[1.45] md:min-h-9 md:py-1.5")}
              />
            ) : (
              <input
                aria-label={`${legend}, ${labels[1]} ${i + 1}`}
                placeholder={labels[1]}
                value={p.text}
                onChange={(e) => set(i, { text: e.target.value })}
                className={cn(box(), single)}
              />
            )}
          </div>
          <button
            type="button"
            aria-label={`Remove ${p.title || `row ${i + 1}`}`}
            onClick={() => onChange(list.filter((_, n) => n !== i))}
            className={cn(iconButton, "text-dim hover:text-fg max-md:-mr-2.5")}
          >
            <X aria-hidden />
          </button>
        </div>
      ))}
      <AddButton onClick={() => onChange([...list, { title: "", text: "" }])}>{add}</AddButton>
    </fieldset>
  )
}

/* ── Pictures ── */

const problems: Record<string, string> = {
  "signed-out": "You were signed out. Sign in again in another tab, then try again.",
  "no-store": "There is no place for pictures yet. Connect Vercel Blob first (docs/admin.md).",
  type: "Use a JPG, PNG or WebP picture.",
  size: "This picture is too large, even made smaller. Try another one.",
}

/** Made smaller in the browser first: 2560 px wide is enough for any screen of the site */
async function shrink(file: File) {
  const bitmap = await createImageBitmap(file)
  const scale = Math.min(1, 2560 / bitmap.width, 5120 / bitmap.height)
  const width = Math.round(bitmap.width * scale)
  const height = Math.round(bitmap.height * scale)
  const canvas = document.createElement("canvas")
  canvas.width = width
  canvas.height = height
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, width, height)
  bitmap.close()
  const to = (type: string) => new Promise<Blob | null>((done) => canvas.toBlob(done, type, 0.88))
  let blob = await to("image/webp")
  // Safari can't write WebP and answers with a PNG
  if (blob?.type !== "image/webp") blob = await to("image/jpeg")
  if (!blob) throw new Error("type")
  return { blob, width, height }
}

function send(blob: Blob, onProgress: (n: number) => void) {
  return new Promise<string>((done, fail) => {
    const r = new XMLHttpRequest()
    r.open("POST", "/admin/upload")
    r.setRequestHeader("Content-Type", blob.type)
    r.timeout = 120_000
    r.upload.onprogress = (e) => onProgress(Math.round((e.loaded / e.total) * 100))
    r.onload = () => {
      try {
        const a = JSON.parse(r.responseText) as { url?: string; problem?: string }
        if (a.url) done(a.url)
        else fail(new Error(a.problem))
      } catch {
        fail(new Error())
      }
    }
    r.onerror = r.ontimeout = () => fail(new Error())
    r.send(blob)
  })
}

function useUpload(onDone: (p: Picture) => void) {
  const { uploading, canUpload } = use(FormContext)
  const [state, setState] = useState<{ preview: string; progress: number } | null>(null)
  const [problem, setProblem] = useState<string | null>(null)
  const start = async (file: File) => {
    setProblem(null)
    if (!canUpload) return setProblem(problems["no-store"])
    const preview = URL.createObjectURL(file)
    setState({ preview, progress: 0 })
    uploading(1)
    try {
      const { blob, width, height } = await shrink(file).catch(() => Promise.reject(new Error("type")))
      const src = await send(blob, (progress) => setState({ preview, progress }))
      onDone({ src, alt: "", width, height })
    } catch (e) {
      setProblem(problems[(e as Error).message] ?? "The picture didn’t upload. Try again.")
    } finally {
      uploading(-1)
      setState(null)
      URL.revokeObjectURL(preview)
    }
  }
  return { state, problem, start }
}

function Uploading({ preview, progress }: { preview: string; progress: number }) {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element -- a local preview of the chosen file */}
      <img src={preview} alt="" className="absolute inset-0 size-full object-cover object-top opacity-40" />
      <span role="status" className="absolute bottom-2 left-2 flex h-7 items-center gap-2 rounded-full bg-[#0a0a0a]/90 px-3 text-[13px] font-medium">
        <Squares />
        {progress < 100 ? `Uploading ${progress}%` : "Finishing"}
      </span>
    </>
  )
}

/** A hidden file input behind a real button */
function usePick(onPick: (f: File) => void) {
  const ref = useRef<HTMLInputElement>(null)
  return {
    open: () => ref.current?.click(),
    input: (
      <input
        ref={ref}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        hidden
        onChange={(e) => {
          const f = e.target.files?.[0]
          e.target.value = ""
          if (f) onPick(f)
        }}
      />
    ),
  }
}

export function Cover({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [width, setWidth] = useState<number>()
  const up = useUpload((p) => {
    setWidth(p.width)
    onChange(p.src)
  })
  const pick = usePick(up.start)
  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <span className="relative flex aspect-video w-full shrink-0 items-center justify-center overflow-hidden rounded-[14px] bg-[#242424] md:w-[280px]">
          {up.state ? (
            <Uploading {...up.state} />
          ) : value ? (
            <Image src={value} alt="" fill sizes="(min-width: 768px) 280px, 100vw" className="object-cover object-top" />
          ) : (
            <ImageIcon aria-hidden className="size-5 text-dim" />
          )}
        </span>
        <div className="flex flex-col items-start gap-2 text-[15px] leading-[1.5]">
          <p className="font-medium">Cover</p>
          <p className="text-dim">16:9, at least 1600 px wide</p>
          <div className="flex gap-2">
            <button type="button" onClick={pick.open} disabled={Boolean(up.state)} className={pillClass("ghost", "S", small)}>
              {value ? "Replace" : "Add picture"}
            </button>
            {value && !up.state ? (
              <button type="button" onClick={() => onChange("")} className={pillClass("ghost", "S", small)}>
                Remove
              </button>
            ) : null}
          </div>
          {width && width < 1600 && value ? (
            <p className="text-dim">This one is {width} px wide, so it may look soft on large screens.</p>
          ) : null}
        </div>
      </div>
      {pick.input}
      {up.problem ? <Problem>{up.problem}</Problem> : null}
    </div>
  )
}

export function Pictures({
  legend,
  value,
  onChange,
}: {
  legend: string
  value: Picture[]
  onChange: (v: Picture[]) => void
}) {
  const [open, setOpen] = useState<string | null>(null)
  const latest = useRef(value)
  useEffect(() => {
    latest.current = value
  }, [value])
  const up = useUpload((p) => {
    onChange([...latest.current, p])
    setOpen(p.src)
  })
  const pick = usePick(up.start)
  const at = value.findIndex((p) => p.src === open)
  const move = (by: number) => {
    const l = [...value]
    const [p] = l.splice(at, 1)
    l.splice(at + by, 0, p)
    onChange(l)
  }
  const tile = "relative aspect-video overflow-hidden rounded-[12px] outline-none focus-visible:ring-2 focus-visible:ring-fg"
  return (
    <fieldset className="flex min-w-0 flex-col gap-3">
      <legend className="mb-2 text-[15px] leading-[22px] font-medium">{legend}</legend>
      <ul className="grid grid-cols-2 gap-2 md:grid-cols-4">
        {value.map((p, i) => (
          <li key={p.src}>
            <button
              type="button"
              aria-pressed={open === p.src}
              aria-label={`Picture ${i + 1}${p.alt ? `: ${p.alt}` : ""}`}
              onClick={() => setOpen(open === p.src ? null : p.src)}
              className={cn(tile, "block w-full cursor-pointer border-2", open === p.src ? "border-fg" : "border-transparent hover:border-white/40")}
            >
              <Image src={p.src} alt="" fill sizes="240px" className="object-cover object-top" />
            </button>
          </li>
        ))}
        <li>
          {up.state ? (
            <span className={cn(tile, "block")}>
              <Uploading {...up.state} />
            </span>
          ) : (
            <button
              type="button"
              onClick={pick.open}
              aria-label={`Add a picture to ${legend}`}
              className={cn(tile, "flex w-full cursor-pointer items-center justify-center border border-dashed border-[#8a8a8a] bg-[#0c0c0c] transition-colors hover:border-fg hover:bg-[#1c1c1c]")}
            >
              <Plus aria-hidden className="size-5" />
            </button>
          )}
        </li>
      </ul>
      {pick.input}
      {up.problem ? <Problem>{up.problem}</Problem> : null}
      {at >= 0 ? (
        <div className="flex flex-col gap-3 rounded-[14px] bg-white/5 p-3.5">
          <Text
            label="What the picture shows"
            hint="Read aloud to people who can’t see it."
            value={value[at].alt}
            onChange={(alt) => onChange(value.map((p, n) => (n === at ? { ...p, alt } : p)))}
          />
          <div className="flex flex-wrap gap-2">
            <button type="button" disabled={at === 0} onClick={() => move(-1)} className={pillClass("ghost", "S", cn(small, "disabled:pointer-events-none disabled:opacity-40"))}>
              Move earlier
            </button>
            <button type="button" disabled={at === value.length - 1} onClick={() => move(1)} className={pillClass("ghost", "S", cn(small, "disabled:pointer-events-none disabled:opacity-40"))}>
              Move later
            </button>
            <button
              type="button"
              onClick={() => {
                onChange(value.filter((_, n) => n !== at))
                setOpen(null)
              }}
              className={pillClass("ghost", "S", small)}
            >
              Remove
            </button>
          </div>
        </div>
      ) : null}
    </fieldset>
  )
}

/* ── Pictogram ── */

const after: Record<string, string> = { ".": "#", "#": "+", "+": "." }
const said: Record<string, string> = { ".": "empty", "#": "white", "+": "grey" }

/**
 * A click turns a square white, then grey, then empty; dragging paints the
 * neighbours the same. Arrow keys and Space do it from the keyboard.
 */
export function GlyphEditor({ rows, onChange }: { rows: string[]; onChange: (r: string[]) => void }) {
  const grid = useRef<HTMLDivElement>(null)
  const paint = useRef<string | null>(null)
  const latest = useRef(rows)
  useEffect(() => {
    latest.current = rows
  }, [rows])
  const [at, setAt] = useState({ x: 0, y: 0 })
  const put = (x: number, y: number, c: string) => {
    const now = latest.current
    if (now[y]?.[x] === undefined || now[y][x] === c) return
    const next = now.map((r, n) => (n === y ? r.slice(0, x) + c + r.slice(x + 1) : r))
    latest.current = next
    onChange(next)
  }
  const cell = (e: { clientX: number; clientY: number }) => {
    const b = grid.current!.getBoundingClientRect()
    return {
      x: Math.floor(((e.clientX - b.left) / b.width) * GLYPH_WIDTH),
      y: Math.floor(((e.clientY - b.top) / b.height) * rows.length),
    }
  }
  const empty = rows.every((r) => !/[#+]/.test(r))
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
      <div
        ref={grid}
        role="application"
        tabIndex={0}
        aria-label={`Pictogram, ${GLYPH_WIDTH} by ${rows.length} squares. Column ${at.x + 1}, row ${at.y + 1}: ${said[rows[at.y]?.[at.x] ?? "."]}. Arrow keys move, Space changes the square.`}
        onPointerDown={(e) => {
          if (e.button) return
          e.currentTarget.setPointerCapture(e.pointerId)
          const { x, y } = cell(e)
          paint.current = after[rows[y]?.[x] ?? "."]
          setAt({ x, y })
          put(x, y, paint.current)
        }}
        onPointerMove={(e) => {
          if (!paint.current) return
          const { x, y } = cell(e)
          if (x >= 0 && x < GLYPH_WIDTH && y >= 0 && y < rows.length) put(x, y, paint.current)
        }}
        onPointerUp={() => (paint.current = null)}
        onPointerCancel={() => (paint.current = null)}
        onKeyDown={(e) => {
          const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]
          if (d) {
            e.preventDefault()
            setAt({
              x: Math.min(GLYPH_WIDTH - 1, Math.max(0, at.x + d[0])),
              y: Math.min(rows.length - 1, Math.max(0, at.y + d[1])),
            })
          } else if (e.key === " " || e.key === "Enter") {
            e.preventDefault()
            put(at.x, at.y, after[rows[at.y][at.x]])
          }
        }}
        className="group/grid w-full shrink-0 cursor-crosshair touch-none rounded-[14px] bg-[#0b0b0b] outline-none focus-visible:ring-2 focus-visible:ring-fg lg:w-[400px]"
      >
        <svg aria-hidden viewBox={`0 0 ${GLYPH_WIDTH} ${rows.length}`} className="block w-full">
          {rows.flatMap((r, y) =>
            [...r].map((c, x) => (
              <rect
                key={`${x}.${y}`}
                x={x + 0.06}
                y={y + 0.06}
                width={0.88}
                height={0.88}
                fill={c === "#" ? "#f5f5f5" : c === "+" ? "#646464" : "#181818"}
              />
            ))
          )}
          <rect
            x={at.x + 0.03}
            y={at.y + 0.03}
            width={0.94}
            height={0.94}
            fill="none"
            stroke="#3b82f6"
            strokeWidth={0.12}
            className="opacity-0 group-focus-visible/grid:opacity-100"
          />
        </svg>
      </div>
      <div className="flex flex-col items-start gap-2 text-[15px] leading-[1.5]">
        <p className="font-medium">Pictogram</p>
        <p className="text-dim">Click a square to change it: white, grey or empty. Drag to paint more.</p>
        <button
          type="button"
          disabled={empty}
          onClick={() => onChange(rows.map((r) => ".".repeat(r.length)))}
          className={pillClass("ghost", "S", cn(small, "disabled:pointer-events-none disabled:opacity-40"))}
        >
          Clear
        </button>
      </div>
    </div>
  )
}
