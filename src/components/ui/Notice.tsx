import type { ReactNode } from 'react'
import { Info, AlertTriangle, FileEdit } from 'lucide-react'
import { cn } from '@/utils/cn'

interface NoticeProps {
  kind?: 'info' | 'preview' | 'caution'
  title?: string
  children: ReactNode
  className?: string
}

const styles = {
  info: { wrap: 'border-sage bg-sage-pale/60 text-forest-deep', Icon: Info },
  preview: { wrap: 'border-terracotta/50 bg-terracotta/10 text-charcoal', Icon: FileEdit },
  caution: { wrap: 'border-terracotta bg-terracotta/10 text-charcoal', Icon: AlertTriangle },
}

/** Honest, visible notices: previews, drafts, suitability caveats. */
export function Notice({ kind = 'info', title, children, className }: NoticeProps) {
  const { wrap, Icon } = styles[kind]
  return (
    <div role="note" className={cn('flex gap-3 border-l-2 px-5 py-4 text-[0.95rem] leading-relaxed', wrap, className)}>
      <Icon aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />
      <div>
        {title && <p className="mb-1 font-medium">{title}</p>}
        <div className="opacity-90">{children}</div>
      </div>
    </div>
  )
}
