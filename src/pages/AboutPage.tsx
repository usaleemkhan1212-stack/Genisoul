import { Container, Section, SectionHeader, PageHero, Photo, Eyebrow, Heading, CtaBand, Button } from '@/components/ui'
import { PortraitPlaceholder } from '@/components/PortraitPlaceholder'
import { useSeo } from '@/hooks/useSeo'
import { photos } from '@/content/images'
import { pillars } from '@/content/pillars'
import { founder } from '@/content/founder'
import { divisions, routes, site } from '@/content/site'
import { cn } from '@/utils/cn'

function CredentialList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="border-t border-line pt-5">
      <h3 className="font-sans text-[0.72rem] font-medium uppercase tracking-[0.18em] text-stone">{title}</h3>
      {items.length > 0 ? (
        <ul className="mt-3 space-y-2 text-[0.95rem] text-charcoal/85">
          {items.map((it) => (
            <li key={it}>{it}</li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-[0.92rem] italic text-stone">To be confirmed by {founder.name}.</p>
      )}
    </div>
  )
}

export function AboutPage() {
  useSeo({
    title: 'About Genisoul',
    description:
      'Genisoul is a human development and wellbeing company founded in Lahore by Amina Malik. Learn about our purpose, our four pillars and the future we are building.',
  })

  return (
    <>
      <PageHero
        eyebrow="About Genisoul"
        title="A Company Built Around Human Development."
        lede="Genisoul began with psychology and mental wellbeing — and with a conviction that people deserve more than a single kind of support. We are building a human development and wellbeing company for individuals, children and families."
        photo={photos.familyField}
      />

      {/* Purpose */}
      <Section tone="ivory" aria-labelledby="purpose-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-5">
              <SectionHeader eyebrow="Our purpose" title={site.purpose} titleId="purpose-title" />
            </div>
            <div className="reveal reveal-delay-1 space-y-5 text-[1.05rem] leading-relaxed text-charcoal/80 lg:col-span-7 lg:pt-14">
              <p>
                We believe everyone deserves the opportunity to grow, thrive and reach their full potential. That belief shapes everything Genisoul does — from a first counselling conversation to the way we think about the programmes and products we hope to build.
              </p>
              <p>
                Our foundation is psychology and mental wellbeing. Our ambition is wider: professional care, education, developmental programmes, meaningful experiences and innovative products that help people live their best lives.
              </p>
              <p className="font-serif text-2xl text-forest">{site.tagline}</p>
            </div>
          </div>
        </Container>
      </Section>

      {/* Pillars narrative */}
      <Section tone="cream" aria-labelledby="about-pillars-title" grain>
        <Container>
          <SectionHeader eyebrow="Four pillars" title="The Foundations of Everything We Do." titleId="about-pillars-title" align="center" />
          <div className="mt-16 grid gap-10 md:grid-cols-2">
            {pillars.map((p, i) => {
              const Icon = p.icon
              return (
                <div key={p.id} className={cn('reveal flex gap-6', i % 2 === 1 && 'reveal-delay-1')}>
                  <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-forest text-ivory">
                    <Icon aria-hidden className="h-6 w-6" strokeWidth={1.5} />
                  </span>
                  <div>
                    <h3 className="font-serif text-h3 text-forest">{p.name}</h3>
                    <p className="mt-1 text-[0.78rem] font-medium uppercase tracking-[0.14em] text-terracotta-deep">{p.strap}</p>
                    <p className="mt-4 text-[0.98rem] leading-relaxed text-charcoal/80">{p.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </Container>
      </Section>

      {/* Founder */}
      <Section tone="ivory" aria-labelledby="about-founder-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <PortraitPlaceholder name={founder.name} role={founder.role} portrait={founder.portrait} className="reveal mx-auto max-w-sm lg:max-w-none" />
            </div>
            <div className="lg:col-span-7 lg:pl-6">
              <Eyebrow className="reveal mb-6">Founder & clinical lead</Eyebrow>
              <Heading as={2} size="h1" id="about-founder-title" className="reveal reveal-delay-1">
                {founder.name}
              </Heading>
              <div className="reveal reveal-delay-2 mt-8 space-y-5 text-[1.05rem] leading-relaxed text-charcoal/80">
                <p>{founder.intro}</p>
                {founder.story.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
              <div className="reveal reveal-delay-3 mt-10 grid gap-6 sm:grid-cols-2">
                <CredentialList title="Qualifications" items={founder.qualifications} />
                <CredentialList title="Experience" items={founder.experience} />
                <CredentialList title="Specialisations" items={founder.specialisations} />
                <CredentialList title="Professional credentials" items={founder.credentials} />
              </div>
              <p className="reveal reveal-delay-3 mt-8 text-[0.95rem] text-charcoal/80">
                Contact {founder.name.split(' ')[0]} directly:{' '}
                <a href={`mailto:${founder.email}`} className="font-medium text-forest underline underline-offset-4 decoration-sage hover:decoration-forest">{founder.email}</a>
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* Where we're going */}
      <Section tone="forest" aria-labelledby="future-title" grain>
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeader
                tone="ivory"
                eyebrow="Looking ahead"
                title="Growing With Purpose."
                titleId="future-title"
                lede="Genisoul is designed to grow into a family of divisions, each serving a different part of life. Today, our clinical and child development work lays the foundation."
              />
              <Photo photo={photos.road} frame="organic-b" aspect="aspect-[4/3]" className="reveal reveal-delay-2 mt-12 hidden max-w-sm lg:block" sizes="30vw" />
            </div>
            <ul className="divide-y divide-ivory/10 border-y border-ivory/10 lg:col-span-7">
              {divisions.map((d, i) => (
                <li key={d.name} className={cn('reveal grid gap-3 py-7 sm:grid-cols-[1fr_auto] sm:items-start sm:gap-8', i > 0 && 'reveal-delay-1')}>
                  <div>
                    <h3 className="font-serif text-2xl text-ivory">{d.name}</h3>
                    <p className="mt-2 max-w-md text-[0.95rem] text-ivory/70">{d.summary}</p>
                  </div>
                  <span
                    className={cn(
                      'inline-flex w-fit rounded-full border px-3 py-1 text-[0.68rem] font-medium uppercase tracking-[0.14em]',
                      d.status === 'foundation' ? 'border-sage text-sage-light' : 'border-ivory/20 text-ivory/50',
                    )}
                  >
                    {d.status === 'foundation' ? 'Foundation' : 'Planned'}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <p className="reveal mt-10 max-w-2xl text-[0.85rem] text-ivory/50">
            Planned divisions are a statement of direction, not of services currently offered. We will only announce what is genuinely available.
          </p>
        </Container>
      </Section>

      {/* Location */}
      <Section tone="ivory" compact aria-labelledby="location-title">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Eyebrow className="reveal mb-5">Where we are</Eyebrow>
              <Heading as={2} size="h2" id="location-title" className="reveal reveal-delay-1">
                Rooted in Lahore. Reaching Across Pakistan.
              </Heading>
              <p className="reveal reveal-delay-2 mt-6 max-w-xl text-[1.02rem] leading-relaxed text-charcoal/80">
                Genisoul is based in Lahore, with online consultations extending our reach to individuals and families across the country.
              </p>
              <div className="reveal reveal-delay-3 mt-8 flex flex-wrap gap-4">
                <Button to={routes.contact} variant="secondary" arrow>Contact us</Button>
                <Button to={routes.online} variant="ghost" arrow>About online sessions</Button>
              </div>
            </div>
            <div className="lg:col-span-6">
              <Photo photo={photos.childrenGroup} frame="organic" aspect="aspect-[16/10]" className="reveal reveal-delay-1" sizes="(min-width:1024px) 48vw, 100vw" />
            </div>
          </div>
        </Container>
      </Section>

      <CtaBand />
    </>
  )
}
