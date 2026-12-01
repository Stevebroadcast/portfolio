import { Reveal } from '@/components/reveal'
import { SectionHeader } from '@/components/section-header'

const principles = [
  {
    title: 'Approach',
    body: 'I start with the people who will use a product, then work back to the interface. Clear structure first, visual polish second, and motion only where it helps.',
  },
  {
    title: 'Design & UX',
    body: 'I care about the details between design and code — spacing, typography, states, and the small interactions that make an interface feel considered.',
  },
  {
    title: 'Philosophy',
    body: 'Fast, accessible, and maintainable by default. I write reusable components and keep code readable so projects stay easy to grow.',
  },
]

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 md:py-36 lg:px-12"
    >
      <SectionHeader index="01" label="About me" id="about-title" title={<>More than just code.</>} />

      <div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-12">
        <div className="flex flex-col gap-14 md:col-span-10 md:col-start-2">
          <Reveal>
            <p className="text-pretty font-display text-2xl font-normal leading-snug tracking-tight sm:text-3xl lg:text-[2.6rem] lg:leading-[1.15]">
              {"I believe a great website is more than just code. It's the combination of "}
              <span className="text-muted-foreground">thoughtful design, smooth interactions,</span>
              {' and an experience that feels effortless.'}
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground">
              I focus on building digital experiences that are visually distinctive, responsive, and designed
              around the people who use them.
            </p>
          </Reveal>

          <dl className="grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-3">
            {principles.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08} className="bg-background p-6">
                <dt className="flex items-center justify-between text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  {item.title}
                  <span className="text-accent-ink">0{i + 1}</span>
                </dt>
                <dd className="mt-6 text-sm leading-relaxed text-foreground/90">{item.body}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
