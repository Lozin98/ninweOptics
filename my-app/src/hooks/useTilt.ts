import { useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import type { PointerEvent } from 'react'

export function useTilt(amount = 5) {
  const reduced = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(x, { stiffness: 180, damping: 24 })
  const rotateY = useSpring(y, { stiffness: 180, damping: 24 })
  return {
    style: { rotateX, rotateY, transformPerspective: 1000 },
    onPointerMove: (event: PointerEvent<HTMLElement>) => {
      if (reduced || event.pointerType !== 'mouse') return
      const rect = event.currentTarget.getBoundingClientRect()
      x.set((-(event.clientY - rect.top - rect.height / 2) / rect.height) * amount)
      y.set(((event.clientX - rect.left - rect.width / 2) / rect.width) * amount)
    },
    onPointerLeave: () => {
      x.set(0)
      y.set(0)
    },
  }
}
