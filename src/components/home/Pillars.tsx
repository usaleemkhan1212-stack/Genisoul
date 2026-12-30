import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Container, Section, SectionHeader } from '@/components/ui'
import { pillars } from '@/content/pillars'
import { routes } from '@/content/site'
import { cn } from '@/utils/cn'

/** Where each pillar lives on the site, so every card leads somewhere real. */
const pillarLinks: Record<string, { label: string; to: string }> = {
  mind: { label: 'Psychology & Counselling', to: routes.psychology },
  growth: { label: 'Child Development', to: routes.childDevelopment },
  connection: { label: 'Parent & Family Wellbeing', to: routes.family },
  potential: { label: 'Upcoming programmes', to: routes.programmes },
}

/** Each pillar gets its own palette so the row reads as four warm, distinct ideas. */
const palettes: Record<string, { card: string; chip: string; numeral: string; strap: string; text: string; link: string; title: string }> = {
  mind: {
    card: 'bg-forest text-ivory',
    chip: 'bg-ivory text-forest',
    numeral: 'text-ivory/10',
    strap: 'text-sage-light',
    text: 'text-ivory/80',
    link: 'text-ivory hover:text-sage-light',
    title: 'text-ivory',
  },
  growth: {
    card: 'bg-sage-pale text-charcoal',
    chip: 'bg-forest text-ivory',
    numeral: 'text-forest/10',
    strap: 'text-forest',
    text: 'text-charcoal/80',
    link: 'text-forest hover:text-terracotta-deep',
    title: 'text-forest',
  },
  connection: {
    card: 'bg-terracotta text-white',
    chip: 'bg-ivory text-terracotta-deep',
    numeral: 'text-white/15',
    strap: 'text-ivory/85',
    text: 'text-white/90',
    link: 'text-white hover:text-ivory/80',
    title: 'text-white',
  },
  potential: {
    card: 'bg-cream text-charcoal',
    chip: 'bg-terracotta text-white',
    numeral: 'text-terracotta/15',
    strap: 'text-terracotta-deep',
    text: 'text-charcoal/80',
    link: 'text-forest hover:text-terracotta-deep',
    title: 'text-forest',
  },
}

export function Pillars() {
  return (
    <Section tone="ivory" aria-labelledby="pillars-title" className="overflow-hidden">
      <Container>
        <SectionHeader
          eyebrow="The foundation"
          title="Four Pillars. One Purpose."
          titleId="pillars-title"
          align="center"
          lede="Everything we do — from professional care to future learning and products — is built on four foundations. Each one is a doorway into the work."
        />

        <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-6">
          {pillars.map((p, i) => {
            const Icon = p.icon
            const pal = palettes[p.id]
            const link = pillarLinks[p.id]
            return (
              <li
                key={p.id}
                className={cn(
                  'reveal group relative flex min-h-[22rem] flex-col overflow-hidden rounded-[1.75rem] p-7 transition-[transform,box-shadow] duration-500 ease-editorial hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(36,75,67,0.45)] sm:min-h-[24rem] lg:min-h-[27rem] lg:p-8',
                  pal.card,
                  i === 1 && 'reveal-delay-1 lg:translate-y-8 lg:hover:translate-y-6',
                  i === 2 && 'reveal-delay-2',
                  i === 3 && 'reveal-delay-3 lg:translate-y-8 lg:hover:translate-y-6',
                )}
              >
                {/* Watermark numeral */}
                <span
                  aria-hidden
                  className={cn(
                    'pointer-events-none absolute -right-3 -top-6 select-none font-serif text-[9rem] leading-none transition-transform duration-700 ease-editorial group-hover:-translate-y-1 group-hover:rotate-[-4deg] lg:text-[10rem]',
                    pal.numeral,
                  )}
                >
                  {p.numeral}
                </span>

                <span
                  className={cn(
                    'relative inline-flex h-14 w-14 items-center justify-center rounded-full shadow-sm transition-transform duration-500 ease-editorial group-hover:rotate-[8deg] group-hover:scale-105',
                    pal.chip,
                  )}
                >
                  <Icon aria-hidden className="h-6 w-6" strokeWidth={1.5} />
                </span>

                <div className="relative mt-auto pt-10">
                  <span className={cn('block text-[0.68rem] font-medium uppercase tracking-[0.18em]', pal.strap)}>
                    Pillar {p.numeral}
                  </span>
                  <h3 className={cn('mt-2 font-serif text-[2.1rem] leading-none lg:text-[2.4rem]', pal.title)}>{p.name}</h3>
                  <p className={cn('mt-3 text-[0.8rem] font-medium leading-snug', pal.strap)}>{p.strap}</p>
                  <p className={cn('mt-4 text-[0.95rem] leading-relaxed', pal.text)}>{p.description}</p>
                  <Link
                    to={link.to}
                    className={cn(
                      'mt-6 inline-flex items-center gap-1.5 text-[0.82rem] font-medium underline-offset-4 transition-colors hover:underline',
                      pal.link,
                    )}
                  >
                    {link.label}
                    <ArrowUpRight aria-hidden className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </li>
            )
          })}
        </ol>
      </Container>
    </Section>
  )
}
