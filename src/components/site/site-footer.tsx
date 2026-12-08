import { profile } from "@/content/profile"

export function SiteFooter() {
  const year = profile.copyrightYear
  const links = [
    { label: "LinkedIn", href: profile.links.linkedin },
    { label: "GitHub", href: profile.links.github },
    { label: "Résumé", href: profile.links.resume },
  ]
  return (
    <footer className="flex flex-col-reverse items-center gap-3 px-5 py-8 text-[13px] text-dim md:flex-row md:justify-between md:px-10">
      <p>
        © {year} {profile.firstName} {profile.lastName}. All rights reserved.
      </p>
      <p>
        {links.map((l, i) => (
          <span key={l.label}>
            <a
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="text-[14px] transition-colors hover:text-fg md:text-[13px]"
            >
              {l.label}
            </a>
            {i < links.length - 1 ? " · " : ""}
          </span>
        ))}
      </p>
    </footer>
  )
}
