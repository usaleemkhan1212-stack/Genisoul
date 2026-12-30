import type { Photo as PhotoType } from '@/content/images'
import { cn } from '@/utils/cn'

interface PhotoProps {
  photo: PhotoType
  className?: string
  imgClassName?: string
  frame?: 'organic' | 'organic-alt' | 'organic-b' | 'arch' | 'none' | 'soft'
  priority?: boolean
  aspect?: string
  sizes?: string
}

const frames = {
  organic: 'frame-organic',
  'organic-alt': 'frame-organic-alt',
  'organic-b': 'frame-organic-b',
  arch: 'frame-arch',
  soft: 'overflow-hidden rounded-xl',
  none: 'overflow-hidden',
}

/** Editorial image with organic framing, lazy-loading and descriptive alt text. */
export function Photo({ photo, className, imgClassName, frame = 'organic', priority, aspect = 'aspect-[4/5]', sizes }: PhotoProps) {
  return (
    <div className={cn('relative bg-sage-pale', frames[frame], aspect, className)}>
      <img
        src={photo.src}
        alt={photo.alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        {...(priority ? ({ fetchpriority: 'high' } as Record<string, string>) : {})}
        sizes={sizes}
        className={cn('absolute inset-0 h-full w-full object-cover', imgClassName)}
      />
    </div>
  )
}
