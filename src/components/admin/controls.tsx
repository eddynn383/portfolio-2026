"use client"

import { Menu } from "@base-ui/react/menu"
import { Switch as BaseSwitch } from "@base-ui/react/switch"
import { AlertDialog } from "@base-ui/react/alert-dialog"
import { Check, CircleAlert, Ellipsis } from "lucide-react"
import { motion } from "motion/react"
import { type ReactNode, useEffect, useId } from "react"
import { DisplayHeading, pillClass } from "@/components/site/primitives"
import { cn } from "@/lib/utils"

/** Round, quiet, 44 on touch and 36 with a mouse */
export const iconButton =
  "relative z-10 flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-fg transition-[background-color,scale] outline-none hover:bg-white/10 active:scale-90 focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40 md:size-9 [&_svg]:size-[18px]"

/** Three squares, one after the other: something is on its way */
export function Squares() {
  return (
    <span aria-hidden className="flex gap-1">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="size-1.5 animate-[caret-blink_0.9s_steps(1)_infinite] bg-current"
          style={{ animationDelay: `${i * 0.15}s` }}
        />
      ))}
    </span>
  )
}

export function Switch({
  checked,
  onChange,
  label,
  disabled,
}: {
  checked: boolean
  onChange: (v: boolean) => void
  label: string
  disabled?: boolean
}) {
  return (
    <BaseSwitch.Root
      checked={checked}
      onCheckedChange={onChange}
      readOnly={disabled}
      aria-label={label}
      className={cn(
        // The visible switch is 40 × 24; the area that answers is 44 tall
        "relative z-10 h-6 w-10 shrink-0 cursor-pointer rounded-full border p-[3px] transition-colors duration-200 outline-none after:absolute after:-inset-x-1 after:-inset-y-2.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ink",
        checked ? "border-fg bg-fg" : "border-[#8a8a8a] bg-transparent"
      )}
    >
      <BaseSwitch.Thumb
        className={cn(
          "block size-4 rounded-full transition-[translate,background-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
          checked ? "translate-x-4 bg-[#0a0a0a]" : "bg-[#9a9a9a]"
        )}
      />
    </BaseSwitch.Root>
  )
}

/** Two or three choices in a pill. `light` is the white one of the case study pages. */
export function Tabs<T extends string>({
  value,
  onChange,
  options,
  label,
  light,
  className,
}: {
  value: T
  onChange: (v: T) => void
  options: { value: T; label: ReactNode }[]
  label: string
  light?: boolean
  className?: string
}) {
  const id = useId()
  return (
    <div
      role="group"
      aria-label={label}
      className={cn("flex rounded-full border border-white/14 bg-[#141414] p-[3px]", className)}
    >
      {options.map((o) => {
        const on = o.value === value
        return (
          <button
            key={o.value}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(o.value)}
            className={cn(
              "relative isolate h-9 flex-1 cursor-pointer rounded-full px-4 text-[14px] font-medium whitespace-nowrap transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring md:h-7 md:px-3 md:text-[13px]",
              on ? (light ? "text-[#0a0a0a]" : "text-fg") : "text-dim hover:text-fg"
            )}
          >
            {on ? (
              <motion.span
                layoutId={id}
                className={cn("absolute inset-0 -z-10 rounded-full", light ? "bg-fg" : "bg-[#343434]")}
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            ) : null}
            {o.label}
          </button>
        )
      })}
    </div>
  )
}

export function StatusChip({ published }: { published: boolean }) {
  return (
    <span className="inline-flex h-7 shrink-0 items-center gap-2 rounded-full border border-white/14 bg-[#141414] px-3 text-[13px] font-medium">
      <span
        aria-hidden
        className={cn("size-[7px] rounded-full", published ? "bg-fg shadow-[0_0_8px_rgba(255,255,255,0.8)]" : "border border-dim")}
      />
      {published ? "Published" : "Draft"}
    </span>
  )
}

export type MenuEntry = { label: string; icon: ReactNode; danger?: boolean; disabled?: boolean } & (
  | { href: string; onSelect?: never }
  | { onSelect: () => void; href?: never }
)

export function MoreMenu({ label, items }: { label: string; items: MenuEntry[] }) {
  const row =
    "flex h-11 cursor-pointer items-center gap-3 rounded-[10px] px-3 text-[15px] outline-none select-none data-highlighted:bg-white/12 data-disabled:pointer-events-none data-disabled:opacity-40 md:h-9 md:text-[14px] [&_svg]:size-4"
  return (
    <Menu.Root modal={false}>
      <Menu.Trigger aria-label={label} className={iconButton}>
        <Ellipsis aria-hidden />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner align="end" sideOffset={6} className="z-50 outline-none">
          <Menu.Popup className="min-w-[200px] origin-(--transform-origin) rounded-[14px] border border-white/20 bg-[#141414] p-1.5 text-fg shadow-[0_24px_60px_rgba(0,0,0,0.6)] transition-[opacity,scale] duration-150 outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0">
            {items.map((i) =>
              i.href ? (
                <Menu.Item
                  key={i.label}
                  className={row}
                  nativeButton={false}
                  render={<a href={i.href} target="_blank" rel="noreferrer" />}
                >
                  {i.icon}
                  {i.label}
                </Menu.Item>
              ) : (
                <Menu.Item
                  key={i.label}
                  disabled={i.disabled}
                  onClick={i.onSelect}
                  className={cn(row, i.danger && "text-[#ff9d95]")}
                >
                  {i.icon}
                  {i.label}
                </Menu.Item>
              )
            )}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}

export function DeleteDialog({
  title,
  noun,
  open,
  busy,
  problem,
  onClose,
  onDelete,
}: {
  title: string
  noun: string
  open: boolean
  busy: boolean
  problem?: string
  onClose: () => void
  onDelete: () => void
}) {
  return (
    <AlertDialog.Root open={open} onOpenChange={(o) => (!o && !busy ? onClose() : undefined)}>
      <AlertDialog.Portal>
        <AlertDialog.Backdrop className="fixed inset-0 z-50 bg-black/70 transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <AlertDialog.Popup className="glass fixed! top-1/2 left-1/2 z-50 w-[min(560px,calc(100vw-40px))] -translate-1/2 rounded-[24px] p-5 text-fg transition-[opacity,scale] duration-200 outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 md:p-8">
          <AlertDialog.Title render={<div />}>
            <DisplayHeading size="sm" serif={`${title || `this ${noun}`}?`} className="break-words">
              Delete
            </DisplayHeading>
          </AlertDialog.Title>
          <AlertDialog.Description className="mt-3 text-[16px] leading-[1.5] text-dim">
            The {noun} and its uploaded images are removed for good. To only hide it from the site, unpublish it.
          </AlertDialog.Description>
          {problem ? (
            <p role="alert" className="mt-3 text-[16px] leading-[1.5] text-[#ff9d95]">
              {problem}
            </p>
          ) : null}
          <div className="mt-6 flex flex-col gap-2 sm:flex-row">
            <AlertDialog.Close className={pillClass("ghost", "L")}>Keep {noun}</AlertDialog.Close>
            <button
              type="button"
              aria-disabled={busy}
              onClick={() => (busy ? undefined : onDelete())}
              className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-[#ff8a80] px-5 text-[16px] font-medium text-[#ff9d95] transition-[color,background-color,scale] outline-none hover:bg-[#ff8a80] hover:text-[#0a0a0a] active:scale-[0.96] focus-visible:ring-2 focus-visible:ring-ring"
            >
              {busy ? (
                <>
                  Deleting
                  <Squares />
                </>
              ) : (
                "Delete for good"
              )}
            </button>
          </div>
        </AlertDialog.Popup>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  )
}

export type ToastState = { key: number; text: string; undo?: () => void } | null

export const say = (text: string, undo?: () => void): ToastState => ({ key: Date.now(), text, undo })

/** Good news passes by itself; it waits while you are on it */
export function Toast({ toast, onDone }: { toast: ToastState; onDone: () => void }) {
  const key = toast?.key
  useEffect(() => {
    if (!key) return
    let t: ReturnType<typeof setTimeout>
    const start = () => {
      t = setTimeout(() => {
        if (document.querySelector("[data-toast]:hover, [data-toast]:focus-within")) start()
        else onDone()
      }, 6000)
    }
    start()
    return () => clearTimeout(t)
    // Only a new message restarts the clock
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])
  return (
    <div role="status" className="pointer-events-none fixed inset-x-5 bottom-24 z-40 flex justify-center md:bottom-8">
      {toast ? (
        <div
          key={toast.key}
          data-toast
          className="pointer-events-auto flex min-h-11 max-w-full animate-in items-center gap-3 rounded-full border border-white/24 bg-[#1c1c1c] py-1 pr-1.5 pl-4 text-[15px] shadow-[0_16px_40px_rgba(0,0,0,0.6)] duration-300 fade-in slide-in-from-bottom-3"
        >
          <Check aria-hidden className="size-4 shrink-0" />
          <span className="min-w-0 truncate py-1">{toast.text}</span>
          {toast.undo ? (
            <button type="button" onClick={toast.undo} className={pillClass("ghost", "M")}>
              Undo
            </button>
          ) : (
            <span className="w-2" />
          )}
        </div>
      ) : null}
    </div>
  )
}

/** A problem stays until it is solved */
export function Notice({ title, text, children }: { title: string; text: ReactNode; children?: ReactNode }) {
  return (
    <div
      role="alert"
      className="flex animate-in flex-col gap-3 rounded-[16px] border border-white/40 bg-[#141414] p-4 duration-200 fade-in slide-in-from-top-1 md:flex-row md:items-center md:px-5"
    >
      <CircleAlert aria-hidden className="size-5 shrink-0 max-md:hidden" />
      <div className="min-w-0 flex-1 text-[15px] leading-[1.5]">
        <p className="font-medium">{title}</p>
        <p className="text-dim">{text}</p>
      </div>
      <div className="flex shrink-0 gap-2 empty:hidden">{children}</div>
    </div>
  )
}
