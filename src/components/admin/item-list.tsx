"use client"

import { ChevronDown, ChevronUp, Eye, GripVertical, ImageIcon, Trash2 } from "lucide-react"
import { Reorder, useDragControls } from "motion/react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useRef, useState } from "react"
import { deleteItem, reorder, setPublished } from "@/app/admin/actions"
import { type Answer, call } from "@/components/admin/call"
import {
  DeleteDialog,
  type MenuEntry,
  MoreMenu,
  Notice,
  say,
  Squares,
  Switch,
  Tabs,
  Toast,
  type ToastState,
} from "@/components/admin/controls"
import { MiniGlyph } from "@/components/admin/mini-glyph"
import { CaretLabel, DisplayHeading, GlassCard, pillClass, PillLink } from "@/components/site/primitives"
import {
  isEntry,
  isHobby,
  isNow,
  isProject,
  isStudy,
  type Item,
  itemHref,
  type Kind,
  period,
  sections,
  studyLine,
} from "@/content/types"
import { cn } from "@/lib/utils"

const pages = {
  work: { title: "Work", serif: "path.", noun: "project" },
  education: { title: "Always", serif: "learning.", noun: "entry" },
  hobbies: { title: "Life", serif: "off-screen.", noun: "hobby" },
} as const

type Filter = "all" | "published" | "drafts"

const describe = (i: Item) =>
  isProject(i)
    ? i.data.description
    : isStudy(i)
      ? studyLine(i.data)
      : isEntry(i)
        ? i.data.meta
        : isHobby(i)
          ? i.data.text
          : isNow(i)
            ? i.data.label
            : ""

const failed = (a: Answer) =>
  a.status === "signed-out"
    ? "You were signed out. Reload the page to sign in again."
    : a.status === "gone"
      ? "It was deleted in another tab. Reload the page."
      : a.status === "check"
        ? Object.values(a.errors)[0]
        : a.status === "unknown"
          ? "No answer. Reload the page to see if it worked."
          : null

export function ItemList({ kind, items: fromServer }: { kind: Kind; items: Item[] }) {
  const router = useRouter()
  const [items, setItems] = useState(fromServer)
  const [seen, setSeen] = useState(fromServer)
  // Fresh from the server after each change
  if (seen !== fromServer) {
    setSeen(fromServer)
    setItems(fromServer)
  }
  const [filter, setFilter] = useState<Filter>("all")
  const [busy, setBusy] = useState<Record<string, boolean>>({})
  const [problems, setProblems] = useState<Record<string, string>>({})
  const [orderProblem, setOrderProblem] = useState<{ section: string; ids: string[]; text: string } | null>(null)
  const [toast, setToast] = useState<ToastState>(null)
  const [doomed, setDoomed] = useState<Item | null>(null)
  const [deleting, setDeleting] = useState<"no" | "busy" | string>("no")
  const page = pages[kind]
  const count = items.filter((i) => i.published).length
  const noun = (i: Item) => (isProject(i) ? "project" : isHobby(i) ? "hobby" : isStudy(i) ? "study" : "entry")

  const publish = async (item: Item, published: boolean, quiet = false) => {
    if (busy[item.id]) return
    setBusy((b) => ({ ...b, [item.id]: true }))
    setProblems((p) => Object.fromEntries(Object.entries(p).filter(([id]) => id !== item.id)))
    setItems((l) => l.map((i) => (i.id === item.id ? { ...i, published } : i)))
    const a = await call(setPublished(item.id, published))
    setBusy((b) => ({ ...b, [item.id]: false }))
    if (a.status === "done") {
      setToast(
        say(
          `${item.data.title} is ${published ? "now on" : "off"} the site`,
          quiet ? undefined : () => publish(item, !published, true)
        )
      )
    } else {
      setItems((l) => l.map((i) => (i.id === item.id ? { ...i, published: !published } : i)))
      setProblems((p) => ({
        ...p,
        [item.id]: failed(a) ?? `Couldn’t ${published ? "publish" : "unpublish"}. Nothing changed, so try again.`,
      }))
    }
  }

  const saveOrder = async (section: string, ids: string[]) => {
    setOrderProblem(null)
    const a = await call(reorder(kind, section, ids))
    if (a.status !== "done") setOrderProblem({ section, ids, text: failed(a) ?? "The site still has the old order." })
  }

  const place = (section: string, ids: string[]) =>
    setItems((l) => [
      ...l.filter((i) => i.section !== section),
      ...ids.map((id) => l.find((i) => i.id === id)!).filter(Boolean),
    ])

  const step = (item: Item, by: -1 | 1) => {
    const ids = items.filter((i) => i.section === item.section).map((i) => i.id)
    const at = ids.indexOf(item.id)
    ids.splice(at, 1)
    ids.splice(at + by, 0, item.id)
    place(item.section, ids)
    saveOrder(item.section, ids)
  }

  const remove = async () => {
    if (!doomed) return
    setDeleting("busy")
    const a = await call(deleteItem(doomed.id))
    if (a.status === "done") {
      setItems((l) => l.filter((i) => i.id !== doomed.id))
      setToast(say(`${doomed.data.title || "The draft"} is deleted`))
      setDoomed(null)
      setDeleting("no")
    } else setDeleting(failed(a) ?? "It wasn’t deleted. Try again.")
  }

  const shown = items.filter((i) => filter === "all" || i.published === (filter === "published"))

  return (
    <>
      <div className="flex flex-col gap-5 pt-8 pb-10 md:pt-6 lg:flex-row lg:items-end lg:justify-between">
        <DisplayHeading as="h1" size="lg" serif={page.serif} className="glow-lg">
          {page.title}
        </DisplayHeading>
        <div className="flex flex-col-reverse gap-2 md:flex-row md:items-center md:self-start lg:self-auto lg:pb-3">
          <Tabs
            label="Show"
            value={filter}
            onChange={setFilter}
            options={[
              { value: "all", label: `All ${items.length}` },
              { value: "published", label: `Published ${count}` },
              { value: "drafts", label: `Drafts ${items.length - count}` },
            ]}
          />
          <PillLink
            href={`/admin/${kind}/new`}
            prefetch={false}
            onClick={(e) => {
              // The browser remembers where /new led, so each new item gets its own address here
              if (e.metaKey || e.ctrlKey || e.shiftKey) return
              e.preventDefault()
              router.push(`/admin/${kind}/${crypto.randomUUID()}?new=1`)
            }}
            size="L"
            className="md:h-9 md:px-4 md:text-[14px]"
          >
            <CaretLabel>New {page.noun}</CaretLabel>
          </PillLink>
        </div>
      </div>

      {shown.length ? (
        <div className="flex flex-col gap-14 md:gap-18">
          {sections[kind].map((s) => {
            const rows = shown.filter((i) => i.section === s.id)
            if (!rows.length) return null
            const ids = rows.map((i) => i.id)
            return (
              <section key={s.id} aria-labelledby={`s-${s.id}`} className="flex flex-col gap-4 lg:flex-row lg:gap-10">
                <div className="lg:w-[360px] lg:shrink-0 lg:pt-4">
                  <DisplayHeading size="sm" serif={s.serif} className="text-[30px] md:text-[32px]">
                    <span id={`s-${s.id}`}>{s.title}</span>
                  </DisplayHeading>
                  {s.lead ? <p className="mt-2 max-w-[280px] text-[16px] leading-[1.5] text-dim max-md:hidden">{s.lead}</p> : null}
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-3">
                  {orderProblem?.section === s.id ? (
                    <Notice title="The new order wasn’t saved." text={orderProblem.text}>
                      <button type="button" className={pillClass("primary", "M")} onClick={() => saveOrder(s.id, orderProblem.ids)}>
                        Try again
                      </button>
                    </Notice>
                  ) : null}
                  <Reorder.Group axis="y" values={ids} onReorder={(v) => place(s.id, v)} className="flex flex-col gap-2 md:gap-3">
                    {rows.map((i, n) => (
                      <Row
                        key={i.id}
                        item={i}
                        busy={Boolean(busy[i.id])}
                        problem={problems[i.id]}
                        movable={filter === "all" && rows.length > 1}
                        onPublish={(v) => publish(i, v)}
                        onDropped={(order) => saveOrder(s.id, order)}
                        order={ids}
                        menu={[
                          ...(i.published
                            ? [{ label: "View on site", icon: <Eye aria-hidden />, href: itemHref(i) } as MenuEntry]
                            : []),
                          ...(filter === "all" && rows.length > 1
                            ? ([
                                { label: "Move up", icon: <ChevronUp aria-hidden />, disabled: n === 0, onSelect: () => step(i, -1) },
                                {
                                  label: "Move down",
                                  icon: <ChevronDown aria-hidden />,
                                  disabled: n === rows.length - 1,
                                  onSelect: () => step(i, 1),
                                },
                              ] as MenuEntry[])
                            : []),
                          { label: "Delete", icon: <Trash2 aria-hidden />, danger: true, onSelect: () => setDoomed(i) },
                        ]}
                      />
                    ))}
                  </Reorder.Group>
                </div>
              </section>
            )
          })}
        </div>
      ) : (
        <GlassCard tilt={false} className="flex flex-col items-center gap-2 rounded-[24px] px-5 py-16 text-center">
          <DisplayHeading size="sm" serif={filter === "drafts" ? "drafts." : filter === "published" ? "published." : "here yet."}>
            {filter === "drafts" ? "No" : "Nothing"}
          </DisplayHeading>
          <p className="text-[16px] leading-[1.5] text-dim">
            {filter === "drafts" && items.length ? "Everything you added is on the site." : `Add the first ${page.noun}.`}
          </p>
        </GlassCard>
      )}

      <DeleteDialog
        open={Boolean(doomed)}
        title={doomed?.data.title ?? ""}
        noun={doomed ? noun(doomed) : page.noun}
        busy={deleting === "busy"}
        problem={deleting !== "no" && deleting !== "busy" ? deleting : undefined}
        onClose={() => {
          setDoomed(null)
          setDeleting("no")
        }}
        onDelete={remove}
      />
      <Toast toast={toast} onDone={() => setToast(null)} />
    </>
  )
}

function Row({
  item: i,
  busy,
  problem,
  movable,
  order,
  menu,
  onPublish,
  onDropped,
}: {
  item: Item
  busy: boolean
  problem?: string
  movable: boolean
  /** Ids of the section as they are now */
  order: string[]
  menu: MenuEntry[]
  onPublish: (v: boolean) => void
  onDropped: (order: string[]) => void
}) {
  const drag = useDragControls()
  const before = useRef<string[]>([])
  const title = i.data.title || "Untitled"
  const word = busy ? (i.published ? "Publishing" : "Hiding") : i.published ? "Published" : "Draft"
  const text = describe(i)
  return (
    <Reorder.Item
      value={i.id}
      dragListener={false}
      dragControls={drag}
      onDragStart={() => {
        before.current = order
      }}
      onDragEnd={() => {
        if (before.current.join() !== order.join()) onDropped(order)
      }}
      whileDrag={{ scale: 1.01, zIndex: 20 }}
      className="relative"
    >
      <GlassCard
        tilt={false}
        className="flex min-h-[72px] items-center gap-3 rounded-[16px] py-2.5 pr-3 pl-2.5 transition-colors hover:border-white/45 md:gap-4 md:rounded-[20px] md:py-3 md:pr-4"
      >
        {movable ? (
          // Mouse and touch; the menu does the same from the keyboard
          <span
            aria-hidden
            onPointerDown={(e) => drag.start(e)}
            className="relative z-10 -mr-2 flex h-11 w-7 shrink-0 cursor-grab touch-none items-center justify-center text-dim hover:text-fg active:cursor-grabbing max-md:hidden"
          >
            <GripVertical className="size-[18px]" />
          </span>
        ) : null}
        {isProject(i) || isHobby(i) ? (
          <span className="relative flex aspect-video w-[96px] shrink-0 items-center justify-center overflow-hidden rounded-[10px] bg-[#0b0b0b] md:w-[128px]">
            {isHobby(i) ? (
              <MiniGlyph rows={i.data.glyph} className="h-[82%]" />
            ) : isProject(i) && i.data.image ? (
              <Image src={i.data.image} alt="" fill sizes="128px" draggable={false} className="object-cover object-top" />
            ) : (
              <span className="absolute inset-0 flex items-center justify-center bg-[#242424]">
                <ImageIcon aria-hidden className="size-4 text-dim" />
              </span>
            )}
          </span>
        ) : (
          <span className="w-0.5 md:w-1" />
        )}
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-[16px] leading-[1.4] font-medium md:text-[18px]">
            {/* The whole row opens the item */}
            <Link
              href={`/admin/${i.kind}/${i.id}`}
              className="underline-offset-4 outline-none after:absolute after:inset-0 after:rounded-[20px] hover:underline focus-visible:after:ring-2 focus-visible:after:ring-ring"
            >
              {title}
            </Link>
          </h3>
          {problem ? (
            <p role="alert" className="text-[15px] leading-[1.45] text-[#ff9d95]">
              {problem}
            </p>
          ) : (
            <>
              {text ? <p className="truncate text-[15px] leading-[1.45] text-dim max-md:hidden">{text}</p> : null}
              <p aria-hidden className="text-[14px] leading-[1.45] text-dim md:hidden">
                {word}
              </p>
            </>
          )}
        </div>
        {isStudy(i) ? <span className="shrink-0 text-[15px] text-dim max-lg:hidden">{period(i.data)}</span> : null}
        <Switch checked={i.published} disabled={busy} onChange={onPublish} label={`${title} on the site`} />
        <span
          aria-hidden
          className={cn("flex w-[92px] shrink-0 items-center gap-2 text-[15px] max-md:hidden", !i.published && !busy && "text-dim")}
        >
          {word}
          {busy ? <Squares /> : null}
        </span>
        <MoreMenu label={`More for ${title}`} items={menu} />
      </GlassCard>
    </Reorder.Item>
  )
}
