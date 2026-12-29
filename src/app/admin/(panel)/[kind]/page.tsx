import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ItemList } from "@/components/admin/item-list"
import { NoDatabase } from "@/components/admin/setup"
import { isKind } from "@/content/types"
import { listItems } from "@/lib/admin-content"
import { requireOwner } from "@/lib/auth"
import { hasDatabase } from "@/lib/db"

type Props = PageProps<"/admin/[kind]">

export const instant = false

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { kind } = await params
  return { title: kind[0].toUpperCase() + kind.slice(1) }
}

export default async function Page({ params }: Props) {
  await requireOwner()
  const { kind } = await params
  if (!isKind(kind)) notFound()
  if (!hasDatabase) return <NoDatabase />
  return <ItemList key={kind} kind={kind} items={await listItems(kind)} />
}
