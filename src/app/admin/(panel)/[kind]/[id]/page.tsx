import type { Metadata } from "next"
import { io } from "next/cache"
import { notFound, redirect } from "next/navigation"
import { Editor } from "@/components/admin/editor"
import { NoDatabase } from "@/components/admin/setup"
import { emptyData } from "@/content/empty"
import { isKind, sections } from "@/content/types"
import { findItem } from "@/lib/admin-content"
import { requireOwner } from "@/lib/auth"
import { hasDatabase } from "@/lib/db"
import { hasImageStore } from "@/lib/images"

type Props = PageProps<"/admin/[kind]/[id]">

export const instant = false
export const metadata: Metadata = { title: "Edit" }

const isId = (s: string) => /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(s)

export default async function Page({ params, searchParams }: Props) {
  await requireOwner()
  const { kind, id } = await params
  if (!isKind(kind)) notFound()
  if (!hasDatabase) return <NoDatabase />
  await io()
  // A new item gets its id, and with it its address, before the first save
  if (id === "new") redirect(`/admin/${kind}/${crypto.randomUUID()}?new=1`)

  const found = await findItem(kind, id)
  if (!found && !((await searchParams).new && isId(id))) notFound()
  const section = sections[kind][0].id
  const item = found ?? { id, kind, section, slug: "", position: 0, published: false, data: emptyData(kind, section) }
  return (
    <Editor key={id} item={item} isNew={!found} canUpload={hasImageStore} year={new Date().getFullYear()} />
  )
}
