import { motion, useReducedMotion } from 'framer-motion'
import { X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import type { ReactNode } from 'react'
import { useUI } from '../store/shop'

export default function Dialog({
  children,
  label,
  className = '',
  drawer = false,
}: {
  children: ReactNode
  label: string
  className?: string
  drawer?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const close = useUI((state) => state.open)
  const reduced = useReducedMotion()
  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null
    const shell = document.getElementById('app-shell')
    const previousOverflow = document.body.style.overflow
    const previousPadding = document.body.style.paddingRight
    const gap = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    document.body.style.paddingRight = `${gap}px`
    shell?.setAttribute('inert', '')
    const focusable = () =>
      Array.from(
        ref.current?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select, textarea, video[controls], [tabindex="0"]',
        ) ?? [],
      ).filter((element) => element.getClientRects().length > 0)
    const frame = requestAnimationFrame(() => {
      const initial =
        ref.current?.querySelector<HTMLElement>('[data-autofocus]') ?? focusable()[0] ?? ref.current
      initial?.focus()
    })
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        close(null)
        return
      }
      if (event.key !== 'Tab') return
      const elements = focusable()
      const first = elements[0]
      const last = elements[elements.length - 1]
      if (!first) {
        event.preventDefault()
        ref.current?.focus()
        return
      }
      if (
        event.shiftKey &&
        (document.activeElement === first || !ref.current?.contains(document.activeElement))
      ) {
        event.preventDefault()
        last.focus()
      } else if (
        !event.shiftKey &&
        (document.activeElement === last || !ref.current?.contains(document.activeElement))
      ) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('keydown', onKey)
      shell?.removeAttribute('inert')
      document.body.style.overflow = previousOverflow
      document.body.style.paddingRight = previousPadding
      if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true })
    }
  }, [close])
  return createPortal(
    <motion.div
      className={`dialog-backdrop ${drawer ? 'drawer-backdrop' : ''}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.2 }}
      onClick={(event) => {
        if (event.target === event.currentTarget) close(null)
      }}
    >
      <motion.div
        className={`dialog-panel ${drawer ? 'drawer-panel' : ''} ${className}`}
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        initial={reduced ? false : drawer ? { x: '100%' } : { y: 24, scale: 0.97 }}
        animate={{ x: 0, y: 0, scale: 1 }}
        exit={drawer ? { x: '100%' } : { y: 12, opacity: 0 }}
        transition={{ duration: reduced ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        <button
          className="icon-button dialog-close"
          aria-label={`Close ${label.toLowerCase()}`}
          onClick={() => close(null)}
        >
          <X aria-hidden="true" focusable="false" size={21} />
        </button>
        {children}
      </motion.div>
    </motion.div>,
    document.body,
  )
}
