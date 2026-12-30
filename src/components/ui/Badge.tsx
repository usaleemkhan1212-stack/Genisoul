import { cn } from '@/utils/cn'
import type { Availability } from '@/content/services'
import { availabilityLabel } from '@/content/services'

export function AvailabilityBadge({ status, className }: { status: Availability; className?: string }) {
  const tone =
    status === 'available'
      ? 'bg-forest text-ivory'
      : status === 'enquire'
        ? 'bg-sage-pale text-forest-deep'
        : 'bg-cream text-stone border border-line'
  return (
    <span className={cn('inline-flex items-center rounded-full px-3 py-1 text-[0.72rem] font-medium uppercase tracking-[0.14em]', tone, className)}>
      {availabilityLabel[status]}
    </span>
  )
}

export function Tag({ children, className }: { children: string; className?: string }) {
  return (
    <span className={cn('inline-flex items-center text-[0.72rem] font-medium uppercase tracking-[0.16em] text-terracotta-deep', className)}>
      {children}
    </span>
  )
}
