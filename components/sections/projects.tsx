'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ProjectCard } from '@/components/projects/project-card'
import { SectionHeader } from '@/components/section-header'
import { projects } from '@/lib/projects'

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="bg-secondary py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="02"
          label="Selected work"
          id="projects-title"
          title={<>Selected projects</>}
          aside="A selected case study exploring e-commerce, visual design, and the details behind the experience."
        />

        <motion.ul layout className="mt-14 grid gap-x-8 gap-y-16 md:mt-20 md:grid-cols-12 md:gap-y-20">
          <AnimatePresence mode="popLayout" initial={false}>
            {projects.map((project, i) => (
              <motion.li
                key={project.id}
                layout
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="md:col-span-7"
              >
                <ProjectCard project={project} index={i} priority={i < 2} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  )
}
