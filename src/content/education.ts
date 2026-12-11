// Education page content. Text in [brackets] is a placeholder to replace.

export const milestones = [
  { title: "School", detail: "Tourism technician" },
  { title: "University", detail: "Computer Science · Craiova" },
  { title: "First job", detail: "[First role in IT]" },
  { title: "Front-end", detail: "Inside media communication" },
  { title: "UX & accessibility", detail: "Scheer IMC" },
  { title: "Now", detail: "Still learning ↗", current: true },
]

export const studies: {
  kicker: string
  period: string
  field: string
  degree: string
  school: string
  text?: string
}[] = [
  {
    kicker: "Master's",
    period: "Oct 2025 — Present",
    field: "Artificial Intelligence",
    degree: "Master's · Computer Science",
    school: "Faculty of Sciences, University of Craiova",
  },
  {
    kicker: "University",
    period: "Oct 2023 — Jun 2025",
    field: "Computer Science",
    degree: "Bachelor's · Computer Science",
    school: "Faculty of Sciences, University of Craiova",
  },
  {
    kicker: "University",
    period: "Oct 2017 — Jun 2019",
    field: "Computer Science",
    degree: "Bachelor's · Computer Science",
    school: "Faculty of Sciences, University of Craiova",
    text: "I had to pause my studies for personal reasons — and came back to them in 2023.",
  },
  {
    kicker: "High school",
    period: "2009 — 2013",
    field: "Tourism",
    degree: "Vocational · Tourism services technician",
    school: "“Constantin Brâncuși” Technical College of Arts and Crafts, Craiova",
  },
]

export const certifications = [
  { area: "Accessibility", title: "[e.g. IAAP CPACC]", meta: "[Issuer] · [Year]", href: "#" },
  { area: "UX", title: "[e.g. UX design certificate]", meta: "[Issuer] · [Year]", href: "#" },
  { area: "Front-end", title: "[e.g. React / Next.js course]", meta: "[Issuer] · [Year]", href: "#" },
  { area: "Research", title: "[e.g. Usability testing course]", meta: "[Issuer] · [Year]", href: "#" },
  { area: "Design systems", title: "[e.g. Design tokens workshop]", meta: "[Issuer] · [Year]", href: "#" },
  { area: "Other", title: "[Certification]", meta: "[Issuer] · [Year]", href: "#" },
]

export const currentlyLearning = [
  "[Advanced Next.js patterns]",
  "[Motion with GSAP]",
  "[Inclusive research]",
  "[Topic]",
]

export const resources = [
  { title: "[Book title]", source: "[Author]" },
  { title: "[Talk / conference]", source: "[Speaker · Event]" },
  { title: "[Course / newsletter]", source: "[Source]" },
]
