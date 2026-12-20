import { motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { ArrowUpRight, Menu, Search, ShoppingBag } from 'lucide-react'
import { useState } from 'react'
import { useCart, useUI } from '../store/shop'
import { Logo } from './Primitives'
import { BRAND } from '../lib/config'
import { navLinks } from '../data/navigation'

export default function Navbar() {
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('Home')
  const count = useCart((state) => state.items.reduce((sum, item) => sum + item.quantity, 0))
  const open = useUI((state) => state.open)
  const cartPulse = useUI((state) => state.cartPulse)
  useMotionValueEvent(scrollY, 'change', (latest) => {
    const delta = latest - (scrollY.getPrevious() ?? 0)
    if (Math.abs(delta) > 3) setHidden(latest > 180 && delta > 0)
    setScrolled(latest > 20)
  })
  return (
    <>
      <div className="announcement">
        <span>Precision in every lens. Possibility in every view.</span>
        <a href="#collections">
          Meet your next perspective <ArrowUpRight aria-hidden="true" focusable="false" size={12} />
        </a>
      </div>
      <motion.header
        className={`site-header ${scrolled ? 'scrolled' : ''}`}
        animate={{ y: hidden ? '-110%' : 0 }}
        transition={{ duration: 0.25 }}
        onFocusCapture={() => setHidden(false)}
      >
        <div className="nav-inner page-width">
          <a href="#home" aria-label={`${BRAND.name}. home`} onClick={() => setActive('Home')}>
            <Logo />
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a
                key={link.label}
                className={active === link.label ? 'active' : ''}
                href={link.href}
                onClick={() => setActive(link.label)}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="nav-actions">
            <button
              className="icon-button"
              aria-label="Search products"
              onClick={() => open({ type: 'search' })}
            >
              <Search aria-hidden="true" focusable="false" size={19} />
            </button>
            <span className="nav-divider" />
            <motion.button
              key={cartPulse}
              className="icon-button cart-button"
              aria-label={`Open shopping bag, ${count} items`}
              onClick={() => open({ type: 'cart' })}
              animate={cartPulse ? { scale: [1, 1.2, 1] } : { scale: 1 }}
              transition={{ duration: 0.4 }}
            >
              <ShoppingBag aria-hidden="true" focusable="false" size={19} />
              <motion.span
                key={count}
                className="cart-count"
                initial={{ scale: 0.6 }}
                animate={{ scale: 1 }}
              >
                {count}
              </motion.span>
            </motion.button>
            <button
              className="icon-button mobile-menu-button"
              aria-label="Open navigation menu"
              onClick={() => open({ type: 'menu' })}
            >
              <Menu aria-hidden="true" focusable="false" size={23} />
            </button>
          </div>
        </div>
      </motion.header>
    </>
  )
}
