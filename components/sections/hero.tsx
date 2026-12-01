'use client'

import { motion } from 'framer-motion'
import { ArrowDown, ArrowDownRight, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { siteConfig } from '@/lib/site-config'

const ease = [0.22, 1, 0.36, 1] as const

const lines: { text: string; className?: string; accent?: boolean }[] = [
  { text: 'Transforming' },
  { text: 'ideas into', className: 'md:pl-[12%]' },
  { text: 'modern, engaging' },
  { text: 'digital experiences', className: 'md:pl-[8%]' },
  { text: 'that make your' },
  { text: 'brand stand out', className: 'md:pl-[24%]', accent: true },
]

function Line({ text, index, className, accent }: { text: string; index: number; className?: string; accent?: boolean }) {
  return (
    <span className={`block overflow-hidden pb-[0.04em] ${className ?? ''}`}>
      <motion.span
        className="block"
        initial={{ y: '105%' }}
        animate={{ y: 0 }}
        transition={{ duration: 1, delay: 0.15 + index * 0.09, ease }}
      >
        {text}
        {accent ? <span className="text-accent-ink">.</span> : null}
      </motion.span>
    </span>
  )
}

function OrbitBadge() {
  const label = 'Frontend Developer • Selected work • '
  return (
    <Link
      href="/#projects"
      aria-label="Scroll to selected projects"
      className="group relative grid size-28 shrink-0 place-items-center rounded-full sm:size-36 lg:size-40"
    >
      <svg viewBox="0 0 200 200" className="absolute inset-0 size-full animate-spin-slow text-foreground" aria-hidden="true">
        <defs>
          <path id="orbit-path" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text className="fill-current font-display text-[15px] uppercase tracking-[0.32em]">
          <textPath href="#orbit-path">{label}</textPath>
        </text>
      </svg>
      <span className="grid size-14 place-items-center rounded-full bg-accent text-accent-foreground transition-transform duration-500 group-hover:scale-110 sm:size-16">
        <ArrowDownRight className="size-6 transition-transform duration-500 group-hover:rotate-[-45deg]" aria-hidden="true" />
      </span>
    </Link>
  )
}

export function Hero() {
  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease },
  })

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-between gap-10 px-5 pb-8 pt-24 sm:px-8 lg:px-12 lg:pt-28"
    >
      <motion.div
        {...fadeUp(0)}
        className="flex flex-wrap items-center justify-between gap-4 text-xs uppercase tracking-[0.18em] text-muted-foreground"
      >
        <span>
          <span className="text-accent-ink">(00)</span> Portfolio — {new Date().getFullYear()}
        </span>
        <span>{siteConfig.role}</span>
      </motion.div>

      <div className="relative">
        <h1
          id="hero-title"
          className="font-display text-[clamp(2.4rem,8.5vw,8rem)] font-medium uppercase leading-[0.9] tracking-[-0.045em]"
        >
          <span className="sr-only">{siteConfig.tagline}</span>
          <span aria-hidden="true">
            {lines.map((line, i) => (
              <Line key={line.text} index={i} {...line} />
            ))}
          </span>
        </h1>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.8, ease }}
          className="absolute bottom-[4%] right-0 hidden sm:block"
        >
          <OrbitBadge />
        </motion.div>
      </div>

      <div className="grid gap-8 border-t border-border pt-6 md:grid-cols-12 md:items-end">
        <motion.div {...fadeUp(0.7)} className="md:col-span-3">
          <p className="font-display text-xl font-medium tracking-tight">{siteConfig.name}</p>
          <p className="text-sm text-muted-foreground">{siteConfig.role}</p>
        </motion.div>
        <motion.p
          {...fadeUp(0.8)}
          className="max-w-md text-pretty leading-relaxed text-muted-foreground md:col-span-5"
        >
          {siteConfig.tagline}
        </motion.p>
        <motion.div {...fadeUp(0.9)} className="flex flex-wrap gap-3 md:col-span-4 md:justify-end">
          <Link
            href="/#projects"
            className="group inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-sm font-medium text-accent-foreground transition-transform hover:-translate-y-0.5"
          >
            View Projects
            <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
          </Link>
          <Link
            href="/#contact"
            className="group inline-flex h-12 items-center gap-2 rounded-full border border-border-strong px-6 text-sm font-medium transition-colors hover:bg-foreground hover:text-background"
          >
            Contact Me
            <ArrowUpRight
              className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
