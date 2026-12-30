import { Container, Section, Eyebrow, Heading, Photo, TextLink } from '@/components/ui'
import { photos } from '@/content/images'
import { routes } from '@/content/site'

export function Philosophy() {
  return (
    <Section tone="cream" aria-labelledby="philosophy-title" grain>
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-20">
          <div className="order-2 lg:order-1 lg:col-span-5">
            <Photo photo={photos.philosophy} frame="arch" aspect="aspect-[4/5]" className="reveal mx-auto max-w-md lg:max-w-none" sizes="(min-width:1024px) 38vw, 90vw" />
          </div>
          <div className="order-1 lg:order-2 lg:col-span-7 lg:pl-6">
            <Eyebrow className="reveal mb-6">Our philosophy</Eyebrow>
            <Heading as={2} size="h1" id="philosophy-title" className="reveal reveal-delay-1">
              Nurturing Minds.<br />Empowering Lives.
            </Heading>
            <p className="reveal reveal-delay-2 mt-8 max-w-xl text-lede text-charcoal/80">
              Every person has a unique story, different needs and their own journey towards wellbeing. At Genisoul, we believe meaningful growth begins with understanding, compassion and the right support.
            </p>
            <blockquote className="reveal reveal-delay-3 mt-10 border-l-2 border-terracotta pl-6 font-serif text-xl italic text-forest-soft sm:text-2xl">
              A human development and wellbeing company — not simply a clinic.
            </blockquote>
            <div className="reveal reveal-delay-3 mt-10">
              <TextLink to={routes.about}>Discover our story</TextLink>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
