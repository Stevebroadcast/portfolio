import { Reveal } from '@/components/reveal'
import { cn } from '@/lib/utils'

type SectionHeaderProps = {
  index: string
  label: string
  title: React.ReactNode
  aside?: React.ReactNode
  id?: string
  className?: string
}

export function SectionHeader({ index, label, title, aside, id, className }: SectionHeaderProps) {
  return (
    <div className={cn('grid gap-8 border-t border-border pt-6 md:grid-cols-12', className)}>
      <div className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-muted-foreground md:col-span-3">
        <span className="text-accent-ink">({index})</span>
        <span>{label}</span>
      </div>
      <Reveal className="md:col-span-9">
        <h2
          id={id}
          className="text-balance font-display text-4xl font-medium uppercase leading-[0.95] tracking-tight sm:text-5xl lg:text-7xl"
        >
          {title}
        </h2>
        {aside ? <div className="mt-6 max-w-xl text-pretty text-muted-foreground">{aside}</div> : null}
      </Reveal>
    </div>
  )
}
