import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { ProjectImage } from '@/components/project-image'
import { ProjectLinks } from '@/components/projects/project-links'
import type { Project } from '@/lib/projects'

type ProjectCardProps = {
  project: Project
  index: number
  priority?: boolean
}

export function ProjectCard({ project, index, priority = false }: ProjectCardProps) {
  const href = `/projects/${project.slug}`

  return (
    <article className="group flex flex-col">
      <Link
        href={href}
        className="relative block aspect-[16/10] overflow-hidden rounded-md bg-secondary"
        aria-label={`View ${project.title} case study`}
      >
        <ProjectImage
          src={project.thumbnail.src}
          alt={project.thumbnail.alt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 55vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
        />
        <span className="absolute left-4 top-4 rounded-full bg-background/85 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-foreground backdrop-blur-sm">
          {project.category[0]}
        </span>
        {project.isConcept ? (
          <span className="absolute right-4 top-4 rounded-full border border-white/25 bg-black/50 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-white backdrop-blur-sm">
            Concept
          </span>
        ) : null}
        <span
          className="absolute bottom-4 right-4 grid size-12 translate-y-3 place-items-center rounded-full bg-accent text-accent-foreground opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
          aria-hidden="true"
        >
          <ArrowUpRight className="size-5" />
        </span>
      </Link>

      <div className="mt-5 flex items-start justify-between gap-6">
        <div className="min-w-0">
          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <span className="text-accent-ink">{String(index + 1).padStart(2, '0')}</span>
            <span className="mx-2" aria-hidden="true">/</span>
            {project.subtitle}
          </p>
          <h3 className="mt-2 font-display text-3xl font-medium uppercase tracking-tight sm:text-4xl">
            <Link href={href} className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 hover:bg-[length:100%_2px]">
              {project.title}
            </Link>
          </h3>
        </div>
        <span className="shrink-0 pt-1 text-sm tabular-nums text-muted-foreground">{project.year}</span>
      </div>

      <p className="mt-3 max-w-lg text-pretty text-sm leading-relaxed text-muted-foreground">
        {project.description}
      </p>

      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
        {project.technologies.map((tech) => (
          <li key={tech} className="rounded-full border border-border px-3 py-1 text-xs text-foreground/80">
            {tech}
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-border pt-4">
        <Link
          href={href}
          className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-foreground"
        >
          View details
          <ArrowUpRight className="size-4 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" aria-hidden="true" />
        </Link>
        <ProjectLinks project={project} variant="inline" />
      </div>
    </article>
  )
}
