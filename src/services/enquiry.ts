/**
 * Enquiry submission adapter.
 *
 * Delivery, in order of preference:
 *  1. Web3Forms (https://web3forms.com) — when VITE_WEB3FORMS_KEY is set, the
 *     enquiry is posted to their API and delivered to the address configured
 *     for that key (site.contact.enquiries). No clinical data is ever sent.
 *  2. Email draft — otherwise the visitor's own email app opens with the
 *     enquiry pre-addressed to site.contact.enquiries. Nothing is stored.
 *
 * A Supabase-backed adapter can replace either without touching the form UI.
 */
import { site } from '@/content/site'

export type ConsultationFor = 'self' | 'child' | 'family'
export type ConsultationFormat = 'in-person' | 'online' | 'either'
export type ContactTime = 'morning' | 'afternoon' | 'evening' | 'any'

export interface EnquiryPayload {
  contactName: string
  email: string
  phone: string
  consultationFor: ConsultationFor | ''
  format: ConsultationFormat | ''
  contactTime: ContactTime | ''
  consent: boolean
}

export type EnquiryResult =
  | { status: 'sent' }
  | { status: 'draft'; href: string }
  | { status: 'error'; message: string }

export interface EnquiryAdapter {
  submit(payload: EnquiryPayload): Promise<EnquiryResult>
}

const labels = {
  consultationFor: { self: 'Myself', child: 'My child', family: 'My family', '': '' },
  format: { 'in-person': 'In person (Lahore)', online: 'Online', either: 'Either', '': '' },
  contactTime: { morning: 'Morning', afternoon: 'Afternoon', evening: 'Evening', any: 'Any time', '': '' },
} as const

export function describeEnquiry(p: EnquiryPayload) {
  return [
    `Name: ${p.contactName}`,
    `Email: ${p.email}`,
    `Phone / WhatsApp: ${p.phone}`,
    `Consultation for: ${labels.consultationFor[p.consultationFor]}`,
    `Preferred format: ${labels.format[p.format]}`,
    `Preferred contact time: ${labels.contactTime[p.contactTime]}`,
    `Consent to be contacted: ${p.consent ? 'Yes' : 'No'}`,
  ].join('\n')
}

const web3formsKey = (import.meta.env.VITE_WEB3FORMS_KEY as string | undefined)?.trim()

const web3formsAdapter: EnquiryAdapter = {
  async submit(payload) {
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: web3formsKey,
          subject: `Consultation enquiry — ${payload.contactName}`,
          from_name: site.name,
          name: payload.contactName,
          email: payload.email,
          phone: payload.phone,
          consultation_for: labels.consultationFor[payload.consultationFor],
          preferred_format: labels.format[payload.format],
          preferred_contact_time: labels.contactTime[payload.contactTime],
          consent: payload.consent ? 'Yes' : 'No',
        }),
      })
      const data = (await res.json()) as { success?: boolean; message?: string }
      if (res.ok && data.success) return { status: 'sent' }
      return { status: 'error', message: data.message || 'The enquiry could not be sent.' }
    } catch {
      return { status: 'error', message: 'We could not reach the enquiry service.' }
    }
  },
}

const emailDraftAdapter: EnquiryAdapter = {
  async submit(payload) {
    const subject = `Consultation enquiry — ${payload.contactName}`
    const body = `Hello Genisoul,\n\nI would like to enquire about a consultation.\n\n${describeEnquiry(payload)}\n\nThank you.`
    const href = `mailto:${site.contact.enquiries}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    return { status: 'draft', href }
  },
}

/** Resolve the active adapter. */
export function getEnquiryAdapter(): EnquiryAdapter {
  return web3formsKey ? web3formsAdapter : emailDraftAdapter
}
