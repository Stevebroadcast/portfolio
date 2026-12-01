'use client'

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { ThemeToggle } from '@/components/theme-toggle'
import { useActiveSection } from '@/hooks/use-active-section'
import { navItems, siteConfig } from '@/lib/site-config'
import { cn } from '@/lib/utils'

const sectionIds = navItems.map((item) => item.id)

export function SiteHeader() {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const active = useActiveSection(sectionIds, isHome)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (value) => setScrolled(value > 24))

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500',
        scrolled || open
          ? 'border-b border-border bg-background/80 backdrop-blur-md'
          : 'border-b border-transparent',
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12"
      >
        <Link
          href="/#home"
          className="group flex items-center gap-3"
          aria-label={`${siteConfig.name} — back to top`}
          onClick={() => setOpen(false)}
        >
          <span className="grid size-9 place-items-center rounded-full bg-foreground font-display text-sm font-semibold text-background transition-transform duration-500 group-hover:rotate-[360deg]">
            {siteConfig.initials}
          </span>
          <span className="hidden font-display text-sm font-medium tracking-tight sm:inline">
            {siteConfig.name}
          </span>
        </Link>

        <ul className="hidden items-center gap-1 rounded-full border border-border bg-background/40 p-1 md:flex">
          {navItems.map((item) => {
            const isActive = isHome && active === item.id
            return (
              <li key={item.id}>
                <Link
                  href={`/#${item.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={cn(
                    'relative block rounded-full px-4 py-1.5 text-sm transition-colors',
                    isActive ? 'text-accent-foreground' : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-full bg-accent"
                      transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className="relative">{item.label}</span>
                </Link>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/#contact"
            className="group hidden items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-accent hover:text-accent-foreground lg:inline-flex"
          >
            {"Let's talk"}
            <ArrowUpRight
              className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full border border-border md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-4" aria-hidden="true" /> : <Menu className="size-4" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'calc(100svh - 4rem)' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.45 }}
            className="overflow-hidden bg-background md:hidden"
          >
            <ul className="flex flex-col gap-1 px-5 pt-8">
              {navItems.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.05, duration: 0.5 }}
                >
                  <Link
                    href={`/#${item.id}`}
                    onClick={() => setOpen(false)}
                    className={cn(
                      'flex items-baseline justify-between border-b border-border py-4 font-display text-4xl font-medium uppercase tracking-tight',
                      isHome && active === item.id ? 'text-accent-ink' : 'text-foreground',
                    )}
                  >
                    {item.label}
                    <span className="text-xs text-muted-foreground">0{i + 1}</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
            <p className="px-5 pt-8 text-sm text-muted-foreground">
              <a href={siteConfig.emailHref} className="text-foreground underline-offset-4 hover:underline">
                {siteConfig.email}
              </a>
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
