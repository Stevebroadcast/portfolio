import { ExternalLink, FolderGit2 } from 'lucide-react'
import type { Project } from '@/lib/projects'
import { cn } from '@/lib/utils'

type ProjectLinksProps = {
  project: Project
  variant?: 'inline' | 'buttons'
}

export function ProjectLinks({ project, variant = 'inline' }: ProjectLinksProps) {
  const links = [
    project.liveUrl ? { label: 'Live Demo', href: project.liveUrl, icon: ExternalLink } : null,
    project.githubUrl ? { label: 'GitHub', href: project.githubUrl, icon: FolderGit2 } : null,
  ].filter((link) => link !== null)

  return (
    <>
      {links.map(({ label, href, icon: Icon }) => {
        const isLiveDemo = label === 'Live Demo'
        const base =
          variant === 'buttons'
            ? isLiveDemo
              ? 'inline-flex h-14 items-center gap-2 rounded-full bg-accent px-8 text-base font-semibold text-accent-foreground'
              : 'inline-flex h-12 items-center gap-2 rounded-full border px-6 text-sm font-medium'
            : isLiveDemo
              ? 'inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-accent-foreground'
              : 'inline-flex items-center gap-1.5 text-sm'

        return (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              base,
              variant === 'buttons'
                ? isLiveDemo
                  ? 'shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink focus-visible:ring-offset-2'
                  : 'border-border-strong transition-colors hover:bg-foreground hover:text-background'
                : isLiveDemo
                  ? 'shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink focus-visible:ring-offset-2'
                  : 'text-muted-foreground transition-colors hover:text-foreground',
            )}
          >
            <Icon className="size-4" aria-hidden="true" />
            {label}
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        )
      })}
    </>
  )
}
