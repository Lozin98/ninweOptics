import { animate, motion, useInView, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Check, Play, ScanLine, ShieldCheck, Sparkles } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useTilt } from '../hooks/useTilt'
import { useUI } from '../store/shop'
import { Eyebrow, ShopLink } from './Primitives'

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const reduced = useReducedMotion()
  const [display, setDisplay] = useState(reduced ? value : 0)
  useEffect(() => {
    if (!inView) return
    const animation = animate(0, value, {
      duration: reduced ? 0 : 1.8,
      ease: 'easeOut',
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    })
    return () => animation.stop()
  }, [inView, value, reduced])
  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  )
}

export default function Hero() {
  const tilt = useTilt(13)
  const open = useUI((state) => state.open)
  const reduced = useReducedMotion()
  return (
    <section id="home" className="hero-section">
      <div className="hero-mesh" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-content page-width">
        <div className="hero-copy">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Eyebrow>THE NEXT GENERATION OF EYEWEAR</Eyebrow>
          </motion.div>
          <h1>
            {['See beyond.', 'Live clearer.'].map((line, index) => (
              <span className={`headline-line ${index === 1 ? 'gradient-text' : ''}`} key={line}>
                <motion.span
                  initial={reduced ? false : { y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 0.9,
                    delay: 0.25 + index * 0.13,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            className="hero-description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55 }}
          >
            Precision-engineered eyewear. Exceptional clarity.
            <br className="desktop-break" /> Designed for your eyes. Made for your world.
          </motion.p>
          <motion.div
            className="hero-buttons"
            initial={reduced ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65 }}
          >
            <ShopLink>Shop Collection</ShopLink>
            <button className="film-button" onClick={() => open({ type: 'film' })}>
              <span className="play-ring">
                <Play aria-hidden="true" focusable="false" size={12} fill="currentColor" />
              </span>
              Watch Film<span className="film-duration">0:06</span>
            </button>
          </motion.div>
          <div className="hero-proof">
            <span className="proof-check">
              <ShieldCheck aria-hidden="true" focusable="false" size={15} />
            </span>
            Considered design
            <span className="tiny-dot" />
            Precision lens options
            <span className="tiny-dot" />A personal fit
          </div>
          <div className="hero-stats">
            <div>
              <strong>
                <Counter value={14} suffix="" />
              </strong>
              <span>Distinctive frames</span>
            </div>
            <div>
              <strong>
                <Counter value={6} suffix="" />
              </strong>
              <span>Ways to see</span>
            </div>
            <div>
              <strong>
                <Counter value={3} suffix="" />
              </strong>
              <span>Signature finishes</span>
            </div>
          </div>
        </div>
        <div className="hero-stage">
          <div className="orbital orbital-one" />
          <div className="orbital orbital-two" />
          <div className="orbital orbital-three" />
          <div className="stage-cross cross-one">+</div>
          <div className="stage-cross cross-two">+</div>
          <div className="stage-cross cross-three">+</div>
          <div className="stage-label">
            <span className="live-dot" /> PRECISION SERIES / 01
          </div>
          <motion.div className="hero-glasses" {...tilt}>
            <motion.img
              src="/media/hero-frame.svg"
              width="800"
              height="520"
              alt="Aura One titanium-style glasses with translucent teal lenses and sculpted dark frames"
              fetchPriority="high"
              animate={reduced ? {} : { y: [0, -12, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>
          <div className="lens-callout">
            <span className="callout-point" />
            <span className="callout-line" />
            <div>
              <ScanLine aria-hidden="true" focusable="false" size={14} />
              <span>
                CLARITY, REDEFINED<small>Precision optical lenses</small>
              </span>
            </div>
          </div>
          <div className="material-callout">
            <span className="live-dot" /> Engineered to feel weightless
          </div>
          <button
            className="hero-product-label"
            onClick={() => open({ type: 'product', productId: 'aura-one', color: 'Obsidian' })}
          >
            <span className="product-label-icon">
              <Sparkles aria-hidden="true" focusable="false" size={17} />
            </span>
            <span>
              <strong>Meet Aura One</strong>
              <small>Our signature. Your perspective.</small>
            </span>
            <ArrowUpRight aria-hidden="true" focusable="false" size={19} />
          </button>
          <span className="stage-coordinate">35° 41′ N &nbsp; / &nbsp; A NEW POINT OF VIEW</span>
          {[0, 1, 2, 3, 4, 5].map((index) => (
            <span key={index} className={`particle particle-${index}`} aria-hidden="true" />
          ))}
        </div>
      </div>
      <div className="hero-bottom page-width">
        <a href="#collections">
          <span className="scroll-mouse">
            <span />
          </span>
          SCROLL TO DISCOVER
          <ArrowDown aria-hidden="true" focusable="false" size={13} />
        </a>
        <span>
          <span className="live-dot" /> MADE FOR A CLEARER TOMORROW
        </span>
      </div>
      <div className="trust-strip">
        <div className="page-width">
          <span>
            <ShieldCheck aria-hidden="true" focusable="false" />
            Precision-first design
          </span>
          <span>
            <ScanLine aria-hidden="true" focusable="false" />
            Prescription-ready frames
          </span>
          <span>
            <Check aria-hidden="true" focusable="false" />
            Thoughtfully selected materials
          </span>
          <span>
            <Sparkles aria-hidden="true" focusable="false" />
            Every detail, considered
          </span>
        </div>
      </div>
    </section>
  )
}
