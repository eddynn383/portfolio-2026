// All projects, oldest → newest. Text in [brackets] is a placeholder to replace.
// `featured` projects show on the Home timeline (latest first): only the 3–5 most
// complex ones — the full path lives on /work.
// `caseStudy` links a project to /work/[slug].

export type ProjectCategory = "ux" | "fe" | "side"

export type Project = {
  slug: string
  number: string
  title: string
  description: string
  categories: ProjectCategory[]
  chapter: "beginnings" | "front-end" | "ux-systems" | "now"
  /** Two colour stops for the placeholder thumbnail gradient */
  tint: [string, string]
  featured?: boolean
  caseStudy?: boolean
  href?: string
  /** Screenshot used instead of the gradient thumbnail */
  image?: string
}

export const chapters = [
  {
    id: "beginnings",
    number: "01",
    title: "Beginnings",
    lead: "First steps in IT, learning by building.",
  },
  {
    id: "front-end",
    number: "02",
    title: "Front-end",
    lead: "Shipping interfaces in React, learning what users really need.",
  },
  {
    id: "ux-systems",
    number: "03",
    title: "UX & systems",
    lead: "Moving closer to the people: research, accessibility, systems.",
  },
  {
    id: "now",
    number: "04",
    title: "Now",
    lead: "Designing and building whole products, end to end.",
  },
] as const

export const projects: Project[] = [
  {
    slug: "first-website",
    number: "01",
    title: "[First website]",
    description: "Placeholder: your very first web project.",
    categories: ["fe"],
    chapter: "beginnings",
    tint: ["rgb(51,51,51)", "rgb(20,20,20)"],
  },
  {
    slug: "early-js-project",
    number: "02",
    title: "[Early JS project]",
    description: "Placeholder: when things started to move.",
    categories: ["fe"],
    chapter: "beginnings",
    tint: ["rgb(42,42,42)", "rgb(18,18,18)"],
  },
  {
    slug: "corning-investor-relations",
    number: "03",
    title: "Corning Investor Relations",
    description:
      "Investor relations website for Corning, on the company's in-house CMS.",
    categories: ["fe"],
    chapter: "front-end",
    tint: ["rgb(32,44,66)", "rgb(14,17,24)"],
    href: "https://investor.corning.com",
  },
  {
    slug: "glass-calculator",
    number: "04",
    title: "Glass Calculator",
    description: "A dark glassmorphism calculator built with Python & PyQt6.",
    categories: ["side"],
    chapter: "front-end",
    tint: ["rgb(42,42,42)", "rgb(18,18,18)"],
  },
  {
    slug: "datepicker-rebuilt",
    number: "05",
    title: "Datepicker, Rebuilt",
    description:
      "Keyboard-first and screen-reader friendly, from research to code.",
    categories: ["ux", "fe"],
    chapter: "ux-systems",
    tint: ["rgb(36,54,61)", "rgb(13,20,22)"],
  },
  {
    slug: "accessible-component-library",
    number: "06",
    title: "Accessible Component Library",
    description:
      "Components, tokens and docs, accessible by default and documented in Storybook.",
    categories: ["ux", "fe"],
    chapter: "ux-systems",
    tint: ["rgb(46,47,69)", "rgb(17,18,24)"],
  },
  {
    slug: "life-balance",
    number: "07",
    title: "Life Balance",
    description:
      "Budgets and pantry inventory in one calm Next.js app on Vercel.",
    categories: ["side", "ux"],
    chapter: "now",
    tint: ["rgb(43,58,46)", "rgb(18,22,18)"],
  },
  {
    slug: "orar-universitate",
    number: "08",
    title: "Orar Universitate",
    description:
      "A university timetable with roles and an approval workflow.",
    categories: ["side", "ux", "fe"],
    chapter: "now",
    tint: ["rgb(48,48,110)", "rgb(16,16,24)"],
    caseStudy: true,
    image: "/projects/orar-login.jpg",
  },
  {
    slug: "theme-editor",
    number: "09",
    title: "Theme Editor",
    description: "Turns three colours into a complete light and dark theme.",
    categories: ["side", "ux", "fe"],
    chapter: "now",
    tint: ["rgb(67,56,202)", "rgb(14,14,24)"],
    caseStudy: true,
    image: "/projects/themeeditor-button.jpg",
  },
  {
    slug: "testmaker",
    number: "10",
    title: "TestMaker",
    description: "Turns exam PDFs into timed, interactive tests with AI.",
    categories: ["side", "ux", "fe"],
    chapter: "now",
    tint: ["rgb(79,70,229)", "rgb(16,18,28)"],
    caseStudy: true,
    image: "/projects/testmaker-1.jpg",
  },
  {
    slug: "aiki-lingo",
    number: "11",
    title: "Aiki-Lingo",
    description: "Learn the Japanese terms of Aiki jujutsu in short daily lessons.",
    categories: ["side", "ux", "fe"],
    chapter: "now",
    tint: ["rgb(150,48,36)", "rgb(24,14,12)"],
    caseStudy: true,
    image: "/projects/aiki-1.jpg",
  },
  {
    slug: "elmido",
    number: "12",
    title: "Elmido",
    description:
      "A multi-tenant learning platform with live collaboration and gamification.",
    categories: ["side", "ux", "fe"],
    chapter: "now",
    tint: ["rgb(76,29,149)", "rgb(14,10,24)"],
    featured: true,
    caseStudy: true,
    image: "/projects/elmido-home.jpg",
  },
  {
    slug: "invitello",
    number: "13",
    title: "Invitello",
    description:
      "Digital wedding and christening invitations with a full visual editor.",
    categories: ["side", "ux", "fe"],
    chapter: "now",
    tint: ["rgb(80,70,180)", "rgb(14,12,24)"],
    featured: true,
    caseStudy: true,
    image: "/projects/invitello-home.jpg",
  },
  {
    slug: "inf-ucv",
    number: "14",
    title: "inf.ucv.ro",
    description: "The Department of Computer Science website, with timetable, exams and admin.",
    categories: ["ux", "fe"],
    chapter: "now",
    tint: ["rgb(11,51,102)", "rgb(8,14,24)"],
    featured: true,
    caseStudy: true,
    image: "/projects/ucv-home.jpg",
  },
  {
    slug: "mandatul",
    number: "15",
    title: "Mandatul",
    description: "A political strategy game: govern Romania from 2025, with real numbers.",
    categories: ["side", "ux"],
    chapter: "now",
    tint: ["rgb(60,48,18)", "rgb(11,20,32)"],
    featured: true,
    caseStudy: true,
    image: "/projects/mandatul-map.jpg",
  },
  {
    slug: "aion",
    number: "16",
    title: "Aion",
    description:
      "A native 3D modeller for fitted furniture, from first line to final render.",
    categories: ["ux"],
    chapter: "now",
    tint: ["rgb(30,58,138)", "rgb(10,10,11)"],
    image: "/projects/aion-model.jpg",
    featured: true,
    caseStudy: true,
  },
]

/** Home timeline: latest first */
export const featuredProjects = projects
  .filter((p) => p.featured)
  .slice()
  .reverse()

/** Case study, live site, or nothing to open yet */
export function projectHref(p: Project) {
  return p.caseStudy ? `/work/${p.slug}` : p.href
}

const words = [
  "zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten",
  "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen",
  "nineteen", "twenty",
]

/** "sixteen": how many projects there are, spelled out */
export const projectCount = words[projects.length] ?? String(projects.length)
