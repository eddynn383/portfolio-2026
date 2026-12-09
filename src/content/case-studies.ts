/*
 * Case studies for personal projects, built on the "Story — Project Details" template.
 * Facts come from the repositories and the live sites. Text in [brackets] is a
 * placeholder for numbers or reflections only the author knows.
 */

/** What kind of work the story is about — same page structure for all of them */
export type CaseKind = "product" | "feature" | "ux-fix" | "facelift"

export const caseKindLabel: Record<CaseKind, string> = {
  product: "Product",
  feature: "New feature",
  "ux-fix": "UX fix",
  facelift: "Facelift",
}

export type Shot = {
  src?: string
  width?: number
  height?: number
  alt: string
  n: string
  caption: string
  tag: string
}

/**
 * One template for every case study. The spine is fixed —
 * 01 Overview · 02 Context · 03 Approach · 04 Solution · 05 Constraints · 06 Outcome —
 * and a section (or a block inside it) only shows when it has content.
 */
export type CaseStudy = {
  slug: string
  title: string
  kind: CaseKind
  subtitle: string
  /** Brand accent of the product, used for small details on the page */
  accent: string
  live?: { label: string; href: string }

  /* 01 Overview */
  meta: { label: string; value: string }[]
  overview: string[]
  highlight?: string

  /* 02 Context — who it's for, what was missing, broken or outdated */
  brief: {
    title: string
    text?: string[]
    audience?: string[]
    goalsTitle?: string
    goals?: { title: string; text: string }[]
    /** Screens of the old version (UX fixes, facelifts) */
    before?: Shot[]
  }

  /* 03 Approach — research, explorations, decisions; how it was built */
  approach?: { title: string; steps: { title: string; text: string }[] }
  stack?: { group: string; items: string[] }[]
  numbers?: { value: string; label: string }[]

  /* 04 Solution */
  figures: Shot[]
  beforeAfter?: { before: Shot; after: Shot; caption: string }
  flow?: { title: string; caption: string; steps: { title: string; text: string }[] }
  features?: { title: string; text: string }[]

  /* 05 Constraints — legacy → new stack, rollout, compatibility */
  constraints?: { title: string; items: { title: string; text: string }[] }

  /* 06 Outcome */
  results: { metric: string; text: string }[]
  reflection: string

  next: { title: string; href: string }
}

export const caseStudies: Record<string, CaseStudy> = {
  invitello: {
    slug: "invitello",
    title: "Invitello",
    kind: "product",
    subtitle: "Product design & full-stack — 2026",
    accent: "#7C6CF6",
    live: { label: "invitello.vercel.app", href: "https://invitello.vercel.app" },
    meta: [
      { label: "My role", value: "Product design, UX/UI and full-stack development" },
      { label: "Platform", value: "Web app · marketplace · invitation editor" },
      { label: "Timeline & status", value: "2026 · Live, in active development" },
      { label: "Deliverables", value: "Product, editor, creator studio, payments" },
    ],
    overview: [
      "Invitello is a Romanian platform for digital wedding and christening invitations: you pick a template, change anything you see, and send a single link on WhatsApp.",
      "Guests confirm from the link with one tap, and the couple gets the list — plus a seating plan they can print.",
      "Most invitation sites only let you change the names and the date. The goal here was a real editor, simple enough for someone who has never used a design tool.",
    ],
    highlight:
      "From template to RSVPs in three steps — choose a model, make it yours, send one link.",
    figures: [
      { src: "/projects/invitello-home.jpg", alt: "Invitello landing page with the invitation editor preview", n: "0.1", caption: "Landing page — the editor is the hero.", tag: "Live" },
      { src: "/projects/invitello-catalog.jpg", alt: "Invitello catalogue with 22 wedding and christening templates", n: "0.2", caption: "Catalogue — 22 templates, filtered by event and style.", tag: "Live" },
    ],
    brief: {
      title: "Who it’s for, and what it has to do.",
      audience: [
        "Couples planning a wedding who want an invitation that feels like theirs",
        "Parents organising a christening",
        "Designers who sell their own templates through the creator studio",
        "Guests who just want to confirm — on a phone, in seconds",
      ],
      goals: [
        { title: "Edit everything.", text: "Background, fonts, colours, animations, music and layout — not just two text fields." },
        { title: "No account to start.", text: "Open a template straight in the editor; pay only when you publish." },
        { title: "One link.", text: "WhatsApp or Messenger, with RSVP, map, schedule and countdown built in." },
      ],
    },
    flow: {
      title: "Three roles, one product.",
      caption: "Buyer, creator and guest each get their own space.",
      steps: [
        { title: "Creator studio", text: "Designers build templates, submit them for review, track analytics and get paid through Stripe Connect." },
        { title: "Buyer dashboard", text: "Customise a purchase, manage the guest list, plan the seating and print it." },
        { title: "Guest invite", text: "A fast, animated page on a short link — confirm attendance in one tap." },
      ],
    },
    features: [
      { title: "Visual editor", text: "A structure panel, live phone preview and per-element styling, with drag-and-drop ordering." },
      { title: "RSVP & guest list", text: "Confirmations arrive in a list the couple can filter and export." },
      { title: "Seating plan", text: "Arrange guests at tables, then print the plan for the venue." },
      { title: "Marketplace", text: "Templates from multiple creators, reviewed before they go live." },
      { title: "Payments", text: "Stripe checkout for buyers, Stripe Connect payouts for creators." },
      { title: "Bilingual", text: "Romanian and English, with translations managed from the studio." },
    ],
    stack: [
      { group: "Front-end", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "dnd-kit"] },
      { group: "Back-end", items: ["Prisma", "PostgreSQL", "Auth.js", "Upstash Redis", "Puppeteer"] },
      { group: "Services", items: ["Stripe", "Resend", "UploadThing", "Sentry", "Vercel"] },
    ],
    numbers: [
      { value: "49", label: "screens and routes" },
      { value: "22", label: "templates in the catalogue" },
      { value: "19", label: "data models" },
      { value: "298", label: "commits" },
    ],
    results: [
      { metric: "[Metric].", text: "[e.g. invitations published since launch.]" },
      { metric: "[Metric].", text: "[e.g. share of guests who confirm from the link.]" },
    ],
    reflection:
      "[A short reflection — what worked, what you would do differently, and what you took into the next project.]",
    next: { title: "Elmido", href: "/work/elmido" },
  },

  elmido: {
    slug: "elmido",
    title: "Elmido",
    kind: "product",
    subtitle: "Product design & full-stack — 2026",
    accent: "#6D28D9",
    live: { label: "elmido.vercel.app", href: "https://elmido.vercel.app" },
    meta: [
      { label: "My role", value: "Product design, UX/UI and full-stack development" },
      { label: "Platform", value: "Web app · multi-tenant learning platform" },
      { label: "Timeline & status", value: "2026 · In progress" },
      { label: "Deliverables", value: "Learner app, admin, theming, gamification" },
    ],
    overview: [
      "Elmido is a learning platform for courses, quizzes and certificates — one product that any school or company can run under its own brand.",
      "Learners follow structured paths, earn XP and badges, and get certificates. Instructors build lessons together in real time.",
      "It builds on years of working on learning products, rebuilt from scratch with the features I always wanted them to have.",
    ],
    highlight:
      "A complete learning ecosystem — courses, quizzes, certificates and gamification, white-labelled for every tenant.",
    figures: [
      { src: "/projects/elmido-home.jpg", width: 2880, height: 1360, alt: "Elmido landing page with course, certificate, streak and quiz cards", n: "0.1", caption: "Landing page — progress made visible.", tag: "Live" },
    ],
    brief: {
      title: "Who it’s for, and what it has to do.",
      audience: [
        "Learners who want short, structured paths and visible progress",
        "Instructors who write and update courses with their team",
        "Organisations that need their own branded academy",
        "Admins who manage users, plans and revenue",
      ],
      goals: [
        { title: "Structure.", text: "Modules, lessons and prerequisite quizzes that gate the next section." },
        { title: "Motivation.", text: "XP, streaks, skills, badges and certificates — progress you can see." },
        { title: "Ownership.", text: "Every tenant sets its own theme, pages, plans and notifications." },
      ],
    },
    flow: {
      title: "An academy in six steps.",
      caption: "The onboarding wizard a new tenant goes through.",
      steps: [
        { title: "Branding", text: "Logo, name and public pages." },
        { title: "Theme", text: "Colours and components from a full theme editor." },
        { title: "Access", text: "Who can join and how." },
        { title: "Monetisation", text: "Plans and payments through Stripe." },
        { title: "Gamification", text: "XP, badges and skills." },
        { title: "Notifications", text: "What learners hear about, and when." },
      ],
    },
    features: [
      { title: "Course builder", text: "Modules, lessons, attachments and templates, with a block editor." },
      { title: "Live collaboration", text: "Instructors edit the same lesson together, powered by Liveblocks and Yjs." },
      { title: "Quizzes & analytics", text: "Question banks, attempts and per-quiz analytics." },
      { title: "Certificates", text: "Designed certificates generated as PDF when a course is completed." },
      { title: "Messaging", text: "Conversations and notifications between learners and instructors." },
      { title: "Theme editor", text: "Each tenant styles every component without touching code." },
    ],
    stack: [
      { group: "Front-end", items: ["Next.js", "React", "TypeScript", "Radix UI", "BlockNote", "dnd-kit"] },
      { group: "Back-end", items: ["Prisma", "PostgreSQL", "Auth.js", "Socket.IO", "Liveblocks · Yjs"] },
      { group: "Services", items: ["Stripe", "Resend", "UploadThing", "jsPDF", "Vercel"] },
    ],
    numbers: [
      { value: "81", label: "screens and routes" },
      { value: "51", label: "data models" },
      { value: "6", label: "onboarding steps" },
      { value: "88", label: "commits" },
    ],
    results: [
      { metric: "[Metric].", text: "[e.g. course completion rate.]" },
      { metric: "[Metric].", text: "[e.g. time to launch a new academy.]" },
    ],
    reflection:
      "[A short reflection — what worked, what you would do differently, and what you took into the next project.]",
    next: { title: "Orar Universitate", href: "/work/orar-universitate" },
  },

  "orar-universitate": {
    slug: "orar-universitate",
    title: "Orar Universitate",
    kind: "product",
    subtitle: "Product design & full-stack — 2025–2026",
    accent: "#5752FF",
    live: { label: "orar-universitate.vercel.app", href: "https://orar-universitate.vercel.app" },
    meta: [
      { label: "My role", value: "Product design, UX/UI and full-stack development" },
      { label: "Platform", value: "Web app · university timetable manager" },
      { label: "Timeline & status", value: "Nov 2025 – Jan 2026 · Prototype" },
      { label: "Deliverables", value: "Timetable, approval workflow, admin, API" },
    ],
    overview: [
      "Orar Universitate is a timetable manager for a university department: classes, rooms, groups and teachers in one schedule that everyone can trust.",
      "Teachers propose changes, the secretariat approves them, and students only see what has been published.",
      "The hard part was not the calendar — it was the rules around who can change what, and when.",
    ],
    highlight:
      "One timetable, four roles — every change goes through a clear approval workflow before students see it.",
    figures: [
      { src: "/projects/orar-login.jpg", width: 2880, height: 1800, alt: "Manager Orar sign-in screen", n: "0.1", caption: "Sign-in — role-based access from the first screen.", tag: "Live" },
    ],
    brief: {
      title: "Who it’s for, and what it has to do.",
      audience: [
        "The secretariat, who builds and approves the timetable",
        "Teachers, who propose changes to their classes",
        "Students, who need a schedule that is always correct",
        "Administrators, who manage years, rooms and users",
      ],
      goals: [
        { title: "Trust.", text: "Nothing reaches students until it has been approved and published." },
        { title: "Clarity.", text: "Every role sees exactly what it can act on — no more, no less." },
        { title: "Portability.", text: "Export the timetable as PDF, or use it through a documented API." },
      ],
    },
    flow: {
      title: "From proposal to published.",
      caption: "The approval workflow for every timetable event.",
      steps: [
        { title: "Draft", text: "A teacher proposes a change to a class." },
        { title: "Pending approval", text: "The secretariat is notified and reviews it." },
        { title: "Approved or rejected", text: "Rejections always come with a reason." },
        { title: "Published", text: "Only now does it appear in the students’ timetable." },
      ],
    },
    features: [
      { title: "Timetable views", text: "By academic year, group, teacher or room, with drag-and-drop editing." },
      { title: "Roles & permissions", text: "Admin, secretary, teacher and student, each with its own rights." },
      { title: "Approval workflow", text: "Draft, pending, approved, rejected and published states." },
      { title: "Real-time messaging", text: "Conversations, attachments and reactions between staff and students." },
      { title: "PDF export", text: "Print-ready timetables for every group." },
      { title: "OpenAPI docs", text: "Every endpoint documented and testable in Swagger UI." },
    ],
    stack: [
      { group: "Front-end", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Radix UI", "dnd-kit"] },
      { group: "Back-end", items: ["Prisma", "PostgreSQL", "Auth.js", "OpenAPI"] },
      { group: "Services", items: ["UploadThing", "jsPDF", "Vercel"] },
    ],
    numbers: [
      { value: "4", label: "roles" },
      { value: "28", label: "data models" },
      { value: "28", label: "screens and routes" },
      { value: "48", label: "commits" },
    ],
    results: [
      { metric: "[Metric].", text: "[e.g. hours saved building a semester timetable.]" },
      { metric: "[Metric].", text: "[e.g. schedule conflicts caught before publishing.]" },
    ],
    reflection:
      "[A short reflection — what worked, what you would do differently, and what you took into the next project.]",
    next: { title: "Aion", href: "/work/aion" },
  },
}
