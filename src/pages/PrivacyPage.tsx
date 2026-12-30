import { Container, Section, PageHero } from '@/components/ui'
import { useSeo } from '@/hooks/useSeo'
import { site } from '@/content/site'
import { privacyMeta, privacySections, type PrivacyBlock } from '@/content/privacy'

function Block({ block }: { block: PrivacyBlock }) {
  if (typeof block === 'string') return <p>{block}</p>
  if ('sub' in block) return <h3>{block.sub}</h3>
  return (
    <ul>
      {block.list.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

export function PrivacyPage() {
  useSeo({
    title: 'Privacy Policy',
    description: 'How Genisoul collects, uses, stores, protects and shares personal information across its website, consultations, services and programmes.',
  })
  const phoneHref = `tel:${privacyMeta.phone.replace(/\s+/g, '')}`
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy."
        lede="How Genisoul collects, uses, stores, protects and shares personal information when you visit our website, contact us, request a consultation, access our services or take part in our programmes."
      />
      <Section tone="ivory">
        <Container size="narrow">
          <dl className="reveal mb-12 grid gap-4 border-y border-line py-6 text-[0.9rem] sm:grid-cols-2">
            <div>
              <dt className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-stone">Effective date</dt>
              <dd className="mt-1 text-charcoal">{privacyMeta.effectiveDate}</dd>
            </div>
            <div>
              <dt className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-stone">Last updated</dt>
              <dd className="mt-1 text-charcoal">{privacyMeta.lastUpdated}</dd>
            </div>
          </dl>

          <nav aria-label="Policy contents" className="reveal mb-14">
            <p className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-terracotta-deep">Contents</p>
            <ol className="mt-4 grid gap-x-8 gap-y-1.5 text-[0.9rem] text-charcoal/80 sm:grid-cols-2">
              {[...privacySections.map((s) => s.title), '22. Contact Us'].map((t, i) => (
                <li key={t}>
                  <a href={`#privacy-${i + 1}`} className="underline-offset-4 hover:text-forest hover:underline">{t}</a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="prose-editorial">
            {privacySections.map((s, i) => (
              <section key={s.title} id={`privacy-${i + 1}`} className="scroll-mt-28">
                <h2>{s.title}</h2>
                {s.blocks.map((b, j) => (
                  <Block key={j} block={b} />
                ))}
              </section>
            ))}

            <section id="privacy-22" className="scroll-mt-28">
              <h2>22. Contact Us</h2>
              <p>If you have questions, concerns or requests regarding this Privacy Policy or the handling of your personal information, please contact us.</p>
              <address className="not-italic">
                <p>
                  <strong>{site.name}</strong><br />
                  Human Development &amp; Wellbeing<br />
                  Location: {site.location.city}, {site.location.country}<br />
                  Email: <a href={`mailto:${privacyMeta.contactEmail}`}>{privacyMeta.contactEmail}</a><br />
                  Telephone: <a href={phoneHref}>{privacyMeta.phone}</a><br />
                  Website: <a href={`https://${privacyMeta.website}`}>{privacyMeta.website}</a>
                </p>
              </address>
              <p><em>{site.tagline}</em><br /><em>{site.purpose}</em></p>
              <p>© {site.name}. All rights reserved.</p>
            </section>
          </div>
        </Container>
      </Section>
    </>
  )
}
