"use client"

import { Check, Eye, Trash2 } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { type ReactNode, useEffect, useMemo, useRef, useState } from "react"
import { deleteItem, saveItem, setPublished } from "@/app/admin/actions"
import { type Answer, call } from "@/components/admin/call"
import {
  DeleteDialog,
  type MenuEntry,
  MoreMenu,
  Notice,
  say,
  Squares,
  StatusChip,
  Tabs,
  Toast,
  type ToastState,
} from "@/components/admin/controls"
import { FormContext, Select } from "@/components/admin/fields"
import { EntryForm, HobbyForm, NowForm, ProjectForm, StudyForm } from "@/components/admin/forms"
import { hasDetailsPage, Preview } from "@/components/admin/preview"
import { CaretLabel, pillClass } from "@/components/site/primitives"
import { checkData, cleanData, type FieldErrors } from "@/content/clean"
import { emptyData } from "@/content/empty"
import { isEntry, isHobby, isNow, isProject, isStudy, type Item, itemHref, type ItemData, sections } from "@/content/types"
import { cn } from "@/lib/utils"

const names = { work: "Work", education: "Education", hobbies: "Hobbies" } as const
type Job = "save" | "publish" | "unpublish" | "delete"

/** Which form a section uses; moving inside the same one keeps the text */
const shape = (i: Pick<Item, "kind" | "section">) =>
  i.kind === "work" ? "project" : i.kind === "education" ? (i.section === "studies" ? "study" : "entry") : i.section

export function Editor({
  item: start,
  isNew = false,
  canUpload,
  year,
}: {
  item: Item
  isNew?: boolean
  canUpload: boolean
  /** This year, for the lists of years */
  year: number
}) {
  const router = useRouter()
  const [item, setItem] = useState(start)
  /** What the server has */
  const [saved, setSaved] = useState(start)
  const [exists, setExists] = useState(!isNew)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [busy, setBusy] = useState<Job | null>(null)
  const [justSaved, setJustSaved] = useState(false)
  const [problem, setProblem] = useState<{ job: Job; answer: Answer } | null>(null)
  const [toast, setToast] = useState<ToastState>(null)
  const [uploads, setUploads] = useState(0)
  const [leaving, setLeaving] = useState<string | null>(null)
  const [deleting, setDeleting] = useState(false)
  const [side, setSide] = useState<"edit" | "preview">("edit")
  const [view, setView] = useState<"page" | "details">("page")
  const form = useRef<HTMLDivElement>(null)
  /** The other form's text, in case the section is changed back */
  const kept = useRef<Record<string, ItemData>>({})

  const signature = (i: Item) => JSON.stringify([i.section, i.data])
  const dirty = signature(item) !== signature(saved)
  // Fresh from the server: after a save, or when you come back and the list changed it meanwhile
  const [seen, setSeen] = useState(start)
  if (seen !== start) {
    setSeen(start)
    setSaved(start)
    setItem(dirty ? { ...item, slug: start.slug, published: start.published, position: start.position } : start)
  }
  const { kind } = item
  const noun = isProject(item) ? "project" : isHobby(item) ? "hobby" : isStudy(item) ? "study" : "entry"

  /* Unsaved text survives a reload, the Back button or a session that ended */
  const memory = `admin:${start.id}`
  const restored = useRef(false)
  useEffect(() => {
    if (!restored.current) {
      restored.current = true
      try {
        const old = JSON.parse(sessionStorage.getItem(memory) ?? "null") as Pick<Item, "section" | "data"> | null
        // eslint-disable-next-line react-hooks/set-state-in-effect -- only the browser knows
        if (old) return setItem((i) => ({ ...i, ...old }))
      } catch {}
    }
    if (dirty) sessionStorage.setItem(memory, JSON.stringify({ section: item.section, data: item.data }))
    else sessionStorage.removeItem(memory)
  }, [memory, dirty, item])

  /* Leaving with unsaved changes asks first */
  useEffect(() => {
    if (!dirty) return
    const onUnload = (e: BeforeUnloadEvent) => e.preventDefault()
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.("a[href]") as HTMLAnchorElement | null
      if (!a || a.target === "_blank" || a.closest("[data-preview]") || e.metaKey || e.ctrlKey || e.shiftKey) return
      if (a.origin !== location.origin) return
      e.preventDefault()
      e.stopPropagation()
      setLeaving(a.pathname)
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
    window.addEventListener("beforeunload", onUnload)
    document.addEventListener("click", onClick, true)
    return () => {
      window.removeEventListener("beforeunload", onUnload)
      document.removeEventListener("click", onClick, true)
    }
  }, [dirty])

  const set = (p: Partial<ItemData>) => {
    setItem((i) => ({ ...i, data: { ...i.data, ...p } as ItemData }))
    setJustSaved(false)
    // A field stops complaining as soon as you change it
    const keys = Object.keys(p)
    if (keys.some((k) => errors[k] || (k === "cs" && errors.live) || ((k === "start" || k === "end") && errors.end)))
      setErrors((e) => Object.fromEntries(Object.entries(e).filter(([k]) => !keys.includes(k) && !(k === "live" && keys.includes("cs")) && !(k === "end" && keys.includes("start")))))
  }

  const move = (section: string) =>
    setItem((i) => {
      const to = shape({ kind, section })
      if (to === shape(i)) return { ...i, section }
      kept.current[shape(i)] = i.data
      const data = { ...(kept.current[to] ?? emptyData(kind, section)), title: i.data.title } as ItemData
      return { ...i, section, data }
    })

  const showErrors = (e: FieldErrors) => {
    setErrors(e)
    setSide("edit")
    requestAnimationFrame(() => {
      const first = form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')
      // Inside a closed section: open the one that holds it
      const fold = first?.closest<HTMLElement>("[hidden]")
      if (fold?.id) document.querySelector<HTMLElement>(`[aria-controls="${fold.id}"]`)?.click()
      requestAnimationFrame(() => first?.focus())
    })
  }

  const save = async (publish: boolean): Promise<boolean> => {
    if (busy || uploads) return false
    setLeaving(null)
    const found = checkData(kind, item.section, item.data, publish)
    if (Object.keys(found).length) {
      showErrors(found)
      return false
    }
    setErrors({})
    setProblem(null)
    const job: Job = publish && !saved.published ? "publish" : "save"
    const sent = item
    setBusy(job)
    const a = await call(
      saveItem({ id: sent.id, kind, section: sent.section, published: publish, data: sent.data, isNew: !exists })
    )
    setBusy(null)
    if (a.status === "check") {
      showErrors(a.errors)
      return false
    }
    if (a.status !== "done" || !a.item) {
      setProblem({ job, answer: a })
      return false
    }
    const now = a.item
    setExists(true)
    // Keep what was typed while it was saving
    const same = { ...sent, slug: now.slug, published: now.published, position: now.position }
    setSaved(same)
    setItem((i) => ({ ...i, slug: now.slug, published: now.published, position: now.position }))
    sessionStorage.removeItem(memory)
    setJustSaved(true)
    setTimeout(() => setJustSaved(false), 2500)
    if (job === "publish")
      setToast(say(`${now.data.title} is now on the site`, () => unpublish(now.id, true)))
    return true
  }

  const unpublish = async (id = item.id, undo = false) => {
    if (busy) return
    setToast(null)
    setProblem(null)
    setBusy("unpublish")
    const a = await call(setPublished(id, false))
    setBusy(null)
    if (a.status !== "done") return setProblem({ job: "unpublish", answer: a })
    setSaved((i) => ({ ...i, published: false }))
    setItem((i) => ({ ...i, published: false }))
    setToast(say(undo ? "Undone. It is a draft again" : `${saved.data.title} is off the site`))
  }

  const remove = async () => {
    setProblem(null)
    setBusy("delete")
    const a = await call(deleteItem(item.id))
    if (a.status === "done") {
      sessionStorage.removeItem(memory)
      setSaved(item)
      router.push(`/admin/${kind}`)
      return
    }
    setBusy(null)
    setProblem({ job: "delete", answer: a })
  }

  const leave = () => {
    const to = leaving!
    sessionStorage.removeItem(memory)
    restored.current = true
    setItem(saved)
    router.push(to)
  }

  /* The preview shows what would be stored, not half-typed rows */
  const preview = useMemo(() => {
    const data = cleanData(item.kind, item.section, item.data)
    return data ? { ...item, data } : item
  }, [item])

  const section = (
    <Select
      label={kind === "work" ? "Chapter" : "Section"}
      value={item.section}
      onChange={move}
      options={sections[kind].map((s) => ({ value: s.id, label: [s.title, s.serif].filter(Boolean).join(" ").replace(/\.$/, "") }))}
    />
  )

  const published = saved.published
  const note = uploads
    ? "Uploading a picture"
    : busy
      ? ""
      : dirty
        ? "Unsaved changes"
        : exists
          ? published
            ? "Saved"
            : "Saved as draft"
          : ""

  const working = (word: string) => (
    <>
      {word}
      <Squares />
    </>
  )
  const done = (
    <>
      Saved
      <Check aria-hidden />
    </>
  )
  const waits = Boolean(busy || uploads)
  const size = "h-11 text-[16px] px-5 md:h-9 md:px-4 md:text-[14px] max-md:flex-1 aria-disabled:opacity-70"
  const actions: ReactNode = published ? (
    <>
      <button type="button" aria-disabled={waits} onClick={() => !waits && unpublish()} className={pillClass("ghost", "M", size)}>
        {busy === "unpublish" ? working("Hiding") : "Unpublish"}
      </button>
      <button type="button" aria-disabled={waits} onClick={() => save(true)} className={pillClass("primary", "M", size)}>
        {busy === "save" ? working("Saving") : justSaved ? done : <CaretLabel>Save changes</CaretLabel>}
      </button>
    </>
  ) : (
    <>
      <button type="button" aria-disabled={waits} onClick={() => save(false)} className={pillClass("ghost", "M", size)}>
        {busy === "save" ? working("Saving") : justSaved ? done : "Save draft"}
      </button>
      <button type="button" aria-disabled={waits} onClick={() => save(true)} className={pillClass("primary", "M", size)}>
        {busy === "publish" ? working("Publishing") : <CaretLabel>Publish</CaretLabel>}
      </button>
    </>
  )

  const menu: MenuEntry[] = [
    ...(published ? [{ label: "View on site", icon: <Eye aria-hidden />, href: itemHref(saved) } as MenuEntry] : []),
    { label: "Delete", icon: <Trash2 aria-hidden />, danger: true, onSelect: () => setDeleting(true) },
  ]

  const title = item.data.title || (exists ? "Untitled" : `New ${noun}`)
  const serif = kind !== "work" && (isStudy(item) || isHobby(item))
  const again = () => (problem?.job === "unpublish" ? unpublish() : save(problem?.job === "publish" || published))

  return (
    <FormContext
      value={{ errors, canUpload, uploading: (n) => setUploads((u) => u + n) }}
    >
      <div className="flex flex-col gap-x-6 gap-y-4 pt-6 pb-6 md:flex-row md:items-end md:justify-between md:pt-4 md:pb-8">
        <div className="min-w-0">
          <nav aria-label="Breadcrumb">
            <ol className="flex gap-2 text-[16px] leading-[1.5] text-dim">
              <li>
                <Link
                  href={`/admin/${kind}`}
                  className="rounded text-fg underline decoration-white/30 underline-offset-4 outline-none hover:decoration-white focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {names[kind]}
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="min-w-0 truncate">
                {title}
              </li>
            </ol>
          </nav>
          <div className="mt-1 flex flex-wrap items-center gap-x-5 gap-y-3">
            <h1
              className={cn(
                "glow-lg min-w-0 text-[clamp(40px,5.4vw,76px)] leading-[1.06] text-balance break-words",
                serif ? "font-display-serif tracking-[-0.02em]" : "font-medium tracking-[-0.045em]"
              )}
            >
              {title}
            </h1>
            <div className="flex items-center gap-1 max-md:w-full max-md:justify-between md:mt-2">
              <StatusChip published={published} />
              {exists ? <MoreMenu label={`More for ${title}`} items={menu} /> : null}
            </div>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2 max-md:contents md:pb-3">
          <p aria-live="polite" className="text-[15px] text-dim md:mr-3">
            {note}
          </p>
          <div className="flex gap-2 max-md:hidden">{actions}</div>
        </div>
      </div>

      <div className="flex flex-col gap-3 not-empty:pb-5">
        {problem && problem.job !== "delete" ? (
          <ProblemNotice answer={problem.answer} onRetry={again} busy={waits} />
        ) : null}
        {leaving && dirty ? (
          <Notice title={`${title} has unsaved changes.`} text="Save them before you go, or leave without them.">
            <button type="button" onClick={leave} className={pillClass("ghost", "M")}>
              Leave
            </button>
            <button
              type="button"
              onClick={async () => {
                const to = leaving
                if (await save(published)) router.push(to)
              }}
              className={pillClass("primary", "M")}
            >
              Save
            </button>
          </Notice>
        ) : null}
      </div>

      <Tabs
        label="Edit or preview"
        value={side}
        onChange={setSide}
        className="mb-3 lg:hidden"
        options={[
          { value: "edit", label: "Edit" },
          { value: "preview", label: "Preview" },
        ]}
      />

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,38%)] lg:gap-8 xl:gap-10">
        <div ref={form} className={cn("flex min-w-0 flex-col gap-4", side !== "edit" && "max-lg:hidden")}>
          {isProject(item) ? (
            <ProjectForm data={item.data} set={set} section={section} />
          ) : isStudy(item) ? (
            <StudyForm data={item.data} set={set} section={section} year={year} />
          ) : isEntry(item) ? (
            <EntryForm data={item.data} set={set} section={section} />
          ) : isHobby(item) ? (
            <HobbyForm data={item.data} set={set} section={section} />
          ) : isNow(item) ? (
            <NowForm data={item.data} set={set} section={section} />
          ) : null}
        </div>
        <aside
          aria-label="Preview"
          className={cn("flex min-w-0 flex-col gap-3 lg:sticky lg:top-6", side !== "preview" && "max-lg:hidden")}
        >
          {hasDetailsPage(item) ? (
            <Tabs
              label="Preview"
              value={view}
              onChange={setView}
              options={[
                { value: "page", label: "On the page" },
                { value: "details", label: "Details page" },
              ]}
            />
          ) : null}
          <Preview item={preview} view={hasDetailsPage(item) ? view : "page"} />
        </aside>
      </div>

      {/* Phones: the two actions stay under the thumb */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-white/14 bg-ink px-5 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] md:hidden">
        {actions}
      </div>

      <DeleteDialog
        open={deleting}
        title={saved.data.title}
        noun={noun}
        busy={busy === "delete"}
        problem={problem?.job === "delete" ? explain(problem.answer).title : undefined}
        onClose={() => {
          setDeleting(false)
          setProblem(null)
        }}
        onDelete={remove}
      />
      <Toast toast={toast} onDone={() => setToast(null)} />
    </FormContext>
  )
}

function explain(a: Answer) {
  switch (a.status) {
    case "unknown":
      return {
        title: "I can’t tell if this saved.",
        text: "The connection dropped. Your text is still here, and saving twice changes nothing.",
      }
    case "signed-out":
      return {
        title: "You were signed out, so this didn’t save.",
        text: "Your text is still here. Sign in in a new tab, come back and try again.",
      }
    case "gone":
      return { title: "This was deleted in another tab.", text: "Your text is still here. Copy what you need into a new one." }
    default:
      return { title: "This didn’t save.", text: "Your text is still here. Try again." }
  }
}

function ProblemNotice({ answer, onRetry, busy }: { answer: Answer; onRetry: () => void; busy: boolean }) {
  const { title, text } = explain(answer)
  return (
    <Notice title={title} text={text}>
      {answer.status === "signed-out" ? (
        <a href="/admin/sign-in" target="_blank" rel="noreferrer" className={pillClass("ghost", "M")}>
          Sign in
        </a>
      ) : null}
      {answer.status !== "gone" ? (
        <button type="button" aria-disabled={busy} onClick={onRetry} className={pillClass("primary", "M")}>
          Try again
        </button>
      ) : null}
    </Notice>
  )
}
