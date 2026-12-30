import { Container, Section, SectionHeader } from '@/components/ui'
import { pillars } from '@/content/pillars'
import { cn } from '@/utils/cn'

export function Pillars() {
  return (
    <Section tone="ivory" aria-labelledby="pillars-title">
      <Container>
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader eyebrow="The foundation" title="Four Pillars. One Purpose." titleId="pillars-title" />
          <p className="reveal reveal-delay-1 max-w-sm text-[0.98rem] leading-relaxed text-charcoal/75 lg:pb-2">
            Everything we do — from professional care to future learning and products — is built on four foundations.
          </p>
        </div>

        <ol className="mt-16 grid gap-px border-y border-line bg-line sm:grid-cols-2 lg:grid-cols-4 lg:border-x">
          {pillars.map((p, i) => {
            const Icon = p.icon
            return (
              <li
                key={p.id}
                className={cn(
                  'reveal group relative flex flex-col bg-ivory px-7 py-10 transition-colors duration-500 ease-editorial hover:bg-cream lg:min-h-[26rem] lg:px-8 lg:py-12',
                  i === 1 && 'reveal-delay-1',
                  i === 2 && 'reveal-delay-2',
                  i === 3 && 'reveal-delay-3',
                )}
              >
                <div className="flex items-start justify-between">
                  <span className="font-serif text-4xl text-sage transition-colors duration-500 group-hover:text-terracotta">{p.numeral}</span>
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-sage/60 text-forest transition-[border-color,background-color] duration-500 group-hover:border-forest group-hover:bg-forest group-hover:text-ivory">
                    <Icon aria-hidden className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                </div>
                <h3 className="mt-14 font-serif text-h3 text-forest lg:mt-auto">{p.name}</h3>
                <p className="mt-2 text-[0.78rem] font-medium uppercase tracking-[0.14em] text-terracotta-deep">{p.strap}</p>
                <p className="mt-5 text-[0.95rem] leading-relaxed text-charcoal/80">{p.description}</p>
              </li>
            )
          })}
        </ol>
      </Container>
    </Section>
  )
}
