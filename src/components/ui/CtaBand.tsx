import { Container } from './Container'
import { Heading } from './Heading'
import { Button } from './Button'
import { routes } from '@/content/site'

interface CtaBandProps {
  title?: string
  text?: string
  primaryLabel?: string
  primaryTo?: string
  secondaryLabel?: string
  secondaryTo?: string
}

/** Closing call-to-action used across inner pages. */
export function CtaBand({
  title = 'Your Journey Begins Here.',
  text = 'For yourself. For your children. For your family.',
  primaryLabel = 'Book a Consultation',
  primaryTo = routes.enquiry,
  secondaryLabel,
  secondaryTo,
}: CtaBandProps) {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden bg-forest py-section texture-grain">
      <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-sage/10 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-40 -left-24 h-[24rem] w-[24rem] rounded-full bg-terracotta/10 blur-3xl" />
      <Container className="relative">
        <div className="reveal mx-auto max-w-3xl text-center">
          <Heading as={2} size="h1" tone="ivory" id="cta-title">
            {title}
          </Heading>
          <p className="mt-6 font-serif text-xl text-sage-light sm:text-2xl">{text}</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button to={primaryTo} variant="inverse" size="lg" arrow>
              {primaryLabel}
            </Button>
            {secondaryLabel && secondaryTo && (
              <Button to={secondaryTo} variant="inverse-ghost" size="lg">
                {secondaryLabel}
              </Button>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}
