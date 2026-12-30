import { useId, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { ShieldCheck, Lock, Clock3 } from 'lucide-react'
import { Container, Section, PageHero, Button } from '@/components/ui'
import { useSeo } from '@/hooks/useSeo'
import { routes, site } from '@/content/site'
import { isEmail, isNonEmpty, isPhone } from '@/utils/validation'
import { getEnquiryAdapter, type EnquiryPayload, type EnquiryResult } from '@/services/enquiry'
import { cn } from '@/utils/cn'

type Errors = Partial<Record<keyof EnquiryPayload, string>>

const initial: EnquiryPayload = {
  contactName: '',
  email: '',
  phone: '',
  consultationFor: '',
  format: '',
  contactTime: '',
  consent: false,
}

function validate(v: EnquiryPayload): Errors {
  const e: Errors = {}
  if (!isNonEmpty(v.contactName)) e.contactName = 'Please enter the name of the adult we should contact.'
  if (!isEmail(v.email)) e.email = 'Please enter a valid email address.'
  if (!isPhone(v.phone)) e.phone = 'Please enter a valid phone or WhatsApp number.'
  if (!v.consultationFor) e.consultationFor = 'Please tell us who the consultation is for.'
  if (!v.format) e.format = 'Please choose a preferred format.'
  if (!v.contactTime) e.contactTime = 'Please choose a preferred contact time.'
  if (!v.consent) e.consent = 'We need your consent to contact you.'
  return e
}

const inputClass =
  'w-full border-0 border-b border-line bg-transparent px-0 py-3 text-[1rem] text-charcoal placeholder:text-stone/70 transition-colors focus:border-forest focus:outline-none focus-visible:outline-none'
const labelClass = 'block text-[0.78rem] font-medium uppercase tracking-[0.16em] text-stone'

function Field({
  id, label, error, hint, children,
}: { id: string; label: string; error?: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>{label}</label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="mt-2 text-[0.82rem] text-stone">{hint}</p>}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-[0.85rem] text-terracotta-deep">{error}</p>
      )}
    </div>
  )
}

function RadioGroup<T extends string>({
  name, legend, options, value, onChange, error,
}: {
  name: string
  legend: string
  options: { value: T; label: string; note?: string }[]
  value: T | ''
  onChange: (v: T) => void
  error?: string
}) {
  const errId = `${name}-error`
  return (
    <fieldset aria-describedby={error ? errId : undefined} aria-invalid={!!error}>
      <legend className={labelClass}>{legend}</legend>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {options.map((o) => {
          const checked = value === o.value
          return (
            <label
              key={o.value}
              className={cn(
                'flex cursor-pointer flex-col gap-1 border px-4 py-3.5 transition-colors duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-terracotta',
                checked ? 'border-forest bg-forest text-ivory' : 'border-line bg-white hover:border-forest/50',
              )}
            >
              <input
                type="radio"
                name={name}
                value={o.value}
                checked={checked}
                onChange={() => onChange(o.value)}
                className="sr-only"
              />
              <span className="font-medium">{o.label}</span>
              {o.note && <span className={cn('text-[0.8rem]', checked ? 'text-ivory/75' : 'text-stone')}>{o.note}</span>}
            </label>
          )
        })}
      </div>
      {error && <p id={errId} role="alert" className="mt-2 text-[0.85rem] text-terracotta-deep">{error}</p>}
    </fieldset>
  )
}

export function EnquiryPage() {
  useSeo({
    title: 'Book a Consultation',
    description:
      'Request a consultation with Genisoul. We collect only basic contact details — no clinical information is requested through this form.',
  })

  const [values, setValues] = useState<EnquiryPayload>(initial)
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState(false)
  const [pending, setPending] = useState(false)
  const [result, setResult] = useState<EnquiryResult | null>(null)
  const uid = useId()
  const panelRef = useRef<HTMLDivElement>(null)
  const id = (k: string) => `${uid}-${k}`

  const update = <K extends keyof EnquiryPayload>(key: K, value: EnquiryPayload[K]) => {
    setValues((v) => ({ ...v, [key]: value }))
    if (touched) setErrors(validate({ ...values, [key]: value }))
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setTouched(true)
    const errs = validate(values)
    setErrors(errs)
    if (Object.keys(errs).length > 0) {
      const first = Object.keys(errs)[0]
      document.getElementById(id(first))?.focus()
      return
    }
    setPending(true)
    const res = await getEnquiryAdapter().submit(values)
    setPending(false)
    setResult(res)
    if (res.status === 'draft') window.location.href = res.href
    requestAnimationFrame(() => panelRef.current?.scrollIntoView({ block: 'start' }))
  }

  const describedBy = (k: keyof EnquiryPayload, hint?: boolean) =>
    [errors[k] ? `${id(k)}-error` : null, hint && !errors[k] ? `${id(k)}-hint` : null].filter(Boolean).join(' ') || undefined

  return (
    <>
      <PageHero
        eyebrow="Consultation enquiry"
        title="Your Journey Begins Here."
        lede="Tell us a little about how to reach you and who the consultation is for. We will be in touch to arrange an initial conversation. For yourself. For your children. For your family."
      />

      <Section tone="ivory">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
            {/* Form */}
            <div ref={panelRef} className="scroll-mt-28 lg:col-span-7">
              {result?.status === 'sent' ? (
                <div role="status" aria-live="polite" className="reveal border border-line bg-cream p-8 texture-grain sm:p-10">
                  <h2 className="font-serif text-h3 text-forest">Thank you — we have received your enquiry.</h2>
                  <p className="mt-4 text-[1rem] leading-relaxed text-charcoal/80">
                    We will be in touch at your preferred time to arrange an initial conversation. If anything changes in the meantime, you can reach us on WhatsApp at {site.contact.whatsapp}.
                  </p>
                </div>
              ) : result?.status === 'draft' ? (
                <div role="status" aria-live="polite" className="reveal border border-line bg-cream p-8 texture-grain sm:p-10">
                  <h2 className="font-serif text-h3 text-forest">Your enquiry is ready to send.</h2>
                  <p className="mt-4 text-[1rem] leading-relaxed text-charcoal/80">
                    Your email app should now be open with the enquiry addressed to{' '}
                    <a href={`mailto:${site.contact.enquiries}`} className="font-medium text-forest underline underline-offset-4">{site.contact.enquiries}</a>. Press send there and we will be in touch at your preferred time.
                  </p>
                  <p className="mt-4 text-[0.95rem] text-charcoal/70">
                    If nothing opened, <a href={result.href} className="text-forest underline underline-offset-4">open the email again</a>, or message us on WhatsApp at{' '}
                    <a href={`https://wa.me/${site.contact.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noreferrer" className="text-forest underline underline-offset-4">{site.contact.whatsapp}</a>.
                  </p>
                  <div className="mt-8">
                    <Button variant="secondary" onClick={() => { setResult(null); setValues(initial); setErrors({}); setTouched(false) }}>
                      Start again
                    </Button>
                  </div>
                </div>
              ) : (
                <form noValidate onSubmit={onSubmit} className="reveal reveal-delay-1 space-y-10" aria-describedby={id('form-note')}>
                  <p id={id('form-note')} className="text-[0.9rem] text-stone">
                    All fields are required. Please do not include medical, diagnostic or detailed personal information.
                  </p>

                  {result?.status === 'error' && (
                    <div role="alert" className="border-l-2 border-terracotta bg-terracotta/10 px-5 py-4 text-[0.92rem] text-charcoal">
                      {result.message} Please email us directly at <a href={`mailto:${site.contact.enquiries}`} className="font-medium text-forest underline underline-offset-4">{site.contact.enquiries}</a>.
                    </div>
                  )}

                  {touched && Object.keys(errors).length > 0 && (
                    <div role="alert" className="border-l-2 border-terracotta bg-terracotta/10 px-5 py-4 text-[0.92rem] text-charcoal">
                      Please check the highlighted fields below.
                    </div>
                  )}

                  <div className="grid gap-8 sm:grid-cols-2">
                    <Field id={id('contactName')} label="Adult contact name" error={errors.contactName}>
                      <input
                        id={id('contactName')}
                        name="contactName"
                        type="text"
                        autoComplete="name"
                        value={values.contactName}
                        onChange={(e) => update('contactName', e.target.value)}
                        aria-invalid={!!errors.contactName}
                        aria-describedby={describedBy('contactName')}
                        className={inputClass}
                        placeholder="Your full name"
                      />
                    </Field>
                    <Field id={id('email')} label="Email" error={errors.email}>
                      <input
                        id={id('email')}
                        name="email"
                        type="email"
                        autoComplete="email"
                        inputMode="email"
                        value={values.email}
                        onChange={(e) => update('email', e.target.value)}
                        aria-invalid={!!errors.email}
                        aria-describedby={describedBy('email')}
                        className={inputClass}
                        placeholder="you@example.com"
                      />
                    </Field>
                  </div>

                  <Field id={id('phone')} label="Phone or WhatsApp" error={errors.phone} hint="Include your country code if outside Pakistan.">
                    <input
                      id={id('phone')}
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      value={values.phone}
                      onChange={(e) => update('phone', e.target.value)}
                      aria-invalid={!!errors.phone}
                      aria-describedby={describedBy('phone', true)}
                      className={inputClass}
                      placeholder="+92 3XX XXXXXXX"
                    />
                  </Field>

                  <RadioGroup
                    name="consultationFor"
                    legend="The consultation is for"
                    value={values.consultationFor}
                    onChange={(v) => update('consultationFor', v)}
                    error={errors.consultationFor}
                    options={[
                      { value: 'self', label: 'Myself', note: 'An adult seeking support' },
                      { value: 'child', label: 'My child', note: 'Parent or guardian enquiring' },
                      { value: 'family', label: 'Our family', note: 'Parents, couples or families' },
                    ]}
                  />

                  <RadioGroup
                    name="format"
                    legend="Preferred consultation format"
                    value={values.format}
                    onChange={(v) => update('format', v)}
                    error={errors.format}
                    options={[
                      { value: 'in-person', label: 'In person', note: 'Lahore' },
                      { value: 'online', label: 'Online', note: 'Subject to suitability' },
                      { value: 'either', label: 'Either', note: 'Happy to be advised' },
                    ]}
                  />

                  <RadioGroup
                    name="contactTime"
                    legend="Preferred contact time"
                    value={values.contactTime}
                    onChange={(v) => update('contactTime', v)}
                    error={errors.contactTime}
                    options={[
                      { value: 'morning', label: 'Morning' },
                      { value: 'afternoon', label: 'Afternoon' },
                      { value: 'evening', label: 'Evening' },
                      { value: 'any', label: 'Any time' },
                    ]}
                  />

                  <div>
                    <label className="flex cursor-pointer items-start gap-4">
                      <input
                        id={id('consent')}
                        name="consent"
                        type="checkbox"
                        checked={values.consent}
                        onChange={(e) => update('consent', e.target.checked)}
                        aria-invalid={!!errors.consent}
                        aria-describedby={errors.consent ? `${id('consent')}-error` : undefined}
                        className="mt-1 h-5 w-5 shrink-0 accent-forest"
                      />
                      <span className="text-[0.95rem] leading-relaxed text-charcoal/85">
                        I consent to Genisoul contacting me about this enquiry, and I understand that no clinical information should be shared through this form. See our{' '}
                        <Link to={routes.privacy} className="text-forest underline underline-offset-4">privacy policy</Link>.
                      </span>
                    </label>
                    {errors.consent && (
                      <p id={`${id('consent')}-error`} role="alert" className="mt-2 text-[0.85rem] text-terracotta-deep">{errors.consent}</p>
                    )}
                  </div>

                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    <Button type="submit" size="lg" arrow disabled={pending}>
                      {pending ? 'Sending…' : 'Send enquiry'}
                    </Button>
                    <p className="text-[0.85rem] text-stone">No appointment is booked until we have spoken with you.</p>
                  </div>
                </form>
              )}
            </div>

            {/* Aside */}
            <aside className="lg:col-span-5">
              <div className="reveal reveal-delay-2 lg:sticky lg:top-28">
                <h2 className="font-serif text-h3 text-forest">What happens next</h2>
                <ol className="mt-6 space-y-6">
                  {[
                    { icon: Clock3, title: 'We get in touch', text: 'At your preferred time, to understand your needs and answer questions.' },
                    { icon: ShieldCheck, title: 'We confirm suitability', text: 'Whether Genisoul is the right support, and in what format — in person or online.' },
                    { icon: Lock, title: 'Everything stays private', text: 'Your details are used only to respond to this enquiry.' },
                  ].map((s) => (
                    <li key={s.title} className="flex gap-4">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sage-pale text-forest">
                        <s.icon aria-hidden className="h-4.5 w-4.5" strokeWidth={1.5} />
                      </span>
                      <div>
                        <p className="font-medium text-forest">{s.title}</p>
                        <p className="mt-1 text-[0.92rem] leading-relaxed text-charcoal/75">{s.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <div className="mt-10 border-t border-line pt-6 text-[0.88rem] leading-relaxed text-stone">
                  <p>We never ask for diagnoses, medical records, children's names or psychological histories online. Those conversations happen privately, with a professional, once we have spoken.</p>
                  <p className="mt-3">If you or someone else is in immediate danger, please contact local emergency services.</p>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </Section>
    </>
  )
}
