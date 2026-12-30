import { useEffect, useRef, useState } from 'react'
import { cn } from '@/utils/cn'

interface RotatingWordProps {
  words: string[]
  /** Milliseconds each word stays on screen. */
  interval?: number
  className?: string
}

const STAGGER = 38

/**
 * Cycles through a list of words inside a sentence. Letters of the new word
 * rise through a soft mask one after another while the old word lifts away;
 * the wrapper eases its width so the rest of the line glides.
 * Respects prefers-reduced-motion by showing the first word only.
 */
export function RotatingWord({ words, interval = 3000, className }: RotatingWordProps) {
  const [index, setIndex] = useState(0)
  const [prevIndex, setPrevIndex] = useState<number | null>(null)
  const [width, setWidth] = useState<number | undefined>(undefined)
  const [reduced, setReduced] = useState(false)
  const measures = useRef<(HTMLSpanElement | null)[]>([])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (reduced || words.length < 2) return
    const id = window.setInterval(() => {
      setIndex((i) => {
        setPrevIndex(i)
        return (i + 1) % words.length
      })
    }, interval)
    return () => window.clearInterval(id)
  }, [reduced, words.length, interval])

  useEffect(() => {
    const measure = () => setWidth(measures.current[index]?.offsetWidth)
    measure()
    if ('fonts' in document) document.fonts.ready.then(measure)
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [index])

  const letters = (w: string) => Array.from(w)

  return (
    <span
      aria-hidden
      className={cn(
        'relative inline-block whitespace-nowrap align-baseline transition-[width] duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)] [clip-path:inset(-0.1em_-0.2em)]',
        className,
      )}
      style={width ? { width } : undefined}
    >
      {/* Hidden copies of every word keep measurements available and set the line box */}
      <span className="invisible">{words[index]}</span>
      {words.map((w, i) => (
        <span
          key={`m-${w}`}
          ref={(el) => {
            measures.current[i] = el
          }}
          className="invisible absolute left-0 top-0"
        >
          {w}
        </span>
      ))}

      {/* Outgoing word */}
      {prevIndex !== null && prevIndex !== index && (
        <span key={`out-${prevIndex}-${index}`} className="absolute left-0 top-0 inline-flex">
          {letters(words[prevIndex]).map((ch, i) => (
            <span key={i} className="word-letter-out inline-block" style={{ animationDelay: `${i * (STAGGER * 0.6)}ms` }}>
              {ch}
            </span>
          ))}
        </span>
      )}

      {/* Incoming / current word */}
      <span key={`in-${index}`} className="absolute left-0 top-0 inline-flex">
        {letters(words[index]).map((ch, i) => (
          <span
            key={i}
            className={cn('inline-block', prevIndex !== null && 'word-letter-in')}
            style={{ animationDelay: `${140 + i * STAGGER}ms` }}
          >
            {ch}
          </span>
        ))}
      </span>
    </span>
  )
}
