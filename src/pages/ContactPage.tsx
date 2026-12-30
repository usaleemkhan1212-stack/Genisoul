import { useSearchParams } from 'react-router-dom'
import { Mail, Phone, MapPin, Clock, CalendarCheck } from 'lucide-react'
import { Container, Section, PageHero, Photo, Button, Eyebrow, Heading, SocialIcon } from '@/components/ui'
import { useSeo } from '@/hooks/useSeo'
import { photos } from '@/content/images'
import { routes, site } from '@/content/site'

function Detail({ icon: Icon, label, value, href }: { icon: typeof Mail; label: string; value: string; href?: string }) {
  return (
    <div className="flex gap-4 border-t border-line py-6">
      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sage-pale text-forest">
        <Icon aria-hidden className="h-5 w-5" strokeWidth={1.5} />
      </span>
      <div>
        <p className="text-[0.72rem] font-medium uppercase tracking-[0.16em] text-stone">{label}</p>
        {value ? (
          <p className="mt-1 text-[1rem] text-charcoal">
            {href ? <a href={href} className="underline-offset-4 hover:text-forest hover:underline">{value}</a> : value}
          </p>
        ) : null}
      </div>
    </div>
  )
}

export function ContactPage() {
  useSeo({
    title: 'Contact',
    description: 'Get in touch with Genisoul in Lahore, Pakistan. Enquire about psychology and counselling, child development, family wellbeing or online sessions.',
  })
  const [params] = useSearchParams()
  const topic = params.get('topic')

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="We'd Be Glad to Hear From You."
        lede="Whether you have a question, would like to register interest in a programme, or simply want to understand whether Genisoul is the right place to begin — please reach out."
      />
      <Section tone="ivory">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-6">
              {topic && (
                <p className="reveal mb-8 border-l-2 border-terracotta pl-5 text-[1rem] leading-relaxed text-charcoal/80">
                  You are registering interest in <strong className="text-forest">{topic}</strong>. Mention it when you get in touch and we will share the next available dates with you.
                </p>
              )}
              <Eyebrow className="reveal mb-4">Practice details</Eyebrow>
              <Heading as={2} size="h3" className="reveal">Contact information</Heading>
              <div className="reveal reveal-delay-1 mt-6 border-b border-line">
                <Detail icon={MapPin} label="Location" value={site.contact.address || `${site.location.city}, ${site.location.country}`} />
                <Detail icon={Mail} label="Consultation enquiries" value={site.contact.enquiries} href={`mailto:${site.contact.enquiries}`} />
                <Detail icon={Mail} label="General information" value={site.contact.email} href={`mailto:${site.contact.email}`} />
                <Detail icon={Phone} label="Phone / WhatsApp" value={site.contact.phone} href={`tel:${site.contact.phone.replace(/\s+/g, '')}`} />
                <Detail icon={Clock} label="Hours" value={site.contact.hours} />
              </div>
              {site.social.some((s) => s.href) && (
                <div className="reveal reveal-delay-1 mt-8">
                  <p className="text-[0.72rem] font-medium uppercase tracking-[0.16em] text-stone">Follow Genisoul</p>
                  <ul className="mt-3 flex flex-wrap gap-3">
                    {site.social.filter((s) => s.href).map((s) => (
                      <li key={s.label}>
                        <a
                          href={s.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-[0.9rem] font-medium text-forest transition-colors hover:border-forest hover:bg-forest hover:text-ivory"
                        >
                          <SocialIcon name={s.icon} className="h-4 w-4" />
                          {s.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="lg:col-span-6">
              <div className="reveal reveal-delay-1 border border-line bg-cream p-8 texture-grain sm:p-10">
                <CalendarCheck aria-hidden className="h-7 w-7 text-terracotta" strokeWidth={1.5} />
                <h2 className="mt-5 font-serif text-h3 text-forest">Ready to take the first step?</h2>
                <p className="mt-4 text-[1rem] leading-relaxed text-charcoal/80">
                  Our consultation enquiry form collects only the basic details we need to get in touch — no clinical information is requested online.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Button to={routes.enquiry} size="lg" arrow>Book a Consultation</Button>
                  {site.contact.whatsapp && (
                    <Button to={`https://wa.me/${site.contact.whatsapp.replace(/[^\d]/g, '')}`} external variant="secondary" size="lg">
                      Message on WhatsApp
                    </Button>
                  )}
                </div>
              </div>
              <Photo photo={photos.leaves} frame="organic-b" aspect="aspect-[5/4]" className="reveal reveal-delay-2 mt-8" sizes="(min-width:1024px) 45vw, 100vw" />
            </div>
          </div>
        </Container>
      </Section>
      <Section tone="forest" compact grain>
        <Container size="narrow" className="text-center">
          <p className="reveal font-serif text-2xl text-ivory sm:text-3xl">If you or someone you know is in immediate danger, please contact your local emergency services.</p>
          <p className="reveal reveal-delay-1 mt-4 text-[0.9rem] text-ivory/60">Genisoul does not provide crisis or emergency services.</p>
        </Container>
      </Section>
    </>
  )
}
