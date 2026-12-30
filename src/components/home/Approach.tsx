import { Container, Section, SectionHeader, Photo } from '@/components/ui'
import { approachSteps } from '@/content/approach'
import { photos } from '@/content/images'
import { cn } from '@/utils/cn'

export function Approach() {
  return (
    <Section tone="cream" aria-labelledby="approach-title" grain>
      <Container>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Our approach"
              title="Understanding Comes Before Growth."
              titleId="approach-title"
              lede="We never begin with a template. Every journey starts with listening — and the path that follows is shaped by professional assessment and your individual needs."
            />
            <Photo
              photo={photos.hands}
              frame="organic-b"
              aspect="aspect-[4/3]"
              className="reveal reveal-delay-2 mt-12 hidden max-w-sm lg:block"
              sizes="30vw"
            />
          </div>
          <ol className="lg:col-span-7">
            {approachSteps.map((s, i) => (
              <li
                key={s.step}
                className={cn(
                  'reveal grid gap-5 border-t border-line py-9 sm:grid-cols-[5rem_1fr] sm:gap-8 lg:py-11',
                  i === 1 && 'reveal-delay-1',
                  i === 2 && 'reveal-delay-2',
                  i === 3 && 'reveal-delay-3',
                  i === approachSteps.length - 1 && 'border-b',
                )}
              >
                <span className="font-serif text-4xl text-terracotta sm:text-5xl">{s.step}</span>
                <div>
                  <h3 className="font-serif text-h3 text-forest">{s.title}</h3>
                  <p className="mt-3 max-w-lg text-[1rem] leading-relaxed text-charcoal/80">{s.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  )
}
