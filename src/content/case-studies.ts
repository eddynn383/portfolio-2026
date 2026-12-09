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
    subtitle: "Product design & full-stack · 2026",
    accent: "#7C6CF6",
    live: { label: "invitello.vercel.app", href: "https://invitello.vercel.app" },
    meta: [
      { label: "My role", value: "Product design, UX/UI and full-stack development" },
      { label: "Platform", value: "Web app · marketplace · invitation editor" },
      { label: "Timeline & status", value: "2026 · Live, in active development" },
      { label: "Deliverables", value: "Product, editor, creator studio, payments" },
    ],
    overview: [
      "Invitello is a Romanian platform for digital wedding and christening invitations. You pick a template, edit any part of it and send it to your guests as a single link on WhatsApp.",
      "Guests confirm with one tap from that link. The couple gets the guest list and a seating plan they can print.",
      "Most invitation sites only let you change the names and the date. I wanted a real editor that stays simple enough for someone who has never used a design tool.",
    ],
    highlight:
      "From template to RSVPs in three steps: choose a model, make it yours, send one link.",
    figures: [
      { src: "/projects/invitello-home.jpg", alt: "Invitello landing page with the invitation editor preview", n: "0.1", caption: "Landing page with the editor as the hero.", tag: "Live" },
      { src: "/projects/invitello-catalog.jpg", alt: "Invitello catalogue with 22 wedding and christening templates", n: "0.2", caption: "Catalogue of 22 templates, filtered by event and style.", tag: "Live" },
    ],
    brief: {
      title: "Audience and goals.",
      audience: [
        "Couples planning a wedding who want an invitation that feels like theirs",
        "Parents organising a christening",
        "Designers who sell their own templates through the creator studio",
        "Guests who want to confirm from their phone in a few seconds",
      ],
      goals: [
        { title: "Edit everything.", text: "Background, fonts, colours, animations, music and layout can all be changed." },
        { title: "No account to start.", text: "Any template opens straight in the editor. You pay only when you publish." },
        { title: "One link.", text: "Shared on WhatsApp or Messenger, with RSVP, map, schedule and countdown included." },
      ],
    },
    flow: {
      title: "Three roles, one product.",
      caption: "Buyer, creator and guest each get their own space.",
      steps: [
        { title: "Creator studio", text: "Designers build templates, submit them for review, track analytics and get paid through Stripe Connect." },
        { title: "Buyer dashboard", text: "Customise a purchase, manage the guest list, plan the seating and print it." },
        { title: "Guest invite", text: "A fast, animated page on a short link, where guests confirm in one tap." },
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
      "[A short reflection: what worked, what you would do differently, and what you took into the next project.]",
    next: { title: "Elmido", href: "/work/elmido" },
  },

  elmido: {
    slug: "elmido",
    title: "Elmido",
    kind: "product",
    subtitle: "Product design & full-stack · 2026",
    accent: "#6D28D9",
    live: { label: "elmido.vercel.app", href: "https://elmido.vercel.app" },
    meta: [
      { label: "My role", value: "Product design, UX/UI and full-stack development" },
      { label: "Platform", value: "Web app · multi-tenant learning platform" },
      { label: "Timeline & status", value: "2026 · In progress" },
      { label: "Deliverables", value: "Learner app, admin, theming, gamification" },
    ],
    overview: [
      "Elmido is a learning platform for courses, quizzes and certificates. Any school or company can run it under its own brand.",
      "Learners follow structured paths, earn XP and badges, and receive certificates. Instructors can edit the same lesson together in real time.",
      "It draws on years of work on learning products. I started from scratch and built the features I always wanted those products to have.",
    ],
    highlight:
      "Courses, quizzes, certificates and gamification in one platform, branded separately for every tenant.",
    figures: [
      { src: "/projects/elmido-home.jpg", width: 2880, height: 1360, alt: "Elmido landing page with course, certificate, streak and quiz cards", n: "0.1", caption: "Landing page with course, certificate, streak and quiz cards.", tag: "Live" },
    ],
    brief: {
      title: "Audience and goals.",
      audience: [
        "Learners who want short, structured paths and visible progress",
        "Instructors who write and update courses with their team",
        "Organisations that need their own branded academy",
        "Admins who manage users, plans and revenue",
      ],
      goals: [
        { title: "Structure.", text: "Modules, lessons and prerequisite quizzes that gate the next section." },
        { title: "Motivation.", text: "XP, streaks, skills, badges and certificates make progress visible." },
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
      { title: "Live collaboration", text: "Instructors edit the same lesson together, built on Liveblocks and Yjs." },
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
      "[A short reflection: what worked, what you would do differently, and what you took into the next project.]",
    next: { title: "Orar Universitate", href: "/work/orar-universitate" },
  },

  "orar-universitate": {
    slug: "orar-universitate",
    title: "Orar Universitate",
    kind: "product",
    subtitle: "Product design & full-stack · 2025–2026",
    accent: "#5752FF",
    live: { label: "orar-universitate.vercel.app", href: "https://orar-universitate.vercel.app" },
    meta: [
      { label: "My role", value: "Product design, UX/UI and full-stack development" },
      { label: "Platform", value: "Web app · university timetable manager" },
      { label: "Timeline & status", value: "Nov 2025 – Jan 2026 · Prototype" },
      { label: "Deliverables", value: "Timetable, approval workflow, admin, API" },
    ],
    overview: [
      "Orar Universitate is a timetable manager for a university department. Classes, rooms, groups and teachers share one schedule that everyone can rely on.",
      "Teachers propose changes, the secretariat approves them, and students see only what has been published.",
      "The calendar was the easy part. Most of the work went into the rules about who can change what, and when.",
    ],
    highlight:
      "One timetable for four roles. Every change is approved before students see it.",
    figures: [
      { src: "/projects/orar-login.jpg", width: 2880, height: 1800, alt: "Manager Orar sign-in screen", n: "0.1", caption: "Sign-in screen with role-based access.", tag: "Live" },
    ],
    brief: {
      title: "Audience and goals.",
      audience: [
        "The secretariat, who builds and approves the timetable",
        "Teachers, who propose changes to their classes",
        "Students, who need a schedule that is always correct",
        "Administrators, who manage years, rooms and users",
      ],
      goals: [
        { title: "Trust.", text: "Nothing reaches students until it has been approved and published." },
        { title: "Clarity.", text: "Each role sees only what it can act on." },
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
      "[A short reflection: what worked, what you would do differently, and what you took into the next project.]",
    next: { title: "Aion", href: "/work/aion" },
  },

  "inf-ucv": {
    slug: "inf-ucv",
    title: "inf.ucv.ro",
    kind: "product",
    subtitle: "Product design & full-stack · 2026",
    accent: "#FFD23F",
    meta: [
      { label: "My role", value: "Product design, design system and full-stack development" },
      { label: "Platform", value: "Website · administration · teacher space" },
      { label: "Timeline & status", value: "Oct 2026 · In progress" },
      { label: "Deliverables", value: "Public site, timetable, exams, admin, design system" },
    ],
    overview: [
      "A redesign of the website of the Department of Computer Science at the University of Craiova. Students find their timetable, exams and announcements, future students find admissions, and staff manage everything from one admin area.",
      "It continues Orar Universitate: the timetable and its approval workflow now live inside the department’s public site instead of a separate tool.",
      "The timetable comes from the real PDFs the department publishes. A Python parser reads them and the site turns them into a weekly grid with conflict checks.",
    ],
    highlight: "One site for students, teachers and the secretariat, with the timetable at its centre.",
    figures: [
      { src: "/projects/ucv-home.jpg", width: 2880, height: 1620, alt: "inf.ucv.ro home page with the admissions call to action", n: "0.1", caption: "Home page.", tag: "Local" },
      { src: "/projects/ucv-timetable.jpg", width: 2880, height: 1620, alt: "Public timetable for group INF11 with the week parity banner and today marked", n: "0.2", caption: "Public timetable.", tag: "Local" },
      { src: "/projects/ucv-secretariat.jpg", width: 2880, height: 1620, alt: "Secretariat page showing whether the office is open and what students can solve there", n: "0.3", caption: "Secretariat.", tag: "Local" },
      { src: "/projects/ucv-admin-timetable.jpg", width: 2880, height: 1620, alt: "Admin timetable builder with activities coloured by type", n: "0.4", caption: "Timetable builder.", tag: "Local" },
      { src: "/projects/ucv-admin-pages.jpg", width: 2880, height: 1620, alt: "Admin page tree with owners, review dates, languages and status", n: "0.5", caption: "Pages.", tag: "Local" },
      { src: "/projects/ucv-admin-roles.jpg", width: 2880, height: 1620, alt: "Roles and permissions matrix for administrator, secretariat, teacher and student", n: "0.6", caption: "Roles and permissions.", tag: "Local" },
    ],
    brief: {
      title: "Audience and goals.",
      audience: [
        "Students who need today’s timetable, exams and announcements for their group",
        "Future students looking at programmes and admissions",
        "Teachers who manage their disciplines and propose changes",
        "The secretariat, who publishes the timetable, exams and pages",
      ],
      goals: [
        { title: "Always correct.", text: "Room, teacher and group conflicts are caught before anything is published." },
        { title: "Easy to keep up to date.", text: "Pages have an owner and a review date, so content doesn’t quietly go stale." },
        { title: "Romanian and English.", text: "Every public page in both languages, with a test that keeps the texts in step." },
      ],
    },
    flow: {
      title: "Four spaces, one site.",
      caption: "Each role gets its own area, built from the same components.",
      steps: [
        { title: "Public site", text: "Admissions, programmes, timetable, exams, academic calendar and announcements." },
        { title: "Student account", text: "The next activities, upcoming exams and group announcements, with calendar downloads." },
        { title: "Teacher space", text: "Own disciplines, weekly timetable and change proposals." },
        { title: "Administration", text: "Pages, announcements, timetable, exams, approvals, users and roles." },
      ],
    },
    features: [
      { title: "Live timetable", text: "Week parity, today’s column, the activity happening now and this week’s one-off changes." },
      { title: "Conflict checks", text: "Room, teacher and group rules, including semigroups and odd or even weeks." },
      { title: "Exam planning", text: "A planner with a 48-hour rule per cohort and a printable view for students." },
      { title: "Approvals", text: "Teachers propose, the secretariat compares the current and proposed version, then decides." },
      { title: "Page editor", text: "A page tree with owners, review dates and a rich-text editor." },
      { title: "Calendar export", text: "Timetables and exams as .ics files for any calendar app." },
    ],
    stack: [
      { group: "Front-end", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Base UI", "Tiptap"] },
      { group: "Back-end", items: ["Prisma", "PostgreSQL", "Auth.js", "Python PDF parser"] },
      { group: "Services", items: ["Docker", "UploadThing"] },
    ],
    numbers: [
      { value: "69", label: "screens and routes" },
      { value: "35", label: "data models" },
      { value: "33", label: "UI components" },
      { value: "104", label: "commits" },
    ],
    results: [
      { metric: "[Metric].", text: "[e.g. timetable conflicts caught before publishing.]" },
    ],
    reflection: "[A short reflection: what worked, what you would do differently, and what you took into the next project.]",
    next: { title: "Mandatul", href: "/work/mandatul" },
  },

  mandatul: {
    slug: "mandatul",
    title: "Mandatul",
    kind: "product",
    subtitle: "Game design & development · 2026",
    accent: "#F2C14E",
    meta: [
      { label: "My role", value: "Game design, UI and development" },
      { label: "Platform", value: "Browser game · desktop and mobile" },
      { label: "Timeline & status", value: "Oct 2026 · Playable prototype" },
      { label: "Deliverables", value: "Game systems, economic model, interface" },
    ],
    overview: [
      "Mandatul is a political strategy game in Romanian. You become prime minister in June 2025 and govern until the elections in December 2028, starting from the country’s real figures.",
      "Every month you change policies, launch investment projects, keep a four-party coalition together and watch inflation, the deficit, debt and your popularity react.",
      "The starting values come from INS, the European Commission and the 2024 election results, so the game begins where the real government did.",
    ],
    highlight: "Govern Romania from June 2025, with real numbers and one month at a time.",
    figures: [
      { src: "/projects/mandatul-map.jpg", width: 2880, height: 1620, alt: "The policy map with indicators in the centre and policy groups around them", n: "0.1", caption: "Policy map.", tag: "Local" },
      { src: "/projects/mandatul-intro.jpg", width: 2880, height: 1620, alt: "Opening screen: you have been sworn in as prime minister", n: "0.2", caption: "Opening.", tag: "Local" },
      { src: "/projects/mandatul-treasury.jpg", width: 2880, height: 1620, alt: "Treasury panel with debt, interest costs and borrowing strategy", n: "0.3", caption: "Treasury.", tag: "Local" },
      { src: "/projects/mandatul-coalition.jpg", width: 2880, height: 1620, alt: "Coalition panel with parliamentary seats and what each party asks for", n: "0.4", caption: "Coalition.", tag: "Local" },
      { src: "/projects/mandatul-projects.jpg", width: 2880, height: 1620, alt: "Investment projects with their cost, duration and effects", n: "0.5", caption: "Investment projects.", tag: "Local" },
      { src: "/projects/mandatul-government.jpg", width: 2880, height: 1620, alt: "Government panel with ministries and how well each one applies policy", n: "0.6", caption: "Government.", tag: "Local" },
    ],
    brief: {
      title: "Audience and goals.",
      audience: [
        "Players who enjoy strategy and management games",
        "People curious how budget decisions affect everyday life",
        "Anyone who has ever said they would do it better",
      ],
      goals: [
        { title: "Real starting point.", text: "Inflation, unemployment, deficit and parliament as they were in 2025." },
        { title: "Every choice costs something.", text: "Policies take months to show effects and each one helps some voters while upsetting others." },
        { title: "Readable at a glance.", text: "A single map where indicators sit in the centre and the policies that move them sit around." },
      ],
    },
    flow: {
      title: "One month, one turn.",
      caption: "What a player does before pressing “Luna următoare”.",
      steps: [
        { title: "Read the briefing", text: "The biggest problems this month and what coalition partners are asking for." },
        { title: "Move policies", text: "Raise or lower a policy one level. Effects arrive after a delay." },
        { title: "Spend capital", text: "Political capital funds investment projects and communication actions." },
        { title: "Watch the reaction", text: "Indicators, voter groups and coalition patience update for next month." },
      ],
    },
    features: [
      { title: "Policy map", text: "44 policies in groups around the indicators they affect. Hover one to see its links." },
      { title: "Economic model", text: "Deficit, inflation, growth, debt, interest rates and a country rating that respond to each other." },
      { title: "Coalition", text: "Parties with their own positions, demands and patience, and a majority you can lose." },
      { title: "Treasury", text: "Borrowing strategy, interest costs and a reserve, explained in plain words." },
      { title: "Elections", text: "Six voter groups, a campaign and a final vote in December 2028." },
      { title: "Saved games", text: "Autosave in the browser, plus export and import to move a game between devices." },
    ],
    stack: [
      { group: "Game", items: ["JavaScript", "SVG", "CSS"] },
      { group: "Build", items: ["Python build script", "Single HTML file"] },
      { group: "Hosting", items: ["Vercel"] },
    ],
    numbers: [
      { value: "44", label: "policies" },
      { value: "16", label: "ministries" },
      { value: "11", label: "indicators" },
      { value: "6", label: "voter groups" },
    ],
    results: [],
    reflection: "[A short reflection: what worked, what you would do differently, and what you took into the next project.]",
    next: { title: "Aiki-Lingo", href: "/work/aiki-lingo" },
  },

  "aiki-lingo": {
    slug: "aiki-lingo",
    title: "Aiki-Lingo",
    kind: "product",
    subtitle: "Product design & full-stack · 2026",
    accent: "#C63D2F",
    meta: [
      { label: "My role", value: "Product design, UX/UI and full-stack development" },
      { label: "Platform", value: "Web app · mobile first" },
      { label: "Timeline & status", value: "Jul 2026 · Prototype" },
      { label: "Deliverables", value: "Learning path, exercises, study program, accounts" },
    ],
    overview: [
      "Aiki-Lingo teaches the Japanese terminology of Aiki jujutsu (Takeda Ryu) in short daily lessons, the way language apps teach vocabulary.",
      "Students learn the names of stances, attacks and techniques, review them with spaced repetition and compare progress on a shared leaderboard.",
      "I train Aiki jujutsu myself, and learning the terms was always the part nobody had a good tool for.",
    ],
    highlight: "Martial arts vocabulary, one short lesson at a time.",
    figures: [
      { src: "/projects/aiki-1.jpg", width: 2880, height: 1620, alt: "Learning path, a question and the feedback after a wrong answer", n: "0.1", caption: "Path, question and feedback.", tag: "Local" },
      { src: "/projects/aiki-2.jpg", width: 2880, height: 1620, alt: "Match the pairs exercise, the official study program and the dictionary", n: "0.2", caption: "Exercises, study program and dictionary.", tag: "Local" },
      { src: "/projects/aiki-3.jpg", width: 2880, height: 1620, alt: "Leaderboard and profile with language and sound settings", n: "0.3", caption: "Leaderboard and profile.", tag: "Local" },
    ],
    brief: {
      title: "Audience and goals.",
      audience: [
        "Students preparing for a grade exam",
        "Beginners who hear the terms in class and want to remember them",
        "Instructors who want their students to arrive knowing the vocabulary",
      ],
      goals: [
        { title: "Little and often.", text: "Lessons of a few minutes, a daily streak and reviews when a term is about to be forgotten." },
        { title: "Forgiving.", text: "Typing jō, jou or jo all count, so the exercise tests memory, not the keyboard." },
        { title: "True to the dojo.", text: "The study program follows the official curriculum: discipline, grade, attack, technique." },
      ],
    },
    flow: {
      title: "From lesson to memory.",
      caption: "How a term moves through the app.",
      steps: [
        { title: "Learn", text: "A lesson introduces a few terms through multiple choice and matching pairs." },
        { title: "Recall", text: "Typing the romaji checks that the term is remembered, not just recognised." },
        { title: "Review", text: "Spaced repetition brings it back after 4 hours, then 1, 3, 7, 14 and 30 days." },
      ],
    },
    features: [
      { title: "Learning path", text: "Units and lessons that unlock in order, from etiquette to weapons and ranks." },
      { title: "Three exercise types", text: "Multiple choice in both directions, matching pairs and typing the romaji." },
      { title: "Hearts, XP and streak", text: "Mistakes cost a heart, reviews never do, and the streak rewards daily practice." },
      { title: "Study program", text: "The official curriculum for Aiki jujutsu, Ju kempo and Iai do, grade by grade." },
      { title: "Dictionary", text: "Every word used in technique names, searchable." },
      { title: "Leaderboard", text: "Everyone ranked by total XP, with weekly XP and lessons completed." },
    ],
    stack: [
      { group: "Front-end", items: ["Next.js", "React", "TypeScript", "CSS Modules", "Lucide"] },
      { group: "Back-end", items: ["Prisma", "PostgreSQL", "Vitest"] },
      { group: "Services", items: ["Vercel", "Vercel Blob"] },
    ],
    numbers: [
      { value: "273", label: "terms" },
      { value: "44", label: "lessons" },
      { value: "21", label: "units" },
      { value: "32", label: "commits" },
    ],
    results: [],
    reflection: "[A short reflection: what worked, what you would do differently, and what you took into the next project.]",
    next: { title: "TestMaker", href: "/work/testmaker" },
  },

  testmaker: {
    slug: "testmaker",
    title: "TestMaker",
    kind: "product",
    subtitle: "Product design & full-stack · 2026",
    accent: "#6366F1",
    meta: [
      { label: "My role", value: "Product design, UX/UI and full-stack development" },
      { label: "Platform", value: "Web app · desktop and mobile" },
      { label: "Timeline & status", value: "Jun 2026 · Personal tool" },
      { label: "Deliverables", value: "Upload, AI extraction, test player, themes" },
    ],
    overview: [
      "TestMaker turns an exam PDF into an interactive test. You upload the file, an AI model extracts the questions and answers, and you practise with a timer and instant feedback.",
      "I built it to study from old exam papers without copying questions by hand. Formulas are kept intact and rendered with LaTeX.",
    ],
    highlight: "Upload an exam PDF, get a test you can take right away.",
    figures: [
      { src: "/projects/testmaker-1.jpg", width: 2880, height: 1620, alt: "Test library, a question with a formula and the feedback after answering", n: "0.1", caption: "Library, question and feedback.", tag: "Local" },
      { src: "/projects/testmaker-2.jpg", width: 2880, height: 1620, alt: "Upload screen, style and theme settings, and the library in dark mode", n: "0.2", caption: "Upload, settings and dark mode.", tag: "Local" },
    ],
    brief: {
      title: "Audience and goals.",
      audience: [
        "Students revising from past exam papers",
        "Anyone who learns better by testing themselves",
      ],
      goals: [
        { title: "No manual work.", text: "The questions, options and correct answers come straight from the PDF." },
        { title: "Exam conditions.", text: "A timer you set before starting and a score at the end, with 50% to pass." },
        { title: "Learn from mistakes.", text: "Feedback after every answer, with the correct one and an explanation when the paper has it." },
      ],
    },
    flow: {
      title: "From PDF to score.",
      caption: "The whole product in four steps.",
      steps: [
        { title: "Upload", text: "Name the test and drop a PDF of up to 16 MB." },
        { title: "Extract", text: "The AI model reads the document and saves every question with its options." },
        { title: "Set the timer", text: "Choose how long you have before you start." },
        { title: "Take the test", text: "One question at a time, instant feedback, and a score at the end." },
      ],
    },
    features: [
      { title: "AI extraction", text: "Single and multiple choice questions, with a fallback to other models if one is busy." },
      { title: "Math that looks right", text: "Formulas rendered with KaTeX, inline and as blocks." },
      { title: "Test library", text: "Every test with its question count, estimated time, status and last score." },
      { title: "Four looks", text: "Neumorphism or minimalist, each in light and dark." },
    ],
    stack: [
      { group: "Front-end", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "KaTeX"] },
      { group: "Back-end", items: ["Prisma", "PostgreSQL"] },
      { group: "Services", items: ["Gemini API", "UploadThing", "Vercel"] },
    ],
    numbers: [
      { value: "4", label: "themes" },
      { value: "4", label: "data models" },
      { value: "68", label: "commits" },
    ],
    results: [],
    reflection: "[A short reflection: what worked, what you would do differently, and what you took into the next project.]",
    next: { title: "Theme Editor", href: "/work/theme-editor" },
  },

  "theme-editor": {
    slug: "theme-editor",
    title: "Theme Editor",
    kind: "product",
    subtitle: "Design tooling · 2026",
    accent: "#6366F1",
    meta: [
      { label: "My role", value: "Design and development" },
      { label: "Platform", value: "Web app · internal tool" },
      { label: "Timeline & status", value: "Feb 2026 · Prototype" },
      { label: "Deliverables", value: "Colour scales, component overrides, live preview" },
    ],
    overview: [
      "A tool for building themes for a component library. You pick an accent, a background and a text colour, and it generates a seven-step scale for each, in light and dark.",
      "Every component can then be adjusted on its own, from colours and radius to hover and disabled states, with the result previewed live.",
    ],
    highlight: "Three colours in, a complete light and dark theme out.",
    figures: [
      { src: "/projects/themeeditor-button.jpg", width: 2880, height: 1620, alt: "Theme editor with colour scales on the left, a button preview and its settings", n: "0.1", caption: "Button settings.", tag: "Local" },
      { src: "/projects/themeeditor-calendar.jpg", width: 2880, height: 1620, alt: "Calendar component previewed with the current theme", n: "0.2", caption: "Calendar.", tag: "Local" },
      { src: "/projects/themeeditor-chart.jpg", width: 2880, height: 1620, alt: "Bar chart component with its colour settings", n: "0.3", caption: "Chart.", tag: "Local" },
      { src: "/projects/themeeditor-dark.jpg", width: 2880, height: 1620, alt: "The editor previewing the dark theme", n: "0.4", caption: "Dark preview.", tag: "Local" },
    ],
    brief: {
      title: "Audience and goals.",
      audience: [
        "Designers setting up a theme for a new product",
        "Developers who need tokens they can paste into code",
      ],
      goals: [
        { title: "Start from three colours.", text: "Accent, background and text, each turned into a 100–700 scale." },
        { title: "Dark mode for free.", text: "The dark theme reverses the scales instead of asking for a second palette." },
        { title: "Override where needed.", text: "Each component can change its own colours, radius and states." },
      ],
    },
    features: [
      { title: "Scale generator", text: "Seven steps for accent, background and text, plus status colours." },
      { title: "15 components", text: "Buttons, form controls, card, tabs, alert, progress, badge, table, calendar and charts." },
      { title: "Per-component settings", text: "Colours, border radius, hover and disabled states for each component." },
      { title: "Saved themes", text: "Themes stored with their overrides, ready to update or save as new." },
    ],
    stack: [
      { group: "Front-end", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Radix UI"] },
      { group: "Back-end", items: ["Prisma", "PostgreSQL"] },
    ],
    numbers: [
      { value: "15", label: "components" },
      { value: "7", label: "steps per scale" },
      { value: "8", label: "commits" },
    ],
    results: [],
    reflection: "[A short reflection: what worked, what you would do differently, and what you took into the next project.]",
    next: { title: "Invitello", href: "/work/invitello" },
  },
}
