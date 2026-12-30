import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Container, Section, PageHero, Photo, CtaBand, AvailabilityBadge } from '@/components/ui'
import { useSeo } from '@/hooks/useSeo'
import { services } from '@/content/services'
import { photos } from '@/content/images'
import { cn } from '@/utils/cn'

export function ServicesIndexPage() {
  useSeo({
    title: 'Our Services',
    description:
      'Psychology and counselling, child development, parent and family wellbeing and online psychology sessions. Professional support in Lahore and online across Pakistan.',
  })
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Here for Every Stage of Life."
        lede="Professional, compassionate support for children, parents, individuals and families — in Lahore and online across Pakistan. Every service begins with listening and is shaped by professional assessment."
      />
      <Section tone="ivory">
        <Container>
          <ul className="divide-y divide-line border-y border-line">
            {services.map((s, i) => (
              <li key={s.slug} className="reveal">
                <Link to={s.href} className="group grid gap-8 py-12 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-16">
                  <div className={cn('lg:col-span-5', i % 2 === 1 && 'lg:order-2')}>
                    <Photo
                      photo={photos[s.photo]}
                      frame={i % 2 === 0 ? 'organic' : 'organic-alt'}
                      aspect="aspect-[5/4]"
                      sizes="(min-width:1024px) 40vw, 100vw"
                      imgClassName="transition-transform duration-[1200ms] ease-editorial group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className={cn('lg:col-span-7', i % 2 === 1 ? 'lg:order-1 lg:pr-8' : 'lg:pl-8')}>
                    <div className="flex items-center gap-4">
                      <span className="font-serif text-3xl text-sage">0{i + 1}</span>
                      <span className="text-[0.72rem] font-medium uppercase tracking-[0.18em] text-terracotta-deep">{s.eyebrow}</span>
                    </div>
                    <h2 className="mt-4 font-serif text-h2 text-forest transition-colors group-hover:text-forest-soft">{s.name}</h2>
                    <p className="mt-5 max-w-xl text-[1.02rem] leading-relaxed text-charcoal/80">{s.summary}</p>
                    <div className="mt-7 flex items-center gap-5">
                      <AvailabilityBadge status={s.availability} />
                      <span className="inline-flex items-center gap-2 text-[0.9rem] font-medium text-forest">
                        Learn more <ArrowUpRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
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
