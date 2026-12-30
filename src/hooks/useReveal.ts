import { useEffect } from 'react'

/**
 * Adds `.is-visible` to elements with `.reveal` as they enter the viewport.
 * Watches the DOM for elements added later (route changes, filters, form
 * states) so nothing is left invisible. CSS makes `.reveal` static when the
 * user prefers reduced motion.
 */
export function useReveal() {
  useEffect(() => {
    const supportsIO = 'IntersectionObserver' in window
    const show = (el: Element) => el.classList.add('is-visible')

    const io = supportsIO
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                show(entry.target)
                io?.unobserve(entry.target)
              }
            })
          },
          { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
        )
      : null

    const observe = (root: ParentNode) => {
      const els: Element[] = []
      if (root instanceof Element && root.classList.contains('reveal')) els.push(root)
      root.querySelectorAll?.('.reveal:not(.is-visible)').forEach((el) => els.push(el))
      els.forEach((el) => (io ? io.observe(el) : show(el)))
    }

    observe(document.body)

    const mo = new MutationObserver((records) => {
      records.forEach((r) => r.addedNodes.forEach((n) => n instanceof Element && observe(n)))
    })
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      mo.disconnect()
      io?.disconnect()
    }
  }, [])
}
