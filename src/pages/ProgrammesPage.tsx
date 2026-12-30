import { ArrowUpRight, BellRing, CalendarDays, MapPin, Users, Wallet } from 'lucide-react'
import { Container, Section, PageHero, Photo, CtaBand, Button, SectionHeader } from '@/components/ui'
import { useSeo } from '@/hooks/useSeo'
import { programmes, formatRunDates, type Programme } from '@/content/programmes'
import { photos } from '@/content/images'
import { routes } from '@/content/site'
import { cn } from '@/utils/cn'

const deliveryLabel = { 'in-person': 'In person', online: 'Online', hybrid: 'In person & online' } as const

function StatusPill({ status }: { status: Programme['status'] }) {
  const map = {
    'coming-soon': { label: 'Coming soon', cls: 'border-terracotta/40 text-terracotta-deep' },
    open: { label: 'Registration open', cls: 'border-forest bg-forest text-ivory' },
    full: { label: 'Fully booked', cls: 'border-line text-stone' },
  } as const
  const s = map[status]
  return (
    <span className={cn('inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[0.7rem] font-medium uppercase tracking-[0.16em]', s.cls)}>
      {status === 'coming-soon' && <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-terracotta" />}
      {s.label}
    </span>
  )
}

function RunDetails({ p }: { p: Programme }) {
  return (
    <ul className="mt-6 space-y-4">
      {p.runs.map((run, i) => (
        <li key={i} className="border border-line bg-cream/60 p-5">
          <dl className="grid gap-3 text-[0.92rem] text-charcoal/85 sm:grid-cols-2">
            {formatRunDates(run) && (
              <div className="flex gap-2"><CalendarDays aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" /><div><dt className="sr-only">Dates</dt><dd>{formatRunDates(run)}{run.time ? ` · ${run.time}` : ''}</dd></div></div>
            )}
            {(run.venue || run.delivery) && (
              <div className="flex gap-2"><MapPin aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" /><div><dt className="sr-only">Venue</dt><dd>{[run.delivery ? deliveryLabel[run.delivery] : null, run.venue].filter(Boolean).join(' · ')}</dd></div></div>
            )}
            {run.price && (
              <div className="flex gap-2"><Wallet aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" /><div><dt className="sr-only">Price</dt><dd>{run.price}</dd></div></div>
            )}
            {run.capacity && (
              <div className="flex gap-2"><Users aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" /><div><dt className="sr-only">Capacity</dt><dd>{run.capacity} places</dd></div></div>
            )}
          </dl>
          {p.status === 'open' && (
            <div className="mt-5">
              {run.registrationUrl ? (
                <Button to={run.registrationUrl} external arrow>Register</Button>
              ) : (
                <Button to={`${routes.contact}?topic=${encodeURIComponent(p.title)}`} arrow>Register</Button>
              )}
            </div>
          )}
        </li>
      ))}
    </ul>
  )
}

export function ProgrammesPage() {
  useSeo({
    title: 'Upcoming Programmes',
    description:
      'Upcoming workshops and programmes from Genisoul for parents, children, adults, schools and organisations — in person in Lahore and online across Pakistan. Register your interest to be notified.',
  })
  return (
    <>
      <PageHero
        eyebrow="Upcoming programmes"
        title="Learning That Lasts Beyond the Session."
        lede="Alongside one-to-one support, Genisoul is preparing a series of workshops and programmes for parents, children, adults, schools and organisations — delivered in person in Lahore and online across Pakistan. Tell us which ones interest you and we will let you know the moment dates are announced."
        photo={photos.conversationCircle}
      />

      <Section tone="ivory">
        <Container>
          <div className="reveal flex flex-col gap-6 border-b border-line pb-10 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-terracotta-deep">Launch programme</p>
              <h2 className="mt-3 font-serif text-h2 text-forest">Seven programmes, one purpose.</h2>
              <p className="mt-4 text-[1.02rem] leading-relaxed text-charcoal/80">
                Genisoul is in its launch phase. Dates, venues and fees for each programme will be published here as they are confirmed — never before. Registering your interest creates no commitment.
              </p>
            </div>
            <Button to={`${routes.contact}?topic=${encodeURIComponent('Upcoming programmes')}`} variant="secondary" arrow>
              Notify me about all programmes
            </Button>
          </div>

          <ol className="divide-y divide-line">
            {programmes.map((p, i) => (
              <li key={p.slug} id={p.slug} className="reveal scroll-mt-28 py-14 md:py-16">
                <article className="grid gap-8 md:grid-cols-12 md:gap-10">
                  <div className="md:col-span-1">
                    <span className="font-serif text-h2 leading-none text-sage">0{i + 1}</span>
                  </div>
                  <div className="md:col-span-4">
                    <Photo
                      photo={photos[p.photo]}
                      frame={i % 3 === 0 ? 'organic' : i % 3 === 1 ? 'organic-alt' : 'organic-b'}
                      aspect="aspect-[5/4]"
                      sizes="(min-width:768px) 33vw, 100vw"
                    />
                  </div>
                  <div className="md:col-span-7 md:pl-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-[0.72rem] font-medium uppercase tracking-[0.18em] text-terracotta-deep">{p.pillar}</span>
                      <StatusPill status={p.status} />
                    </div>
                    <h3 className="mt-4 font-serif text-h3 text-forest">{p.title}</h3>
                    <p className="mt-3 text-[1.05rem] leading-relaxed text-charcoal">{p.summary}</p>
                    <p className="mt-4 text-[0.98rem] leading-relaxed text-charcoal/75">{p.description}</p>
                    <dl className="mt-6 grid gap-3 text-[0.9rem] text-stone sm:grid-cols-2">
                      <div className="flex gap-2"><Users aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-sage" /><div><dt className="sr-only">Who it is for</dt><dd>{p.audience}</dd></div></div>
                      <div className="flex gap-2"><MapPin aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-sage" /><div><dt className="sr-only">Planned delivery</dt><dd>{p.plannedDelivery}</dd></div></div>
                    </dl>

                    {p.runs.length > 0 ? (
                      <RunDetails p={p} />
                    ) : (
                      <div className="mt-7 flex flex-wrap items-center gap-4">
                        <Button to={`${routes.contact}?topic=${encodeURIComponent(p.title)}`} variant="secondary">
                          <BellRing aria-hidden className="h-4 w-4" /> Notify me
                        </Button>
                        <span className="inline-flex items-center gap-1 text-[0.85rem] text-stone">
                          We will email you when dates are announced <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    )}
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section tone="cream" grain aria-labelledby="partners-title">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <SectionHeader
                eyebrow="Schools & organisations"
                title="Wellbeing, Designed Together."
                titleId="partners-title"
                lede="School and corporate programmes are shaped with each institution. If you lead a school or organisation and would like to explore what a partnership could look like, we would be glad to begin a conversation."
              />
              <div className="reveal reveal-delay-2 mt-8">
                <Button to={routes.contact} variant="secondary" arrow>Start a conversation</Button>
              </div>
            </div>
            <div className="lg:col-span-6">
              <Photo photo={photos.classroom} frame="organic-b" aspect="aspect-[5/4]" className="reveal reveal-delay-1" sizes="(min-width:1024px) 45vw, 100vw" />
            </div>
          </div>
        </Container>
      </Section>

      <CtaBand />
    </>
  )
}
