"use client"

import { ArrowUpRight, LogOut } from "lucide-react"
import { motion } from "motion/react"
import Link from "next/link"
import { useSelectedLayoutSegments } from "next/navigation"
import { signOut } from "@/app/admin/actions"
import { iconButton } from "@/components/admin/controls"
import { Logo } from "@/components/site/logo"
import { pillClass } from "@/components/site/primitives"
import { kinds } from "@/content/types"
import { cn } from "@/lib/utils"

export function AdminNav() {
  const [kind = "work"] = useSelectedLayoutSegments()
  return (
    <header className="relative px-5 md:px-10">
      <div className="flex h-(--nav-h) items-center justify-between">
        <div className="md:hidden">
          <Logo height={50} href="/admin/work" label="Admin, all projects" />
        </div>
        <div className="max-md:hidden">
          <Logo height={60} href="/admin/work" label="Admin, all projects" />
        </div>
        <div className="flex items-center gap-1.5">
          <a href={`/${kind}`} target="_blank" rel="noreferrer" className={pillClass("ghost", "M")}>
            View site
            <ArrowUpRight aria-hidden />
          </a>
          <form action={signOut}>
            <button type="submit" aria-label="Sign out" title="Sign out" className={iconButton}>
              <LogOut aria-hidden />
            </button>
          </form>
        </div>
      </div>
      <nav
        aria-label="Admin"
        className="flex gap-1 rounded-full border border-white/14 bg-[#141414] p-[5px] md:absolute md:top-[calc(var(--nav-h)/2)] md:left-1/2 md:-translate-1/2"
      >
        {kinds.map((k) => (
          <Link
            key={k}
            href={`/admin/${k}`}
            aria-current={k === kind ? "page" : undefined}
            className={cn(
              "relative isolate flex h-9 items-center justify-center rounded-full px-4 text-[15px] font-medium capitalize transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring max-md:flex-1 md:text-[14px] lg:px-5",
              k === kind ? "text-fg" : "text-dim hover:text-fg"
            )}
          >
            {k === kind ? (
              <motion.span
                layoutId="admin-active"
                className="absolute inset-0 -z-10 rounded-full bg-[#343434]"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            ) : null}
            {k}
          </Link>
        ))}
      </nav>
    </header>
  )
}
