import { site } from './site'

/**
 * Privacy Policy — the text agreed with Genisoul, rendered by PrivacyPage.
 * Each section is a heading followed by blocks: a paragraph string, a
 * { list: [...] } bullet list, or a { sub: '...' } sub-heading.
 */
export type PrivacyBlock = string | { list: string[] } | { sub: string }
export interface PrivacySection {
  title: string
  blocks: PrivacyBlock[]
}

export const privacyMeta = {
  effectiveDate: '30 December 2026',
  lastUpdated: '30 December 2026',
  contactEmail: site.contact.email,
  phone: site.contact.phone,
  website: 'genisoul.com',
}

export const privacySections: PrivacySection[] = [
  {
    title: '1. Introduction',
    blocks: [
      'Welcome to Genisoul.',
      'At Genisoul, we believe that trust, respect and confidentiality are fundamental to human wellbeing. We are committed to protecting your privacy and handling your personal information responsibly, transparently and securely.',
      'Genisoul is a human development and wellbeing organisation founded on psychology, mental wellbeing, child development, personal growth and family support.',
      'This Privacy Policy explains how we collect, use, store, protect and share personal information when you visit our website, contact us, request a consultation, access our services or participate in our programmes.',
      'In this policy, “Genisoul”, “we”, “us” and “our” refer to the organisation operating under the Genisoul brand.',
    ],
  },
  {
    title: '2. Scope of This Policy',
    blocks: [
      'This Privacy Policy applies to:',
      { list: [
        'The Genisoul website and associated digital platforms.',
        'Consultation and appointment enquiries.',
        'In-person and online psychological services.',
        'Child development and parental support services.',
        'Workshops, educational programmes and events.',
        'Email, telephone and WhatsApp communications.',
        'Educational resources and newsletters.',
        'Other products and services introduced by Genisoul, where applicable.',
      ] },
      'Certain clinical services may require additional informed consent, confidentiality agreements or service-specific privacy notices.',
    ],
  },
  {
    title: '3. Information We Collect',
    blocks: [
      'Depending on how you interact with Genisoul, we may collect the following categories of information.',
      { sub: '3.1 Personal Information' },
      { list: [
        'Full name.',
        'Email address.',
        'Telephone or WhatsApp number.',
        'General location.',
        'Communication preferences.',
        'Information voluntarily provided through contact or enquiry forms.',
      ] },
      { sub: '3.2 Appointment and Service Information' },
      { list: [
        'Preferred consultation type.',
        'Appointment preferences.',
        'Service or programme of interest.',
        'Whether support is being requested for yourself, your child or a family member.',
        'Appointment and communication history.',
      ] },
      'Our general website enquiry forms are not intended for collecting detailed medical records, psychological histories, diagnostic reports or other sensitive clinical information.',
      { sub: '3.3 Sensitive and Clinical Information' },
      'When necessary for providing professional psychological or developmental services, authorised professionals may collect information such as:',
      { list: [
        'Relevant medical and psychological history.',
        'Developmental and behavioural information.',
        'Assessment information.',
        'Clinical observations.',
        'Consultation and treatment records.',
        'Information relevant to individual care and support.',
      ] },
      'Such information will be collected through appropriate clinical processes, subject to applicable consent, confidentiality, professional and legal requirements.',
      { sub: '3.4 Technical and Website Usage Information' },
      'When you visit our website, certain technical information may be collected automatically, including:',
      { list: [
        'IP address.',
        'Browser and device type.',
        'Operating system.',
        'Pages visited.',
        'Website interaction information.',
        'Referral sources.',
        'Cookie preferences.',
      ] },
      'This information may help us maintain website functionality, improve accessibility, understand general usage patterns and protect our digital systems.',
      { sub: '3.5 Payment Information' },
      'If paid services, programmes or products are introduced, we may collect information necessary to process transactions and maintain financial records.',
      'Where third-party payment providers are used, payment information will be processed according to their applicable security and privacy policies.',
    ],
  },
  {
    title: '4. How We Use Your Information',
    blocks: [
      'We may use personal information for the following purposes:',
      { list: [
        'Responding to enquiries and requests.',
        'Arranging consultations and appointments.',
        'Providing psychological and developmental services.',
        'Communicating appointment confirmations, reminders and updates.',
        'Managing participation in programmes, workshops and events.',
        'Providing requested educational resources.',
        'Improving our website and service experience.',
        'Maintaining appropriate administrative and clinical records.',
        'Processing payments where applicable.',
        'Protecting the safety and security of individuals and our systems.',
        'Meeting applicable legal, regulatory and professional obligations.',
        'Sending newsletters and promotional communications where appropriate consent has been obtained.',
      ] },
      'Personal information will be used for legitimate and relevant purposes connected with our services and operations.',
    ],
  },
  {
    title: '5. Clinical Confidentiality',
    blocks: [
      'Genisoul recognises the sensitive nature of psychological, emotional, developmental and health-related information.',
      'Clinical information will be handled with appropriate confidentiality and in accordance with applicable professional, ethical and legal requirements.',
      'Access to clinical records will be restricted to authorised individuals who require the information for legitimate professional or operational purposes.',
      'Clinical confidentiality is not absolute. Information may need to be disclosed in circumstances including:',
      { list: [
        'Where the individual has provided appropriate consent.',
        'Where there is a serious risk of harm to the individual or another person.',
        'Where safeguarding or child protection concerns arise.',
        'Where disclosure is required by applicable law or a valid legal order.',
        'Where appropriate professional consultation or coordination of care is necessary and permitted.',
      ] },
      'Where reasonably possible and appropriate, individuals will be informed about relevant confidentiality limitations.',
      'Clinical information will not be used for advertising or unrelated promotional purposes without separate, explicit consent.',
    ],
  },
  {
    title: '6. Children’s Privacy and Safeguarding',
    blocks: [
      'Genisoul is committed to respecting the privacy, dignity, safety and wellbeing of children.',
      'Where services involve children or minors, information may be collected from parents, legal guardians or authorised caregivers as necessary to provide appropriate support.',
      'We aim to:',
      { list: [
        'Collect only information relevant to the child’s care or participation.',
        'Obtain appropriate parental or guardian consent where required.',
        'Respect the child’s privacy and developing autonomy.',
        'Restrict access to sensitive developmental and clinical information.',
        'Apply appropriate safeguarding practices.',
        'Avoid unnecessary collection of children’s personal information through public website forms.',
      ] },
      'Children’s photographs, videos, personal stories, testimonials or identifiable clinical information will not be used for marketing purposes without appropriate, specific consent and consideration of the child’s best interests.',
      'Our general website enquiry forms are intended to be completed by adults.',
    ],
  },
  {
    title: '7. Online Consultations and Digital Communication',
    blocks: [
      'Genisoul may provide online consultations and digital support through suitable communication platforms.',
      'While we aim to use appropriate privacy and security measures, electronic communications and internet-based services may involve risks beyond our reasonable control.',
      'Individuals participating in online consultations are encouraged to:',
      { list: [
        'Use a private and secure environment.',
        'Protect access to their devices and accounts.',
        'Avoid using unsecured public networks where possible.',
        'Inform the professional if privacy cannot be maintained during a session.',
      ] },
      'Consultations will not be intentionally recorded without appropriate prior consent and a legitimate purpose.',
      'Additional terms and informed consent requirements may apply to online psychological services.',
    ],
  },
  {
    title: '8. WhatsApp, Email and Telephone Communication',
    blocks: [
      'Genisoul may communicate through WhatsApp, email, telephone or other appropriate communication channels for:',
      { list: [
        'General enquiries.',
        'Appointment arrangements.',
        'Service information.',
        'Administrative updates.',
        'Programme registrations.',
        'Requested follow-up communications.',
      ] },
      'These channels may be operated by third-party service providers and may be subject to their own privacy policies.',
      'We encourage individuals not to send detailed medical records, confidential psychological information, diagnostic reports or other highly sensitive information through general communication channels unless an appropriate secure process has been agreed.',
    ],
  },
  {
    title: '9. Cookies and Website Analytics',
    blocks: [
      'Our website may use cookies and similar technologies to support functionality, security and website improvement.',
      { sub: 'Essential Cookies' },
      'These support core website functionality, security and user preferences.',
      { sub: 'Analytics Cookies' },
      'These may help us understand general website usage and improve the visitor experience.',
      { sub: 'Preference Cookies' },
      'These may remember selected settings and preferences.',
      { sub: 'Marketing Cookies' },
      'If marketing technologies are introduced, they will be subject to appropriate privacy controls and consent requirements.',
      'Where applicable, visitors will be able to manage non-essential cookie preferences through the website or their browser settings.',
      'Genisoul does not intend to use confidential clinical information, psychological histories or consultation records for targeted advertising.',
    ],
  },
  {
    title: '10. Sharing Personal Information',
    blocks: [
      'Genisoul does not sell or rent personal information.',
      'We may share relevant information with authorised parties where reasonably necessary, including:',
      { list: [
        'Authorised Genisoul professionals and personnel.',
        'Technology and website hosting providers.',
        'Appointment management and communication providers.',
        'Payment processing providers.',
        'Professional service providers.',
        'Other healthcare professionals where appropriate and permitted.',
        'Legal, regulatory or safeguarding authorities where required.',
      ] },
      'We aim to limit information sharing to what is necessary for the relevant purpose and apply appropriate confidentiality and security requirements.',
    ],
  },
  {
    title: '11. Third-Party Services',
    blocks: [
      'Genisoul may use trusted third-party services to support its operations, including:',
      { list: [
        'Website hosting and cloud infrastructure.',
        'Secure database and content management systems.',
        'Appointment management platforms.',
        'Email and communication services.',
        'Video consultation platforms.',
        'Website analytics.',
        'Payment processing systems.',
      ] },
      'Third-party providers may process information according to their own privacy policies and applicable contractual obligations.',
      'We aim to select providers that offer appropriate privacy, confidentiality and security safeguards for the information they process.',
    ],
  },
  {
    title: '12. International Data Storage and Processing',
    blocks: [
      'Some technology and service providers used by Genisoul may operate infrastructure outside Pakistan.',
      'As a result, certain personal information may be stored or processed in other jurisdictions.',
      'Where applicable, Genisoul will take reasonable steps to ensure that appropriate safeguards are in place and that information is handled consistently with applicable legal and professional obligations.',
    ],
  },
  {
    title: '13. Data Security',
    blocks: [
      'Genisoul is committed to taking reasonable technical and organisational measures to protect personal information against unauthorised access, misuse, alteration, disclosure or loss.',
      'Depending on the nature of the information and systems involved, these measures may include:',
      { list: [
        'Secure website connections.',
        'Controlled access to information.',
        'Authentication and password protection.',
        'Appropriate encryption.',
        'Secure storage and backup procedures.',
        'Restricted access to sensitive clinical information.',
        'Regular review of security practices.',
        'Confidentiality requirements for authorised personnel.',
      ] },
      'Although we take reasonable precautions, no internet-based system or electronic storage method can guarantee absolute security.',
    ],
  },
  {
    title: '14. Data Retention',
    blocks: [
      'Genisoul will retain personal information only for as long as reasonably necessary for the purposes for which it was collected, subject to applicable legal, professional, clinical and administrative requirements.',
      'Different retention periods may apply to:',
      { list: [
        'General enquiries.',
        'Appointment records.',
        'Clinical documentation.',
        'Financial and transaction records.',
        'Programme registrations.',
        'Marketing subscriptions.',
        'Website usage information.',
      ] },
      'Information that is no longer required will be securely deleted, anonymised or otherwise handled in accordance with applicable retention obligations.',
      'Clinical records may need to be retained for longer periods due to professional responsibilities and legal requirements.',
    ],
  },
  {
    title: '15. Your Privacy Rights',
    blocks: [
      'Subject to applicable laws and professional obligations, individuals may request to:',
      { list: [
        'Access their personal information.',
        'Correct inaccurate or incomplete information.',
        'Request deletion of information where appropriate.',
        'Withdraw consent where processing depends on consent.',
        'Restrict or object to certain uses of personal information.',
        'Update communication preferences.',
        'Unsubscribe from marketing communications.',
        'Raise concerns about how their information is handled.',
      ] },
      'Certain requests may be subject to identity verification, safeguarding considerations, professional confidentiality, clinical record retention requirements or other legal obligations.',
      'Privacy-related requests may be submitted using the contact information provided at the end of this policy.',
    ],
  },
  {
    title: '16. Marketing and Educational Communications',
    blocks: [
      'Genisoul may offer newsletters, educational resources, programme announcements and wellbeing-related updates.',
      'Where appropriate, we will seek consent before sending promotional communications.',
      'Individuals may unsubscribe from marketing communications at any time using the available unsubscribe mechanism or by contacting us directly.',
      'Unsubscribing from marketing communications will not necessarily prevent essential administrative communications relating to existing appointments or services.',
    ],
  },
  {
    title: '17. Photography, Testimonials and Media',
    blocks: [
      'Genisoul respects the privacy and dignity of its clients, programme participants and community members.',
      'Identifiable photographs, videos, testimonials, case studies or personal stories will not be intentionally published for promotional purposes without appropriate, specific consent.',
      'Consent to receive psychological or developmental services does not automatically constitute consent to participate in marketing or publicity activities.',
      'Additional safeguards will apply where children or sensitive personal experiences are involved.',
    ],
  },
  {
    title: '18. External Website Links',
    blocks: [
      'Our website may contain links to external websites, educational resources, social media platforms or third-party services.',
      'Genisoul is not responsible for the privacy practices or content of independently operated external websites.',
      'We encourage visitors to review the privacy policies of those platforms before providing personal information.',
    ],
  },
  {
    title: '19. Emergency and Crisis Situations',
    blocks: [
      'Genisoul’s website, general enquiry forms, email and social media channels are not intended to function as emergency or crisis response services.',
      'If you or another person is experiencing an immediate medical emergency, serious psychological crisis or risk of harm, please contact the appropriate local emergency services or visit the nearest emergency healthcare facility.',
      'Do not rely on website enquiries or routine appointment requests for urgent assistance.',
    ],
  },
  {
    title: '20. Applicable Laws and Professional Standards',
    blocks: [
      'Genisoul operates from Pakistan and aims to handle personal information in accordance with applicable Pakistani laws, regulatory requirements, professional ethical standards and confidentiality obligations.',
      'Where additional legal requirements apply to particular services, individuals or jurisdictions, appropriate measures will be considered.',
    ],
  },
  {
    title: '21. Changes to This Privacy Policy',
    blocks: [
      'Genisoul may update this Privacy Policy periodically to reflect changes in:',
      { list: [
        'Our services and business operations.',
        'Technology and website functionality.',
        'Privacy and security practices.',
        'Applicable laws and regulatory requirements.',
        'Professional and ethical obligations.',
      ] },
      'The latest version will be published on our website with an updated revision date.',
      'Where required, significant changes will be communicated through appropriate channels.',
    ],
  },
]
