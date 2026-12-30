import { Container, Eyebrow, Heading, Button, Photo } from '@/components/ui'
import { photos } from '@/content/images'
import { routes } from '@/content/site'

export function ChildDevelopmentFeature() {
  return (
    <section aria-labelledby="child-title" className="relative bg-forest text-ivory texture-grain">
      <div className="grid lg:grid-cols-2">
        <div className="relative min-h-[22rem] sm:min-h-[28rem] lg:min-h-0">
          <Photo
            photo={photos.childFeature}
            frame="none"
            aspect="aspect-auto"
            className="absolute inset-0 h-full"
            sizes="(min-width:1024px) 50vw, 100vw"
          />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-forest/40 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-forest/30" />
        </div>
        <div className="flex items-center py-section">
          <Container className="lg:px-16 xl:px-24">
            <Eyebrow tone="ivory" className="reveal mb-6">Child development</Eyebrow>
            <Heading as={2} size="h1" tone="ivory" id="child-title" className="reveal reveal-delay-1 max-w-[14ch]">
              Small Steps Today. Greater Possibilities Tomorrow.
            </Heading>
            <div className="reveal reveal-delay-2 mt-8 max-w-xl space-y-5 text-[1.05rem] leading-relaxed text-ivory/80">
              <p>
                Childhood is where so much begins. Genisoul is committed to supporting children's emotional, cognitive and social development — understanding each child as an individual, with their own strengths, pace and way of seeing the world.
              </p>
              <p>
                And because no child grows alone, we walk alongside parents throughout that journey: listening, guiding and helping families nurture growth with confidence and care.
              </p>
            </div>
            <div className="reveal reveal-delay-3 mt-10">
              <Button to={routes.childDevelopment} variant="inverse" size="lg" arrow>
                Discover Child Development
              </Button>
            </div>
          </Container>
        </div>
      </div>
    </section>
  )
}
