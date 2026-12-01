'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { useRef } from 'react'
import { ProjectImage } from '@/components/project-image'
import { ProjectLinks } from '@/components/projects/project-links'
import { Reveal } from '@/components/reveal'
import type { Project } from '@/lib/projects'

const ease = [0.22, 1, 0.36, 1] as const

function Label({ children }: { children: React.ReactNode }) {
  return <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{children}</p>
}

function Block({ index, title, children }: { index: string; title: string; children: React.ReactNode }) {
  return (
    <Reveal className="grid gap-6 border-t border-border pt-6 md:grid-cols-12">
      <div className="md:col-span-4">
        <Label>
          <span className="text-accent-ink">({index})</span> {title}
        </Label>
      </div>
      <div className="md:col-span-8">{children}</div>
    </Reveal>
  )
}

export function ProjectDetail({ project, nextProject }: { project: Project; nextProject: Project }) {
  const coverRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: coverRef, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])

  const meta = [
    { label: 'Year', value: String(project.year) },
    { label: 'Category', value: project.category.join(', ') },
    { label: 'Type', value: project.isConcept ? 'Concept Project' : 'Client Project' },
    { label: 'Stack', value: project.stack.join(', ') },
  ]

  return (
    <article className="mx-auto max-w-[1440px] px-5 pb-24 pt-28 sm:px-8 lg:px-12 lg:pt-32">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}>
        <Link
          href="/#projects"
          className="group inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
          All projects
        </Link>
      </motion.div>

      <header className="mt-10">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05, ease }}
          className="text-xs uppercase tracking-[0.18em] text-muted-foreground"
        >
          <span className="text-accent-ink">Case study</span> — {project.subtitle}
        </motion.p>
        <h1 className="mt-4 overflow-hidden font-display text-[clamp(3.5rem,16vw,14rem)] font-medium uppercase leading-[0.85] tracking-[-0.05em]">
          <motion.span
            className="block"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease }}
          >
            {project.title}
          </motion.span>
        </h1>
        <p className="mt-4 text-sm uppercase tracking-[0.18em] text-muted-foreground">{project.chapter}</p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease }}
          className="mt-10 grid gap-10 border-t border-border pt-6 md:grid-cols-12"
        >
          <div className="grid gap-4 text-pretty text-lg leading-relaxed text-foreground/90 md:col-span-6">
            {project.longDescription.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <dl className="grid grid-cols-2 gap-6 md:col-span-5 md:col-start-8">
            {meta.map((item) => (
              <div key={item.label}>
                <dt className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{item.label}</dt>
                <dd className="mt-1 text-sm">{item.value}</dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <div className="mt-8 flex flex-wrap gap-3">
          <ProjectLinks project={project} variant="buttons" />
        </div>
      </header>

      <motion.div
        ref={coverRef}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.45, ease }}
        className="relative mt-16 aspect-[16/10] overflow-hidden rounded-md bg-secondary"
      >
        <motion.div style={{ y }} className="absolute inset-[-6%]">
          <ProjectImage
            src={project.thumbnail.src}
            alt={project.thumbnail.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
      </motion.div>

      <div className="mt-24 flex flex-col gap-20 md:mt-32">
        <Block index="01" title="Overview">
          <div className="grid gap-4 text-pretty font-display text-2xl leading-snug tracking-tight sm:text-3xl">
            {project.overview.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Block>

        <Block index="02" title="Objectives">
          <ol className="grid gap-4">
            {project.objectives.map((item, i) => (
              <li key={item} className="flex gap-5 border-b border-border pb-4 text-lg">
                <span className="text-sm tabular-nums text-accent-ink">{String(i + 1).padStart(2, '0')}</span>
                {item}
              </li>
            ))}
          </ol>
        </Block>

        <Block index="03" title="Design approach">
          <div className="grid max-w-2xl gap-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            {project.designApproach.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Block>

        <Block index="04" title="Key features">
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {project.features.map((feature) => (
              <li key={feature} className="flex items-center gap-3 border-b border-border py-4">
                <span className="size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">{project.disclaimer}</p>
        </Block>

        <Block index="05" title="Technologies">
          <ul className="grid gap-4">
            {project.technologyDetails.map((technology) => (
              <li key={technology.name} className="border-b border-border pb-4">
                <p className="font-medium">{technology.name}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{technology.description}</p>
              </li>
            ))}
          </ul>
        </Block>

      </div>

      <section aria-label="Project gallery" className="mt-24 grid gap-6 md:mt-32 md:grid-cols-2">
        {project.gallery.map((image, i) => (
          <Reveal key={image.src + i} delay={i * 0.08} className={i % 2 === 1 ? 'md:mt-24' : undefined}>
            <figure>
              <div className="relative aspect-[16/10] overflow-hidden rounded-md bg-secondary">
                <ProjectImage src={image.src} alt={image.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              </div>
              <figcaption className="mt-3 text-sm text-muted-foreground">{image.alt}</figcaption>
            </figure>
          </Reveal>
        ))}
      </section>

      <div className="mt-24 md:mt-32">
        <Block index="06" title="Challenges & solutions">
          <div className="grid gap-8">
            {project.challenges.map((challenge, i) => (
              <div key={challenge} className="grid gap-4 border-b border-border pb-8 sm:grid-cols-2">
                <div>
                  <Label>Challenge</Label>
                  <p className="mt-2 text-pretty">{challenge}</p>
                </div>
                <div>
                  <Label>
                    <span className="text-accent-ink">Solution</span>
                  </Label>
                  <p className="mt-2 text-pretty text-muted-foreground">{project.solutions[i]}</p>
                </div>
              </div>
            ))}
          </div>
        </Block>
      </div>

      <div className="mt-24 md:mt-32">
        <Block index="07" title="Final Result">
          <p className="max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            {project.finalResult}
          </p>
        </Block>
      </div>

      {nextProject.slug !== project.slug ? (
        <Link
          href={`/projects/${nextProject.slug}`}
          className="group mt-24 block border-t border-border-strong pt-8 md:mt-32"
        >
          <Label>Next project</Label>
          <div className="mt-4 flex items-end justify-between gap-6">
            <span className="font-display text-[clamp(3rem,12vw,10rem)] font-medium uppercase leading-[0.85] tracking-[-0.05em] transition-colors duration-500 group-hover:text-accent-ink">
              {nextProject.title}
            </span>
            <span className="mb-2 grid size-14 shrink-0 place-items-center rounded-full border border-border-strong transition-all duration-500 group-hover:rotate-45 group-hover:border-transparent group-hover:bg-accent group-hover:text-accent-foreground sm:size-20">
              <ArrowUpRight className="size-6" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">{nextProject.subtitle}</p>
        </Link>
      ) : null}
    </article>
  )
}
