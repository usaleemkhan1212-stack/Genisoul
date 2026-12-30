import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Container, Section, SectionHeader, Photo } from '@/components/ui'
import { services } from '@/content/services'
import { photos } from '@/content/images'
import { cn } from '@/utils/cn'

export function ServicesOverview() {
  return (
    <Section tone="white" aria-labelledby="services-title">
      <Container>
        <SectionHeader
          eyebrow="Our services"
          title="Here for Every Stage of Life."
          titleId="services-title"
          lede="Professional support shaped around people — children, parents, individuals and families — in Lahore and online across Pakistan."
        />

        <ul className="mt-16 grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:gap-x-14">
          {services.map((s, i) => (
            <li key={s.slug} className={cn('reveal', i % 2 === 1 && 'sm:mt-16', i % 2 === 1 && 'reveal-delay-1')}>
              <Link to={s.href} className="group block">
                <Photo
                  photo={photos[s.photo]}
                  frame={i % 2 === 0 ? 'organic' : 'organic-alt'}
                  aspect="aspect-[5/4]"
                  sizes="(min-width:640px) 48vw, 100vw"
                  imgClassName="transition-transform duration-[1200ms] ease-editorial group-hover:scale-[1.04]"
                />
                <div className="mt-7 flex items-start justify-between gap-6">
                  <div>
                    <p className="text-[0.72rem] font-medium uppercase tracking-[0.18em] text-terracotta-deep">{s.eyebrow}</p>
                    <h3 className="mt-2 font-serif text-h3 text-forest transition-colors group-hover:text-forest-soft">{s.name}</h3>
                    <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-charcoal/80">{s.summary}</p>
                  </div>
                  <span className="mt-8 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line text-forest transition-[background-color,border-color,color] duration-300 group-hover:border-forest group-hover:bg-forest group-hover:text-ivory">
                    <ArrowUpRight aria-hidden className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>

      </Container>
    </Section>
  )
}
