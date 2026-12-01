import { ContactForm } from '@/components/contact/contact-form'
import { CopyEmailButton } from '@/components/contact/copy-email-button'
import { Reveal } from '@/components/reveal'
import { siteConfig } from '@/lib/site-config'

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="bg-secondary py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex items-center gap-3 border-t border-border pt-6 text-xs uppercase tracking-[0.18em] text-muted-foreground">
          <span className="text-accent-ink">(04)</span>
          <span>Contact</span>
        </div>

        <Reveal className="mt-10">
          <h2
            id="contact-title"
            className="text-balance font-display text-[clamp(2.6rem,9vw,8.5rem)] font-medium uppercase leading-[0.88] tracking-[-0.04em]"
          >
            {"Let's build"}
            <br />
            something <span className="text-accent-ink">great.</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-16 md:mt-24 md:grid-cols-12">
          <div className="flex flex-col gap-10 md:col-span-5">
            <Reveal>
              <p className="max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
                {"Have a project in mind or want to collaborate? I'd love to hear about it. Send a message or reach out directly."}
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Email</p>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <a
                  href={siteConfig.emailHref}
                  className="break-all font-display text-2xl font-medium tracking-tight underline decoration-border-strong underline-offset-8 transition-colors hover:decoration-accent sm:text-3xl"
                >
                  {siteConfig.email}
                </a>
                <CopyEmailButton email={siteConfig.email} />
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="md:col-span-7 md:col-start-6 lg:col-span-6 lg:col-start-7">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
