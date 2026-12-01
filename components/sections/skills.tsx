import { Reveal } from '@/components/reveal'
import { SectionHeader } from '@/components/section-header'

const groups = [
  {
    number: '01',
    title: 'Frontend',
    items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'TypeScript', 'Tailwind CSS'],
  },
  {
    number: '02',
    title: 'Tools',
    items: ['Git', 'GitHub', 'VS Code', 'Vite', 'Figma'],
  },
  {
    number: '03',
    title: 'Beyond the code',
    items: [
      'Responsive Web Design',
      'UI/UX Fundamentals',
      'API Integration',
      'Component Architecture',
      'AI-assisted Development',
    ],
  },
]

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 md:py-36 lg:px-12"
    >
      <SectionHeader
        index="03"
        label="Skills & tools"
        id="skills-title"
        title={<>The toolkit</>}
        aside="The technologies and practices I use to take an idea from first sketch to a fast, polished product."
      />

      <div className="mt-14 grid gap-px overflow-hidden rounded-md border border-border bg-border md:mt-20 md:grid-cols-3">
        {groups.map((group, gi) => (
          <Reveal key={group.title} delay={gi * 0.08} className="bg-background p-6 sm:p-8">
            <h3 className="flex items-baseline gap-3 text-xs uppercase tracking-[0.18em] text-muted-foreground">
              <span className="text-accent-ink">{group.number}</span>
              {group.title}
            </h3>
            <ul className="mt-8">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="group flex items-center justify-between border-b border-border py-3 last:border-b-0"
                >
                  <span className="font-display text-2xl font-medium tracking-tight transition-transform duration-300 group-hover:translate-x-2 sm:text-[1.7rem]">
                    {item}
                  </span>
                  <span
                    className="size-2 scale-0 rounded-full bg-accent transition-transform duration-300 group-hover:scale-100"
                    aria-hidden="true"
                  />
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
