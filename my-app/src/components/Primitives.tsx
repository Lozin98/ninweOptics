import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { Aperture, ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { BRAND } from '../lib/config'

export function Logo({ small = false }: { small?: boolean }) {
  return (
    <span className={`logo ${small ? 'logo-small' : ''}`}>
      <span className="logo-symbol">
        <Aperture aria-hidden="true" focusable="false" strokeWidth={1.65} />
      </span>
      {BRAND.name}
      <span className="logo-period">.</span>
    </span>
  )
}

export function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const reduced = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 24, filter: 'blur(4px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-35px' }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="eyebrow">
      <span />
      {children}
    </div>
  )
}

export function ShopLink({
  children = 'Explore the collection',
  className = '',
}: {
  children?: ReactNode
  className?: string
}) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 210, damping: 18 })
  const springY = useSpring(y, { stiffness: 210, damping: 18 })
  const reduced = useReducedMotion()
  return (
    <motion.a
      className={`button button-primary ${className}`}
      href="#collections"
      style={{ x: springX, y: springY }}
      onPointerMove={(event) => {
        if (reduced || event.pointerType !== 'mouse') return
        const rect = event.currentTarget.getBoundingClientRect()
        x.set((event.clientX - rect.left - rect.width / 2) * 0.08)
        y.set((event.clientY - rect.top - rect.height / 2) * 0.12)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
      <ArrowUpRight aria-hidden="true" focusable="false" size={17} />
    </motion.a>
  )
}
