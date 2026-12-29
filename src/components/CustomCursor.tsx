import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia('(hover: hover)').matches) return

    const cursor = cursorRef.current
    const label = labelRef.current
    if (!cursor || !label) return

    const cx = gsap.quickTo(cursor, 'x', { duration: 0.45, ease: 'power3' })
    const cy = gsap.quickTo(cursor, 'y', { duration: 0.45, ease: 'power3' })

    const onMove = (e: PointerEvent) => {
      cx(e.clientX)
      cy(e.clientY)
      cursor.style.opacity = '1'
    }

    const onOver = (e: PointerEvent) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-cursor]')
      if (target?.dataset.cursor) {
        label.textContent = target.dataset.cursor
        cursor.classList.add('is-big')
      } else {
        cursor.classList.remove('is-big')
      }
    }

    window.addEventListener('pointermove', onMove)
    document.addEventListener('pointerover', onOver)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
    }
  }, [])

  return (
    <div ref={cursorRef} className="cursor" aria-hidden="true">
      <span ref={labelRef} className="cursor-label">
        Open
      </span>
    </div>
  )
}
