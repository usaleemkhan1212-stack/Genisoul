import type { SVGProps } from 'react'
import { Instagram, Facebook, Linkedin, Youtube } from 'lucide-react'

/** TikTok glyph — Lucide ships no brand icon for it. */
export function TikTokIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.6 2.6 0 0 1-2.6-2.6 2.6 2.6 0 0 1 3.37-2.48V9.66a5.7 5.7 0 0 0-4.56 10.1 5.68 5.68 0 0 0 9.47-4.36V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3a4.33 4.33 0 0 1-3.24-1.48Z" />
    </svg>
  )
}

export type SocialIconName = 'tiktok' | 'instagram' | 'facebook' | 'linkedin' | 'youtube'

export function SocialIcon({ name, className }: { name: SocialIconName; className?: string }) {
  switch (name) {
    case 'tiktok':
      return <TikTokIcon className={className} />
    case 'instagram':
      return <Instagram aria-hidden className={className} />
    case 'facebook':
      return <Facebook aria-hidden className={className} />
    case 'linkedin':
      return <Linkedin aria-hidden className={className} />
    case 'youtube':
      return <Youtube aria-hidden className={className} />
  }
}
