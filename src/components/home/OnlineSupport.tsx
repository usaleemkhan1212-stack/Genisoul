import { Video, ShieldCheck, MapPinned } from 'lucide-react'
import { Container, Section, Eyebrow, Heading, Button, Photo } from '@/components/ui'
import { photos } from '@/content/images'
import { routes } from '@/content/site'

const points = [
  { icon: MapPinned, title: 'Across Pakistan', text: 'Reaching individuals and families beyond Lahore.' },
  { icon: Video, title: 'Secure video sessions', text: 'Professional support from a private space you choose.' },
  { icon: ShieldCheck, title: 'Suitability first', text: 'Offered where professionally appropriate, with honest advice if not.' },
]

export function OnlineSupport() {
  return (
    <Section tone="sage" aria-labelledby="online-title" grain>
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <Eyebrow className="reveal mb-6">Online sessions</Eyebrow>
            <Heading as={2} size="h1" id="online-title" className="reveal reveal-delay-1">
              Support Beyond Boundaries.
            </Heading>
            <p className="reveal reveal-delay-2 mt-8 max-w-xl text-lede text-charcoal/80">
              Our vision is to make psychological support more accessible through online consultations across Pakistan — so that distance, mobility or privacy never stand between a person and the help they need. Online support is offered subject to professional suitability and applicable requirements.
            </p>
            <ul className="reveal reveal-delay-2 mt-10 grid gap-6 sm:grid-cols-3">
              {points.map((p) => (
                <li key={p.title} className="border-t border-forest/15 pt-5">
                  <p.icon aria-hidden className="h-5 w-5 text-forest" strokeWidth={1.5} />
                  <h3 className="mt-3 font-sans text-[0.98rem] font-medium text-forest">{p.title}</h3>
                  <p className="mt-1.5 text-[0.9rem] leading-relaxed text-charcoal/75">{p.text}</p>
                </li>
              ))}
            </ul>
            <div className="reveal reveal-delay-3 mt-10">
              <Button to={routes.online} size="lg" arrow>
                Explore Online Sessions
              </Button>
            </div>
          </div>
          <div className="lg:col-span-6 lg:pl-8">
            <Photo photo={photos.onlineCall} frame="organic-alt" aspect="aspect-[5/4]" className="reveal reveal-delay-1" sizes="(min-width:1024px) 45vw, 100vw" />
          </div>
        </div>
      </Container>
    </Section>
  )
}
