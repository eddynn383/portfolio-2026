"use client"

import { CaseStudyPage } from "@/components/case-study/case-study"
import { designExtras } from "@/components/case-study/design-extras"
import type { Project } from "@/content/projects"
import type { ProjectData } from "@/content/types"

/** Loaded only when the details preview opens: it brings the live components of every project */
export default function CasePreview({ data, slug, project }: { data: ProjectData; slug: string; project: Project }) {
  const extras = designExtras[slug]
  return (
    <div className={extras?.fonts}>
      <CaseStudyPage
        cs={{ ...data.cs, slug, title: project.title }}
        project={project}
        design={data.ds ? { ds: data.ds, ...extras } : undefined}
      />
    </div>
  )
}
