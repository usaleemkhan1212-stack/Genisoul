import { MapPin } from 'lucide-react'
import { Container, Eyebrow, Heading, Button, Photo, RotatingWord } from '@/components/ui'
import { photos } from '@/content/images'
import { routes, site } from '@/content/site'

const heroWords = ['People', 'Children', 'Parents', 'Families', 'Individuals']

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-ivory texture-grain">
      {/* Organic sage shape behind the image */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-10%] top-[10%] hidden h-[42rem] w-[42rem] rounded-[48%_52%_41%_59%/55%_43%_57%_45%] bg-sage-pale lg:block"
      />
      <Container size="wide" className="relative">
        <div className="grid items-center gap-12 py-12 sm:py-16 lg:min-h-[calc(100vh-84px)] lg:grid-cols-12 lg:gap-8 lg:py-10">
          <div className="lg:col-span-6 xl:col-span-6">
            <Eyebrow className="reveal mb-7">Psychology · Wellbeing · Human Development</Eyebrow>
            <Heading as={1} size="display" id="hero-title" className="reveal reveal-delay-1 max-w-[24ch]">
              <span className="sr-only">Helping people, children, parents and families live their best lives.</span>
              <span aria-hidden>
                <span className="sm:whitespace-nowrap">
                  Helping <br className="sm:hidden" />
                  <RotatingWord words={heroWords} className="text-terracotta-deep" />
                </span>{' '}
                <br className="hidden sm:block" />
                Live Their Best Lives.
              </span>
            </Heading>
            <p className="reveal reveal-delay-2 mt-8 max-w-xl text-lede text-charcoal/80">
              We believe everyone deserves the opportunity to grow, thrive and reach their full potential. Through psychology, wellbeing and human development, we're here to help individuals and families build healthier, more fulfilling lives.
            </p>
            <div className="reveal reveal-delay-3 mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button to={routes.services} size="lg" arrow>
                Explore Our Services
              </Button>
              <Button to={routes.enquiry} variant="secondary" size="lg">
                Book a Consultation
              </Button>
            </div>
            <p className="reveal reveal-delay-3 mt-10 inline-flex items-center gap-2 text-[0.9rem] text-stone">
              <MapPin aria-hidden className="h-4 w-4 text-terracotta" />
              {site.location.line}
            </p>
          </div>

          <div className="relative lg:col-span-6 lg:pl-8 xl:pl-16">
            <div className="reveal reveal-delay-1 relative">
              <Photo
                photo={photos.hero}
                frame="organic"
                priority
                aspect="aspect-[4/5] sm:aspect-[5/5] lg:aspect-[4/5]"
                sizes="(min-width:1024px) 48vw, 100vw"
                className="max-h-[78vh] shadow-[0_40px_80px_-40px_rgba(36,75,67,0.45)]"
              />
              {/* Editorial caption chip */}
              <figure className="absolute -bottom-6 left-4 max-w-[16rem] border border-line bg-ivory px-5 py-4 shadow-[0_20px_50px_-24px_rgba(36,75,67,0.35)] sm:left-8 lg:-left-10">
                <figcaption className="font-serif text-lg leading-snug text-forest">
                  Nurturing Minds.<br />Empowering Lives.
                </figcaption>
                <p className="mt-2 text-[0.72rem] uppercase tracking-[0.18em] text-terracotta-deep">Our promise</p>
              </figure>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
