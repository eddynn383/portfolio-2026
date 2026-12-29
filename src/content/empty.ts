import type { CaseStudy } from "@/content/case-studies"
import type { ItemData, Kind } from "@/content/types"

export const GLYPH_WIDTH = 20
export const emptyGlyph = () => Array.from({ length: 12 }, () => ".".repeat(GLYPH_WIDTH))

export const emptyCase = (): CaseStudy => ({
  slug: "",
  title: "",
  kind: "product",
  subtitle: "",
  accent: "#ffffff",
  meta: [],
  overview: [],
  brief: { title: "" },
  figures: [],
  results: [],
  reflection: "",
  next: { title: "", href: "" },
})

/** What a new item starts with */
export function emptyData(kind: Kind, section: string): ItemData {
  if (kind === "work")
    return {
      title: "",
      description: "",
      image: "",
      href: "",
      featured: false,
      tint: ["rgb(42,42,42)", "rgb(18,18,18)"],
      cs: emptyCase(),
    }
  if (kind === "education")
    return section === "studies"
      ? { title: "", level: "", school: "", start: "", end: "", note: "", about: "", subjects: [], project: "", link: "", images: [] }
      : { title: "", meta: "", link: "" }
  return section === "now"
    ? { title: "", label: "" }
    : { title: "", text: "", glyph: emptyGlyph(), story: "", details: [], images: [], link: "", linkLabel: "" }
}
