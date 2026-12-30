import { Container, Section, Eyebrow, Heading, Button } from '@/components/ui'
import { PortraitPlaceholder } from '@/components/PortraitPlaceholder'
import { founder } from '@/content/founder'
import { routes } from '@/content/site'

export function FounderIntro() {
  return (
    <Section tone="ivory" aria-labelledby="founder-title">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5 lg:col-start-1">
            <PortraitPlaceholder name={founder.name} role={founder.role} portrait={founder.portrait} className="reveal mx-auto max-w-sm lg:max-w-none" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Eyebrow className="reveal mb-6">The founder</Eyebrow>
            <Heading as={2} size="h1" id="founder-title" className="reveal reveal-delay-1">
              Founded With Purpose.<br />Led With Care.
            </Heading>
            <p className="reveal reveal-delay-2 mt-8 max-w-xl text-lede text-charcoal/80">{founder.intro}</p>
            <dl className="reveal reveal-delay-2 mt-8 grid grid-cols-2 gap-6 border-t border-line pt-6 text-[0.92rem]">
              <div>
                <dt className="text-[0.72rem] uppercase tracking-[0.16em] text-stone">Founder</dt>
                <dd className="mt-1 font-medium text-forest">{founder.name}</dd>
              </div>
              <div>
                <dt className="text-[0.72rem] uppercase tracking-[0.16em] text-stone">Role</dt>
                <dd className="mt-1 font-medium text-forest">{founder.role}</dd>
              </div>
            </dl>
            <div className="reveal reveal-delay-3 mt-10">
              <Button to={routes.about} variant="secondary" size="lg" arrow>
                Discover Our Story
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
