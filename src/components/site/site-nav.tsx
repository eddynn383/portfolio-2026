"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { useState } from "react";
import { Logo } from "@/components/site/logo";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navItems, profile } from "@/content/profile";
import { cn } from "@/lib/utils";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export const externalLinks = [
  { label: "LinkedIn", href: profile.links.linkedin },
  { label: "GitHub", href: profile.links.github },
  { label: "Résumé", href: profile.links.resume },
];

export function SiteNav() {
  const pathname = usePathname();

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
        className="hidden items-start gap-1 rounded-full border border-white/10 bg-white/6 p-1.5 backdrop-blur-[10px] nav-wide:flex lg:absolute lg:left-1/2 lg:-translate-x-1/2"
      >
        {navItems.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "relative rounded-full px-4 py-[9px] text-[13px] font-medium leading-4 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring lg:px-[22px] lg:py-[10px] lg:text-[14px]",
                active ? "text-fg" : "text-dim hover:text-fg",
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
          );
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
            {l.label}{" "}
            <ArrowUpRight
              aria-hidden
              className="inline-block size-[1em] shrink-0 align-[-0.125em]"
            />
          </a>
        ))}
      </div>

      <MobileMenu pathname={pathname} />
    </header>
  );
}

/** Own component (and own state), so opening it doesn't re-render the
 *  desktop pill and its shared-layout highlight. */
function MobileMenu({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        aria-label="Open menu"
        className="group/menu relative -mr-2.5 flex size-12 items-center justify-center rounded-xl text-fg outline-none focus-visible:ring-2 focus-visible:ring-ring nav-wide:hidden"
      >
        {/* Two strokes that echo the logo: same glow, square-cut ends */}
        <span aria-hidden className="flex w-7 flex-col items-end gap-[7px]">
          <span className="h-[2px] w-full bg-fg shadow-[0_0_8px_rgba(255,255,255,0.5)]" />
          <span className="h-[2px] w-[60%] bg-fg shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-[width] duration-300 group-hover/menu:w-full group-active/menu:w-full" />
        </span>
      </SheetTrigger>
      <SheetContent
        side="top"
        overlayClassName="bg-black/60 supports-backdrop-filter:backdrop-blur-none"
        className="max-h-svh overflow-y-auto border-white/10 bg-[#0b0b0b] px-5 pt-6 pb-10 [@media(max-height:540px)]:pt-4 [@media(max-height:540px)]:pb-6"
      >
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <Logo height={52} href={null} />
        <nav
          aria-label="Mobile"
          className="mt-6 flex flex-col [@media(max-height:540px)]:mt-3 [@media(max-height:540px)]:grid [@media(max-height:540px)]:grid-cols-2 [@media(max-height:540px)]:gap-x-10"
        >
          {navItems.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <SheetClose
                key={item.href}
                render={<Link href={item.href} />}
                nativeButton={false}
                className={cn(
                  "border-b border-white/8 py-4 text-[32px] font-medium tracking-[-0.03em] [@media(max-height:540px)]:py-2.5 [@media(max-height:540px)]:text-[26px]",
                  active ? "text-fg" : "text-dim",
                )}
              >
                {active ? (
                  <span className="font-display-serif text-[36px]">
                    {item.label}
                  </span>
                ) : (
                  item.label
                )}
              </SheetClose>
            );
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
              {l.label}{" "}
              <ArrowUpRight
                aria-hidden
                className="inline-block size-[1em] shrink-0 align-[-0.125em]"
              />
            </a>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  );
}
