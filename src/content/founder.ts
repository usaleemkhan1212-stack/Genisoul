/**
 * Founder profile.
 * IMPORTANT: Qualifications, experience and credentials must be supplied and
 * confirmed by Amina Malik. Empty arrays render as clearly marked "to be confirmed"
 * placeholders — nothing here is invented.
 */
export interface FounderProfile {
  name: string
  role: string
  /** Direct email for the founder; shown on the About page. */
  email: string
  intro: string
  story: string[]
  qualifications: string[]
  experience: string[]
  specialisations: string[]
  credentials: string[]
  portrait: { src: string; alt: string } | null
}

export const founder: FounderProfile = {
  name: 'Amina Malik',
  role: 'Founder & Clinical Lead',
  email: 'Amina@genisoul.com',
  intro:
    'Genisoul was founded by Amina Malik, a clinical professional whose work with individuals and families shaped a belief that wellbeing deserves more than a clinic — it deserves a company built around human development as a whole.',
  story: [
    'The idea for Genisoul grew from a simple observation: people rarely need just one kind of help. A child struggling at school may need developmental support, and their parents may need guidance. An adult seeking counselling may also be looking for tools, learning and community.',
    'Genisoul exists to bring these threads together — professional care, education, developmental programmes, meaningful experiences and thoughtful products — under one purpose: helping people live their best lives.',
  ],
  // Supply and confirm before publishing. Leave empty to show the placeholder notice.
  qualifications: [],
  experience: [],
  specialisations: [],
  credentials: [],
  portrait: {
    src: '/brand/founder-amina-malik.jpg',
    alt: 'Amina Malik, Founder and Clinical Lead of Genisoul, seated at her desk in a white coat.',
  },
}
