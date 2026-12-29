import { externalLinks, profile } from "@/content/profile"

export function SiteFooter() {
  return (
    <footer className="flex flex-col gap-3 px-5 pt-8 pb-10 text-[15px] leading-[22px] text-dim md:flex-row md:justify-between md:px-10">
      <p>
        © {profile.copyrightYear} {profile.firstName} {profile.lastName}
      </p>
      <ul className="-my-2.5 flex gap-6">
        {externalLinks.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className="block rounded py-2.5 text-fg underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  )
}
