"use client"

import { ArrowUpRight } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "motion/react"
import { useState } from "react"
import { Logo } from "@/components/site/logo"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { navItems, profile } from "@/content/profile"
import { cn } from "@/lib/utils"

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href)
}

export const externalLinks = [
  { label: "LinkedIn", href: profile.links.linkedin },
  { label: "GitHub", href: profile.links.github },
  { label: "Résumé", href: profile.links.resume },
]

export function SiteNav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <header className="relative z-40 flex items-center justify-between px-5 py-4 md:px-10 md:py-4 lg:py-5">
      <span className="lg:hidden">
        <span className="hidden md:block">
          <Logo height={60} />
        </span>
        <span className="md:hidden">
          <Logo height={52} />
        </span>
      </span>
      <span className="hidden lg:block">
        <Logo height={72} />
      </span>

      {/* Glass nav pill */}
      <nav
        aria-label="Main"
        className="hidden items-start gap-1 rounded-full border border-white/10 bg-white/6 p-1.5 backdrop-blur-[10px] md:flex lg:absolute lg:left-1/2 lg:-translate-x-1/2"
      >
        {navItems.map((item) => {
          const active = isActive(pathname, item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "relative rounded-full px-4 py-[9px] text-[13px] font-medium leading-4 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring lg:px-[22px] lg:py-[10px] lg:text-[14px]",
                active ? "text-fg" : "text-dim hover:text-fg"
              )}
            >
              {active ? (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-0 -z-10 rounded-full bg-white/12"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              ) : null}
              {item.label}
            </Link>
          )
        })}
      </nav>

      {/* External links (desktop) */}
      <div className="hidden gap-7 lg:flex">
        {externalLinks.map((l) => (
          <a
            key={l.label}
            href={l.href}
            target="_blank"
            rel="noreferrer"
            className="text-[14px] font-medium text-fg transition-opacity hover:opacity-70"
          >
            {l.label} <ArrowUpRight aria-hidden className="inline-block size-[1em] shrink-0 align-[-0.125em]" />
          </a>
        ))}
      </div>

      {/* Mobile menu */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger
          className="flex items-center gap-2.5 rounded-full border border-white/10 bg-white/6 py-3 pr-[19px] pl-[19px] text-[14px] font-medium text-fg backdrop-blur-[10px] md:hidden"
        >
          Menu
          <span aria-hidden className="flex w-[18px] flex-col gap-[6px]">
            <span className="h-px w-full bg-fg" />
            <span className="h-px w-full bg-fg" />
          </span>
        </SheetTrigger>
        <SheetContent
          side="top"
          className="border-white/10 bg-[#0b0b0b]/95 px-5 pt-6 pb-10 backdrop-blur-xl"
        >
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <Logo height={52} href={null} />
          <nav aria-label="Mobile" className="mt-6 flex flex-col">
            {navItems.map((item) => {
              const active = isActive(pathname, item.href)
              return (
                <SheetClose
                  key={item.href}
                  render={<Link href={item.href} />}
                  nativeButton={false}
                  className={cn(
                    "border-b border-white/8 py-4 text-[32px] font-medium tracking-[-0.03em]",
                    active ? "text-fg" : "text-dim"
                  )}
                >
                  {active ? (
                    <span className="font-display-serif text-[36px]">{item.label}</span>
                  ) : (
                    item.label
                  )}
                </SheetClose>
              )
            })}
          </nav>
          <div className="mt-6 flex gap-6">
            {externalLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="text-[14px] font-medium text-fg"
              >
                {l.label} <ArrowUpRight aria-hidden className="inline-block size-[1em] shrink-0 align-[-0.125em]" />
              </a>
            ))}
          </div>
        </SheetContent>
      </Sheet>
    </header>
  )
}
