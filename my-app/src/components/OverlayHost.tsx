import { lazy, Suspense } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Play } from 'lucide-react'
import { useUI } from '../store/shop'
import { navLinks } from '../data/navigation'
import { Logo } from './Primitives'
import Dialog from './Dialog'

const MediaModal = lazy(() => import('./MediaModal'))
const CartDrawer = lazy(() => import('./CartDrawer'))
const SearchOverlay = lazy(() => import('./SearchOverlay'))

export default function OverlayHost() {
  const overlay = useUI((state) => state.overlay)
  const open = useUI((state) => state.open)
  const reduced = useReducedMotion()
  return (
    <Suspense
      fallback={
        <span className="loading-indicator" role="status">
          Focusing…
        </span>
      }
    >
      <AnimatePresence mode="wait">
        {overlay?.type === 'product' && (
          <MediaModal
            key={`product-${overlay.productId}`}
            productId={overlay.productId}
            color={overlay.color}
          />
        )}
        {overlay?.type === 'cart' && <CartDrawer key="cart" />}
        {overlay?.type === 'search' && <SearchOverlay key="search" />}
        {overlay?.type === 'menu' && (
          <Dialog key="menu" label="Navigation menu" className="mobile-menu">
            <Logo />
            <nav aria-label="Mobile navigation">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={reduced ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.06 }}
                  onClick={() => open(null)}
                >
                  <span>0{index + 1}</span>
                  {link.label}
                  <ArrowUpRight aria-hidden="true" focusable="false" size={24} />
                </motion.a>
              ))}
            </nav>
            <p>
              Precision in every lens.
              <br />
              Possibility in every view.
            </p>
          </Dialog>
        )}
        {overlay?.type === 'film' && (
          <Dialog key="film" label="Brand film" className="film-modal">
            <span className="eyebrow">
              <Play aria-hidden="true" focusable="false" size={12} /> A STUDY IN PERSPECTIVE
            </span>
            <h2>Clarity, in motion.</h2>
            <video
              src="/media/brand-film.mp4"
              poster="/media/hero-frame.svg"
              controls
              autoPlay={!reduced}
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Six-second animated eyewear concept film"
            />
            <p>Precision. Form. Possibility. An original motion study of our signature frame.</p>
          </Dialog>
        )}
        {overlay?.type === 'info' && (
          <Dialog key={`info-${overlay.title}`} label={overlay.title} className="info-modal">
            <span className="eyebrow">A LITTLE MORE CLARITY</span>
            <h2>{overlay.title}</h2>
            <p>{overlay.body}</p>
            <button className="button button-outline" onClick={() => open(null)}>
              Got it <ArrowUpRight aria-hidden="true" focusable="false" size={16} />
            </button>
          </Dialog>
        )}
      </AnimatePresence>
    </Suspense>
  )
}
