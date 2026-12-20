import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { Check, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useUI } from '../store/shop'
import { Logo } from './Primitives'

export function Toast() {
  const toast = useUI((state) => state.toast)
  const pulse = useUI((state) => state.cartPulse)
  const clearToast = useUI((state) => state.clearToast)
  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(clearToast, 4200)
    return () => window.clearTimeout(timer)
  }, [toast, pulse, clearToast])
  return (
    <div className="toast-region" role="status" aria-live="polite" aria-atomic="true">
      <AnimatePresence>
        {toast && (
          <motion.div
            className="toast"
            key={`${toast}-${pulse}`}
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10 }}
          >
            <span className="toast-check">
              <Check aria-hidden="true" focusable="false" size={17} />
            </span>
            <span>{toast}</span>
            <button className="icon-button" aria-label="Dismiss notification" onClick={clearToast}>
              <X aria-hidden="true" focusable="false" size={15} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Intro() {
  const reduced = useReducedMotion()
  const [visible, setVisible] = useState(() => {
    try {
      return sessionStorage.getItem('optics-intro') !== 'seen'
    } catch {
      return true
    }
  })
  useEffect(() => {
    const timer = window.setTimeout(
      () => {
        setVisible(false)
        try {
          sessionStorage.setItem('optics-intro', 'seen')
        } catch {
          /* Optional cosmetic preference. */
        }
      },
      reduced ? 0 : 1000,
    )
    return () => window.clearTimeout(timer)
  }, [reduced])
  return (
    <AnimatePresence>
      {visible && !reduced && (
        <motion.div
          className="intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <motion.div
            initial={{ filter: 'blur(10px)', scale: 0.9 }}
            animate={{ filter: 'blur(0px)', scale: 1 }}
            transition={{ duration: 0.65 }}
          >
            <Logo />
            <span className="intro-caption">A NEW PERSPECTIVE</span>
          </motion.div>
          <button
            onClick={() => {
              setVisible(false)
              try {
                sessionStorage.setItem('optics-intro', 'seen')
              } catch {
                /* Optional cosmetic preference. */
              }
            }}
          >
            Skip intro <ArrowIcon />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
function ArrowIcon() {
  return <span aria-hidden="true">↗</span>
}

export function CursorGlow() {
  const reduced = useReducedMotion()
  const x = useMotionValue(-500)
  const y = useMotionValue(-500)
  const springX = useSpring(x, { damping: 35, stiffness: 180 })
  const springY = useSpring(y, { damping: 35, stiffness: 180 })
  useEffect(() => {
    if (reduced || !window.matchMedia('(pointer: fine)').matches) return
    const move = (event: PointerEvent) => {
      x.set(event.clientX - 160)
      y.set(event.clientY - 160)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [x, y, reduced])
  return reduced ? null : (
    <motion.div aria-hidden="true" className="cursor-glow" style={{ x: springX, y: springY }} />
  )
}
