import { ArrowUp } from 'lucide-react'
import Link from 'next/link'
import { navItems, siteConfig } from '@/lib/site-config'

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-[1440px] px-5 pb-8 pt-16 sm:px-8 lg:px-12">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-full bg-foreground font-display text-sm font-semibold text-background">
                {siteConfig.initials}
              </span>
              <span className="font-display text-lg font-medium tracking-tight">{siteConfig.name}</span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">{siteConfig.tagline}</p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Navigate</p>
            <ul className="mt-4 grid gap-2 text-sm">
              {navItems.map((item) => (
                <li key={item.id}>
                  <Link href={`/#${item.id}`} className="hover:text-accent-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-2">
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Contact</p>
            <a href={siteConfig.emailHref} className="mt-4 block break-all text-sm hover:text-accent-ink">
              {siteConfig.email}
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-col-reverse items-start justify-between gap-6 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>
            {'© '}
            {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <Link
            href="/#home"
            className="group inline-flex items-center gap-2 uppercase tracking-[0.18em] text-foreground"
          >
            Back to top
            <span className="grid size-9 place-items-center rounded-full border border-border-strong transition-colors group-hover:border-transparent group-hover:bg-accent group-hover:text-accent-foreground">
              <ArrowUp className="size-4" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </div>
    </footer>
  )
}
