import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin } from 'lucide-react'
import { site, routes, navigation } from '@/content/site'
import { services } from '@/content/services'
import { Container, Wordmark, SocialIcon } from '@/components/ui'

function ContactLine({ icon: Icon, label, value, href }: { icon: typeof Mail; label: string; value: string; href?: string }) {
  return (
    <li className="flex items-start gap-3 text-[0.92rem]">
      <Icon aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
      <span>
        <span className="sr-only">{label}: </span>
        {value ? (
          href ? (
            <a href={href} className="transition-colors hover:text-ivory">{value}</a>
          ) : (
            value
          )
        ) : null}
      </span>
    </li>
  )
}

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-forest-deep text-ivory texture-grain">
      <Container size="wide" className="py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Wordmark variant="type" tone="ivory" />
            <p className="mt-5 font-serif text-xl text-sage-light">{site.tagline}</p>
            <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-ivory/75">{site.description}</p>
            <ul className="mt-7 flex gap-3" aria-label="Social media">
              {site.social.map((s) => {
                return (
                  <li key={s.label}>
                    {s.href ? (
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={s.label}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 text-ivory/80 transition-colors hover:border-sage hover:text-sage"
                      >
                        <SocialIcon name={s.icon} className="h-4 w-4" />
                      </a>
                    ) : (
                      <span
                        aria-label={`${s.label} (coming soon)`}
                        title={`${s.label} — coming soon`}
                        className="inline-flex h-10 w-10 cursor-default items-center justify-center rounded-full border border-ivory/10 text-ivory/35"
                      >
                        <SocialIcon name={s.icon} className="h-4 w-4" />
                      </span>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-3">
            <div>
              <h2 className="font-sans text-[0.72rem] font-medium uppercase tracking-[0.2em] text-sage">Explore</h2>
              <ul className="mt-5 space-y-3">
                {navigation.map((n) => (
                  <li key={n.href}>
                    <Link to={n.href} className="text-[0.95rem] text-ivory/80 transition-colors hover:text-ivory">
                      {n.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to={routes.enquiry} className="text-[0.95rem] text-ivory/80 transition-colors hover:text-ivory">
                    Book a Consultation
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="font-sans text-[0.72rem] font-medium uppercase tracking-[0.2em] text-sage">Services</h2>
              <ul className="mt-5 space-y-3">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link to={s.href} className="text-[0.95rem] text-ivory/80 transition-colors hover:text-ivory">
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h2 className="font-sans text-[0.72rem] font-medium uppercase tracking-[0.2em] text-sage">Contact</h2>
              <ul className="mt-5 space-y-3 text-ivory/80">
                <ContactLine icon={MapPin} label="Address" value={site.contact.address || `${site.location.city}, ${site.location.country}`} />
                <ContactLine icon={Mail} label="Email" value={site.contact.email} href={`mailto:${site.contact.email}`} />
                <ContactLine icon={Phone} label="Phone / WhatsApp" value={site.contact.phone || site.contact.whatsapp} href={`tel:${(site.contact.phone || site.contact.whatsapp).replace(/\s+/g, '')}`} />
              </ul>
              <p className="mt-5 text-[0.85rem] text-ivory/55">{site.location.line}</p>
            </div>
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-ivory/10 pt-8 text-[0.82rem] text-ivory/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {site.name}. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link to={routes.privacy} className="hover:text-ivory">Privacy Policy</Link>
            <span aria-hidden>·</span>
            <span>{site.category}</span>
          </div>
        </div>
        <p className="mt-6 max-w-3xl text-[0.78rem] leading-relaxed text-ivory/40">
          Genisoul does not provide emergency services. If you or someone you know is in immediate danger, please contact your local emergency services. Information on this website is general in nature and is not a substitute for professional assessment.
        </p>
      </Container>
    </footer>
  )
}
