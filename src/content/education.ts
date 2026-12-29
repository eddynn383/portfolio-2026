// Education page content. Text in [brackets] is a placeholder to replace.

export const milestones = [
  { title: "School", detail: "Tourism technician" },
  { title: "University", detail: "Computer Science · Craiova" },
  { title: "First job", detail: "[First role in IT]" },
  { title: "Front-end", detail: "Inside media communication" },
  { title: "UX & accessibility", detail: "Scheer IMC" },
  { title: "Now", detail: "Still learning ↗", current: true },
]

/** Latest first. An empty `end` means it's still going. */
export const studies: { field: string; level: string; school: string; start: string; end: string; note?: string }[] = [
  {
    field: "Artificial Intelligence",
    level: "Master’s",
    school: "Faculty of Sciences, University of Craiova",
    start: "2025",
    end: "",
  },
  {
    field: "Computer Science",
    level: "Bachelor’s",
    school: "Faculty of Sciences, University of Craiova",
    start: "2023",
    end: "2025",
  },
  {
    field: "Computer Science",
    level: "Bachelor’s, first years",
    school: "University of Craiova",
    start: "2017",
    end: "2019",
    note: "I had to pause my studies for personal reasons.",
  },
  {
    field: "Tourism",
    level: "Tourism services technician",
    school: "“Constantin Brâncuși” Technical College, Craiova",
    start: "2009",
    end: "2013",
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
