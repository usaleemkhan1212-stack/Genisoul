import { User } from 'lucide-react'
import { cn } from '@/utils/cn'

interface PortraitPlaceholderProps {
  name: string
  role: string
  portrait: { src: string; alt: string } | null
  className?: string
}

/**
 * Clearly marked portrait placeholder. Renders the real photograph once
 * `portrait` is supplied in content/founder.ts.
 */
export function PortraitPlaceholder({ name, role, portrait, className }: PortraitPlaceholderProps) {
  if (portrait) {
    return (
      <figure className={cn('frame-organic-alt aspect-[4/5] bg-sage-pale', className)}>
        <img src={portrait.src} alt={portrait.alt} loading="lazy" width={881} height={881} className="h-full w-full object-cover object-[center_20%]" />
      </figure>
    )
  }
  return (
    <figure
      role="img"
      aria-label={`Portrait placeholder for ${name}, ${role}. Photograph to be supplied.`}
      className={cn('frame-organic-alt relative flex aspect-[4/5] flex-col items-center justify-center border border-dashed border-sage bg-sage-pale/60 text-center', className)}
    >
      <span className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-ivory text-sage">
        <User aria-hidden className="h-9 w-9" strokeWidth={1.25} />
      </span>
      <figcaption className="mt-6 px-8">
        <span className="block font-serif text-2xl text-forest">{name}</span>
        <span className="mt-1 block text-[0.78rem] uppercase tracking-[0.16em] text-stone">{role}</span>
        <span className="mt-6 inline-block rounded-full border border-terracotta/50 bg-ivory px-3 py-1 text-[0.7rem] font-medium uppercase tracking-[0.14em] text-terracotta-deep">
          Portrait to be supplied
        </span>
      </figcaption>
    </figure>
  )
}
