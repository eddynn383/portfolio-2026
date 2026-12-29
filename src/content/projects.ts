// All projects, oldest → newest. Text in [brackets] is a placeholder to replace.
// `featured` projects show on the Home timeline (latest first).
// `caseStudy` links a project to /work/[slug].

export type ProjectCategory = "ux" | "fe" | "side"

export type Project = {
  slug: string
  number: string
  title: string
  description: string
  /** Long description used on the Home timeline */
  summary?: string
  kicker?: string
  tags: string[]
  tagLine: string
  categories: ProjectCategory[]
  chapter: "beginnings" | "front-end" | "ux-systems" | "now"
  /** Two colour stops for the placeholder thumbnail gradient */
  tint: [string, string]
  featured?: { node?: string }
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
    summary: "Placeholder: one of the projects from your early years.",
    kicker: "Where it started",
    tags: ["HTML", "CSS", "JavaScript"],
    tagLine: "HTML · CSS",
    categories: ["fe"],
    chapter: "beginnings",
    tint: ["rgb(51,51,51)", "rgb(20,20,20)"],
    featured: { node: "Start" },
  },
  {
    slug: "early-js-project",
    number: "02",
    title: "[Early JS project]",
    description: "Placeholder: when things started to move.",
    tags: ["JavaScript"],
    tagLine: "JavaScript",
    categories: ["fe"],
    chapter: "beginnings",
    tint: ["rgb(42,42,42)", "rgb(18,18,18)"],
  },
  {
    slug: "corning-investor-relations",
    number: "03",
    title: "Corning Investor Relations",
    description:
      "Investor relations website for Corning, built front-end on the company's in-house CMS.",
    summary:
      "One of the first client sites I built as a front-end developer: Corning's investor relations website, on the company's in-house CMS.",
    kicker: "Work · Client website",
    tags: ["HTML", "CSS", "JavaScript", "Custom CMS"],
    tagLine: "HTML · CSS · JS · CMS",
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
    tags: ["Python", "PyQt6"],
    tagLine: "Python · UI",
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
    summary:
      "A keyboard-first, screen-reader-friendly datepicker, redesigned from research to code.",
    kicker: "Work · Component",
    tags: ["Research", "Accessibility", "React"],
    tagLine: "Research · A11y · React",
    categories: ["ux", "fe"],
    chapter: "ux-systems",
    tint: ["rgb(36,54,61)", "rgb(13,20,22)"],
    featured: {},
  },
  {
    slug: "accessible-component-library",
    number: "06",
    title: "Accessible Component Library",
    description:
      "Components, tokens and docs, accessible by default and documented in Storybook.",
    summary:
      "Components, tokens and docs for a design system, accessible by default and documented in Storybook.",
    kicker: "Work · Design system",
    tags: ["Design systems", "WCAG 2.2", "Storybook"],
    tagLine: "Design systems · Storybook",
    categories: ["ux", "fe"],
    chapter: "ux-systems",
    tint: ["rgb(46,47,69)", "rgb(17,18,24)"],
    featured: {},
  },

  {
    slug: "life-balance",
    number: "07",
    title: "Life Balance",
    description:
      "Budgets and pantry inventory in one calm Next.js app on Vercel.",
    summary:
      "Budgets and pantry inventory in one calm app. Designed end-to-end, built with Next.js and shipped on Vercel.",
    kicker: "Side project · Product",
    tags: ["Product design", "Next.js", "Vercel"],
    tagLine: "Product · Next.js · Vercel",
    categories: ["side", "ux"],
    chapter: "now",
    tint: ["rgb(43,58,46)", "rgb(18,22,18)"],
    featured: {},
  },
  {
    slug: "orar-universitate",
    number: "08",
    title: "Orar Universitate",
    description:
      "A university timetable with roles and an approval workflow.",
    summary:
      "A timetable manager for a university department, with four roles, an approval workflow and PDF export. Designed and built end to end.",
    kicker: "Side project · Product",
    tags: ["Product design", "Next.js", "Prisma"],
    tagLine: "Product · Full-stack · 2025–2026",
    categories: ["side", "ux", "fe"],
    chapter: "now",
    tint: ["rgb(48,48,110)", "rgb(16,16,24)"],
    featured: {},
    caseStudy: true,
    image: "/projects/orar-login.jpg",
  },  {
    slug: "theme-editor",
    number: "09",
    title: "Theme Editor",
    description: "Turns three colours into a complete light and dark theme for a component library.",
    summary: "A tool that turns three colours into a full light and dark theme, with per-component overrides and a live preview.",
    kicker: "Side project · Design tooling",
    tags: ["Design systems", "Next.js", "Tokens"],
    tagLine: "Design tooling · 2026",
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
    summary: "Upload an exam PDF and an AI model turns it into a timed test with instant feedback and LaTeX formulas.",
    kicker: "Side project · AI",
    tags: ["Product design", "Next.js", "AI"],
    tagLine: "Product · AI · 2026",
    categories: ["side", "ux", "fe"],
    chapter: "now",
    tint: ["rgb(79,70,229)", "rgb(16,18,28)"],
    featured: {},
    caseStudy: true,
    image: "/projects/testmaker-1.jpg",
  },
  {
    slug: "aiki-lingo",
    number: "11",
    title: "Aiki-Lingo",
    description: "Learn the Japanese terms of Aiki jujutsu in short daily lessons.",
    summary: "Short daily lessons for the Japanese terminology of Aiki jujutsu, with spaced repetition, streaks and a leaderboard.",
    kicker: "Side project · Product",
    tags: ["Product design", "Next.js", "Gamification"],
    tagLine: "Product · Full-stack · 2026",
    categories: ["side", "ux", "fe"],
    chapter: "now",
    tint: ["rgb(150,48,36)", "rgb(24,14,12)"],
    featured: {},
    caseStudy: true,
    image: "/projects/aiki-1.jpg",
  },

  {
    slug: "elmido",
    number: "12",
    title: "Elmido",
    description:
      "A multi-tenant learning platform with live collaboration and gamification.",
    summary:
      "A white-label learning platform for courses, quizzes, certificates and gamification, where instructors edit lessons together in real time.",
    kicker: "Side project · Product",
    tags: ["Product design", "Next.js", "Real-time"],
    tagLine: "Product · Full-stack · 2026",
    categories: ["side", "ux", "fe"],
    chapter: "now",
    tint: ["rgb(76,29,149)", "rgb(14,10,24)"],
    featured: {},
    caseStudy: true,
    image: "/projects/elmido-home.jpg",
  },
  {
    slug: "invitello",
    number: "13",
    title: "Invitello",
    description:
      "Digital wedding and christening invitations with a full visual editor.",
    summary:
      "Digital invitations you can edit completely, with a template marketplace, a visual editor, RSVPs and seating plans. Live and in active development.",
    kicker: "Product · Live",
    tags: ["Product design", "Next.js", "Stripe"],
    tagLine: "Product · Full-stack · Live",
    categories: ["side", "ux", "fe"],
    chapter: "now",
    tint: ["rgb(80,70,180)", "rgb(14,12,24)"],
    featured: {},
    caseStudy: true,
    image: "/projects/invitello-home.jpg",
  },  {
    slug: "inf-ucv",
    number: "14",
    title: "inf.ucv.ro",
    description: "The Department of Computer Science website, with timetable, exams and admin.",
    summary: "A redesign of the Computer Science department site in Craiova: public pages, a live timetable with conflict checks, exams and a full admin area.",
    kicker: "Product · University website",
    tags: ["Product design", "Design system", "Next.js"],
    tagLine: "Product · Full-stack · 2026",
    categories: ["ux", "fe"],
    chapter: "now",
    tint: ["rgb(11,51,102)", "rgb(8,14,24)"],
    featured: {},
    caseStudy: true,
    image: "/projects/ucv-home.jpg",
  },
  {
    slug: "mandatul",
    number: "15",
    title: "Mandatul",
    description: "A political strategy game: govern Romania from 2025, with real numbers.",
    summary: "A browser strategy game where you govern Romania from June 2025, starting from real economic data, until the 2028 elections.",
    kicker: "Side project · Game design",
    tags: ["Game design", "UI", "JavaScript"],
    tagLine: "Game design · 2026",
    categories: ["side", "ux"],
    chapter: "now",
    tint: ["rgb(60,48,18)", "rgb(11,20,32)"],
    featured: {},
    caseStudy: true,
    image: "/projects/mandatul-map.jpg",
  },

  {
    slug: "aion",
    number: "16",
    title: "Aion",
    description:
      "A native 3D modeller for fitted furniture, from first line to final render.",
    summary:
      "A native Mac app for designing fitted furniture, with modelling, cut lists, animation, textures and rendering in one place. A tablet version is in progress.",
    kicker: "Product · Desktop app",
    tags: ["Product design", "Brand", "Design system", "C++ / Qt"],
    tagLine: "Desktop app · 2026",
    categories: ["ux"],
    chapter: "now",
    tint: ["rgb(30,58,138)", "rgb(10,10,11)"],
    image: "/projects/aion-model.jpg",
    featured: { node: "Now" },
    caseStudy: true,
  },

]

/** Home timeline: latest first */
export const featuredProjects = projects
  .filter((p) => p.featured)
  .slice()
  .reverse()

export function projectHref(p: Project) {
  return p.caseStudy ? `/work/${p.slug}` : p.href ?? "/work"
}
