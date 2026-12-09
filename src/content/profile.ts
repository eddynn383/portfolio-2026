// Single source of truth for personal info and links.
// Replace the placeholder values (marked TODO) with your real ones.

export const profile = {
  firstName: "Eduard",
  middleName: "Nicolae",
  lastName: "Boboc",
  role: "UX designer & front-end developer.",
  summary: "9 years of work experience · React & Next.js · Based in Romania",
  yearsOfExperience: 9,
  copyrightYear: 2026,
  email: "hello@eduard.dev", // TODO: your real email
  links: {
    linkedin: "https://www.linkedin.com/", // TODO
    github: "https://github.com/eddynn383",
    resume: "/resume.pdf", // TODO: add public/resume.pdf
  },
  quickFacts: [
    { label: "Based in", value: "Romania" },
    { label: "Languages", value: "Romanian (native), English, Italian" },
    { label: "Focus", value: "Accessibility & design systems" },
    { label: "Open to", value: "Freelance projects" },
  ],
  bio: {
    lead: "I'm Eduard, a UX designer who never stopped coding. I spent my first years building front-ends, then moved closer to the people using them: research, interaction design and, lately, accessible design systems.",
    body: "Today I work on a component library with a small design team. My job is to make sure what we design is exactly what gets shipped, and that it works for everyone.",
  },
  roles: [
    {
      when: "Now",
      title: "UX Designer",
      company: "Scheer IMC",
      skills: "Design systems · Accessibility · Handoff",
      current: true,
    },
    {
      when: "Before",
      title: "Front-end Developer",
      company: "Inside media communication",
      skills: "HTML · CSS · JavaScript · React",
    },
    {
      when: "Where it started",
      title: "Data-entry",
      company: "Inside media communication",
      skills: "HTML",
    },
  ],
} as const

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/education", label: "Education" },
  { href: "/hobbies", label: "Hobbies" },
] as const

export type SkillGroup = "ux" | "fe"

// Rows drop in from the bottom up (row 0 = first to land).
export const skillRows: { label: string; group: SkillGroup }[][] = [
  [
    { label: "User research", group: "ux" },
    { label: "HTML", group: "fe" },
    { label: "Usability testing", group: "ux" },
    { label: "Next.js", group: "fe" },
    { label: "Information architecture", group: "ux" },
    { label: "Git", group: "fe" },
    { label: "Wireframing", group: "ux" },
    { label: "TypeScript", group: "fe" },
  ],
  [
    { label: "Prototyping", group: "ux" },
    { label: "Framer Motion", group: "fe" },
    { label: "Interaction design", group: "ux" },
    { label: "CSS / SCSS", group: "fe" },
    { label: "Design systems", group: "ux" },
    { label: "Tailwind CSS", group: "fe" },
  ],
  [
    { label: "Component design", group: "ux" },
    { label: "Vercel", group: "fe" },
    { label: "Accessibility · WCAG 2.2", group: "ux" },
    { label: "React", group: "fe" },
    { label: "Design tokens", group: "ux" },
  ],
  [
    { label: "GSAP", group: "fe" },
    { label: "Design ↔ dev handoff", group: "ux" },
    { label: "JavaScript", group: "fe" },
    { label: "Figma", group: "ux" },
    { label: "Storybook", group: "fe" },
  ],
]
