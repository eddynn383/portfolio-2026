"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "motion/react"
import { useState } from "react"
import { Logo } from "@/components/site/logo"
import { CaretLabel, PillLink, pillClass } from "@/components/site/primitives"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { externalLinks, navItems } from "@/content/profile"
import { cn } from "@/lib/utils"

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href)
}

export function SiteNav() {
  const pathname = usePathname()

  return (
    <header className="relative z-[60] flex h-[var(--nav-h)] items-center justify-between px-5 md:px-10">
      <span className="hidden md:block">
        <Logo height={60} />
      </span>
      <span className="md:hidden">
        <Logo height={50} />
      </span>

      {/* Glass nav pill */}
      <nav
        aria-label="Main"
        className="absolute left-1/2 hidden -translate-x-1/2 gap-1 rounded-full border border-white/14 bg-[#141414] p-[5px] nav-wide:flex"
      >
        {navItems.map((item) => {
          const active = isActive(pathname, item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "relative isolate flex h-9 items-center rounded-full px-4 text-[14px] font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring lg:px-5",
                active ? "text-fg" : "text-dim hover:text-fg"
              )}
            >
              {active ? (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-0 -z-10 rounded-full bg-[#343434]"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              ) : null}
              {item.label}
            </Link>
          )
        })}
      </nav>

      <PillLink href="/#contact" size="M" className="hidden nav-wide:inline-flex">
        <CaretLabel>Get in touch</CaretLabel>
      </PillLink>

      <MobileMenu pathname={pathname} />
    </header>
  )
}

const stroke =
  "absolute right-0 h-[2px] w-full bg-fg shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-[translate,rotate,scale] duration-[400ms] ease-[cubic-bezier(0.32,0.72,0,1)]"

/**
 * Burger that turns into the close button: the header sits above the open
 * sheet, so the same button (same size, same place) opens and closes it.
 * Own component and state, so opening it doesn't re-render the desktop pill.
 */
function MobileMenu({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false)
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        aria-label={open ? "Close menu" : "Open menu"}
        className="group/menu relative -mr-2.5 flex size-12 items-center justify-center rounded-xl text-fg outline-none focus-visible:ring-2 focus-visible:ring-ring nav-wide:hidden"
      >
        {/* Two strokes that echo the logo: same glow, square-cut ends */}
        <span aria-hidden className="relative block h-[11px] w-7">
          <span
            className={cn(
              stroke,
              "top-0",
              open && "translate-y-[4.5px] rotate-45"
            )}
          />
          {/* Outer span turns around its centre; inner span shortens toward the right */}
          <span
            className={cn(
              "absolute right-0 bottom-0 h-[2px] w-full transition-[translate,rotate] duration-[400ms] ease-[cubic-bezier(0.32,0.72,0,1)]",
              open && "-translate-y-[4.5px] -rotate-45"
            )}
          >
            <span
              className={cn(
                "block size-full origin-right bg-fg shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-[scale] duration-[400ms] ease-[cubic-bezier(0.32,0.72,0,1)]",
                !open && "scale-x-[0.6] group-hover/menu:scale-x-100 group-active/menu:scale-x-100"
              )}
            />
          </span>
        </span>
      </SheetTrigger>
      <SheetContent
        side="top"
        showCloseButton={false}
        overlayClassName="bg-black/60 supports-backdrop-filter:backdrop-blur-none"
        className="!h-svh overflow-y-auto !border-b-0 bg-[#0b0b0b] px-5 pt-[calc(var(--nav-h)+24px)] pb-8 md:px-10 [@media(max-height:540px)]:pt-[var(--nav-h)] [@media(max-height:540px)]:pb-5"
      >
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <nav
          aria-label="Mobile"
          className="flex flex-col [@media(max-height:540px)]:grid [@media(max-height:540px)]:grid-cols-2 [@media(max-height:540px)]:gap-x-10"
        >
          {navItems.map((item) => {
            const active = isActive(pathname, item.href)
            return (
              <SheetClose
                key={item.href}
                render={<Link href={item.href} />}
                nativeButton={false}
                className={cn(
                  "flex h-[72px] items-center text-[40px] font-medium tracking-[-0.03em] outline-none focus-visible:ring-2 focus-visible:ring-ring [@media(max-height:540px)]:h-[52px] [@media(max-height:540px)]:text-[28px]",
                  active ? "text-fg" : "text-dim"
                )}
              >
                {active ? <span className="font-display-serif text-[1.15em]">{item.label}</span> : item.label}
              </SheetClose>
            )
          })}
        </nav>
        <div className="mt-auto flex flex-col gap-5 pt-6 [@media(max-height:540px)]:flex-row [@media(max-height:540px)]:items-center [@media(max-height:540px)]:justify-between [@media(max-height:540px)]:pt-2">
          <div className="flex justify-between gap-8 text-[16px] font-medium">
            {externalLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="rounded py-2.5 text-fg outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {l.label}
              </a>
            ))}
          </div>
          <SheetClose
            render={<Link href="/#contact" />}
            nativeButton={false}
            className={pillClass("primary", "L")}
          >
            Get in touch
          </SheetClose>
        </div>
        {/* Keyboard / screen-reader close inside the dialog (Esc works too) */}
        <SheetClose className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-5 focus:rounded-lg focus:bg-white/10 focus:px-3 focus:py-2 focus:text-fg">
          Close menu
        </SheetClose>
      </SheetContent>
    </Sheet>
  )
}
