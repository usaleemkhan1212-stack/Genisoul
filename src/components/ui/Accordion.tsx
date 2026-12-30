import { useId, useState } from 'react'
import { Plus } from 'lucide-react'
import { cn } from '@/utils/cn'

interface AccordionItem {
  q: string
  a: string
}

/** Accessible disclosure list using native button + region semantics. */
export function Accordion({ items }: { items: AccordionItem[] }) {
  const [open, setOpen] = useState<number | null>(0)
  const base = useId()
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, i) => {
        const isOpen = open === i
        const btnId = `${base}-btn-${i}`
        const panelId = `${base}-panel-${i}`
        return (
          <div key={item.q}>
            <h3 className="font-sans text-base">
              <button
                id={btnId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-5 text-left font-medium text-charcoal transition-colors hover:text-forest"
              >
                <span>{item.q}</span>
                <Plus
                  aria-hidden
                  className={cn('h-5 w-5 shrink-0 text-terracotta transition-transform duration-300 ease-editorial', isOpen && 'rotate-45')}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              hidden={!isOpen}
              className="pb-6 pr-10 text-[0.98rem] leading-relaxed text-charcoal/80"
            >
              {item.a}
            </div>
          </div>
        )
      })}
    </div>
  )
}
