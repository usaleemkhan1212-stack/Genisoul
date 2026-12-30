import { Link, Navigate, useParams } from 'react-router-dom'
import { Check } from 'lucide-react'
import { Container, Section, PageHero, Photo, CtaBand, AvailabilityBadge, SectionHeader, Accordion, Button } from '@/components/ui'
import { useSeo } from '@/hooks/useSeo'
import { services, getService } from '@/content/services'
import { photos } from '@/content/images'
import { routes } from '@/content/site'
import { cn } from '@/utils/cn'

export function ServicePage() {
  const { slug = '' } = useParams()
  const service = getService(slug)

  useSeo({
    title: service ? service.name : 'Service',
    description: service ? service.summary : '',
  })

  if (!service) return <Navigate to={routes.services} replace />

  const others = services.filter((s) => s.slug !== service.slug)

  return (
    <>
      <PageHero eyebrow={`${service.eyebrow} · ${service.name}`} title={service.headline} lede={service.intro} photo={photos[service.photo]}>
        <div className="flex flex-wrap items-center gap-5">
          <Button to={routes.enquiry} size="lg" arrow>Book a Consultation</Button>
          <AvailabilityBadge status={service.availability} />
        </div>
      </PageHero>

      {/* Who it's for + areas */}
      <Section tone="ivory" aria-labelledby="who-title">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-5">
              <SectionHeader eyebrow="Who this is for" title="Support Shaped Around You." titleId="who-title" />
              <ul className="reveal reveal-delay-1 mt-10 space-y-4">
                {service.whoFor.map((w) => (
                  <li key={w} className="flex gap-4 text-[1rem] leading-relaxed text-charcoal/85">
                    <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sage-pale text-forest">
                      <Check aria-hidden className="h-3 w-3" strokeWidth={2.5} />
                    </span>
                    {w}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-7">
              <h3 className="reveal font-sans text-[0.72rem] font-medium uppercase tracking-[0.18em] text-stone">Areas of support</h3>
              <dl className="mt-6 grid gap-px border border-line bg-line sm:grid-cols-2">
                {service.areas.map((a, i) => (
                  <div key={a.title} className={cn('reveal bg-ivory p-7', i % 2 === 1 && 'reveal-delay-1')}>
                    <dt className="font-serif text-xl text-forest">{a.title}</dt>
                    <dd className="mt-3 text-[0.95rem] leading-relaxed text-charcoal/80">{a.description}</dd>
                  </div>
                ))}
              </dl>
              {service.note && (
                <p className="reveal mt-8 border-l-2 border-terracotta pl-5 text-[0.95rem] leading-relaxed text-charcoal/80">{service.note}</p>
              )}
            </div>
          </div>
        </Container>
      </Section>

      {/* How it works */}
      <Section tone="cream" aria-labelledby="how-title" grain>
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Photo photo={photos[service.secondaryPhoto]} frame="arch" aspect="aspect-[4/5]" className="reveal mx-auto max-w-sm lg:max-w-none" sizes="(min-width:1024px) 38vw, 90vw" />
            </div>
            <div className="lg:col-span-7 lg:pl-6">
              <SectionHeader eyebrow="How it works" title="A Clear, Unhurried Beginning." titleId="how-title" />
              <ol className="mt-10 space-y-8">
                {service.howItWorks.map((step, i) => (
                  <li key={step} className={cn('reveal flex gap-6', i > 0 && `reveal-delay-${i}`)}>
                    <span className="font-serif text-3xl text-terracotta">0{i + 1}</span>
                    <p className="pt-1.5 text-[1.02rem] leading-relaxed text-charcoal/85">{step}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </Section>

      {/* FAQ */}
      <Section tone="ivory" aria-labelledby="faq-title">
        <Container size="narrow">
          <SectionHeader eyebrow="Common questions" title="Before You Enquire." titleId="faq-title" />
          <div className="reveal reveal-delay-1 mt-10">
            <Accordion items={service.faq} />
          </div>
          <p className="reveal mt-8 text-[0.9rem] text-stone">
            Answers are general and do not constitute clinical advice. Every situation is assessed individually.
          </p>
        </Container>
      </Section>

      {/* Other services */}
      <Section tone="white" compact aria-labelledby="other-title">
        <Container>
          <h2 id="other-title" className="reveal font-sans text-[0.72rem] font-medium uppercase tracking-[0.18em] text-stone">Other services</h2>
          <ul className="mt-6 grid gap-6 sm:grid-cols-3">
            {others.map((o, i) => (
              <li key={o.slug} className={cn('reveal', i > 0 && `reveal-delay-${i}`)}>
                <Link to={o.href} className="group block border-t border-line pt-5">
                  <span className="text-[0.7rem] uppercase tracking-[0.16em] text-terracotta-deep">{o.eyebrow}</span>
                  <span className="mt-2 block font-serif text-xl text-forest transition-colors group-hover:text-forest-soft">{o.name}</span>
                  <span className="mt-2 block text-[0.9rem] text-charcoal/70">{o.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <CtaBand />
    </>
  )
}
