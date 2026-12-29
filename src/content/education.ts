// Education page content. Text in [brackets] is a placeholder to replace.

export const milestones = [
  { title: "School", detail: "Tourism technician" },
  { title: "University", detail: "Computer Science · Craiova" },
  { title: "First job", detail: "[First role in IT]" },
  { title: "Front-end", detail: "Inside media communication" },
  { title: "UX & accessibility", detail: "Scheer IMC" },
  { title: "Now", detail: "Still learning ↗", current: true },
]

/** Latest first */
export const studies: { period: string; field: string; detail: string; note?: string }[] = [
  {
    period: "2025 to present",
    field: "Artificial Intelligence",
    detail: "Master’s, Faculty of Sciences, University of Craiova",
  },
  {
    period: "2023 to 2025",
    field: "Computer Science",
    detail: "Bachelor’s, Faculty of Sciences, University of Craiova",
  },
  {
    period: "2017 to 2019",
    field: "Computer Science",
    detail: "Bachelor’s, first years, University of Craiova",
    note: "I had to pause my studies for personal reasons.",
  },
  {
    period: "2009 to 2013",
    field: "Tourism",
    detail: "Tourism services technician, “Constantin Brâncuși” Technical College, Craiova",
  },
]

/** `href` (optional) opens the credential */
export type Entry = { title: string; meta?: string; href?: string }

export const certifications: Entry[] = [
  { title: "[e.g. IAAP CPACC]", meta: "[Issuer], [Year]" },
  { title: "[e.g. UX design certificate]", meta: "[Issuer], [Year]" },
  { title: "[e.g. React / Next.js course]", meta: "[Issuer], [Year]" },
  { title: "[e.g. Usability testing course]", meta: "[Issuer], [Year]" },
]

export const currentlyLearning: Entry[] = [
  { title: "[Advanced Next.js patterns]" },
  { title: "[Motion with GSAP]" },
  { title: "[Inclusive research]" },
]

export const resources: Entry[] = [
  { title: "[Book title]", meta: "[Author]" },
  { title: "[Talk or conference]", meta: "[Speaker, event]" },
  { title: "[Course or newsletter]", meta: "[Source]" },
]
