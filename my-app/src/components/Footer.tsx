import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Check, Instagram, Mail, MapPin } from 'lucide-react'
import { useState } from 'react'
import { BRAND } from '../lib/config'
import { useUI } from '../store/shop'
import { Logo } from './Primitives'

const information: Record<string, string> = {
  'Our story':
    'We believe eyewear should bring clarity to your life and confidence to your everyday. This concept collection explores the meeting point of precision optics, thoughtful materials, and personal expression.',
  'Frame guide':
    'Check the measurements inside your current frame: lens width, bridge width, and temple length, usually shown as three numbers such as 52–18–145. Compare them with a professionally fitted pair. These demo frames do not have verified sizing; ask your optician about your fit before ordering real prescription eyewear.',
  'Lens guide':
    'Single-vision lenses address one viewing distance. Progressive lenses combine multiple viewing distances. Photochromic lenses change tint in response to light conditions. Available coatings may include anti-reflective or blue-light filtering options. Your eye care professional can recommend a suitable prescription and lens specification.',
  'Care & cleaning':
    'Rinse real eyewear with lukewarm water, use a lens-safe cleaner, and dry gently with a clean microfiber cloth. Avoid household glass cleaner, high heat, and placing lenses face down. Follow the frame and lens manufacturer’s care instructions.',
  'Shipping & returns':
    'This is a local storefront demonstration. No orders are placed, no payments are accepted, and no items are shipped. Shipping and return policies would be provided by the retailer before a real purchase.',
  'Privacy policy':
    'This app runs locally. Your shopping bag is saved in this browser’s localStorage. Search and newsletter form values stay in the browser; no newsletter address is stored or transmitted. There are no analytics, remote fonts, or third-party media requests. Clear this site’s browser storage to remove your saved bag.',
  'Terms of use':
    'This storefront is a design and interaction demonstration. Products, prices, imagery, stories, and specifications are illustrative. It is not a medical device retailer, a prescription service, or a checkout. No purchase contract is created by using the shopping bag.',
  Accessibility:
    'Use the keyboard to navigate links, buttons, color choices, search, and shopping bag controls. Escape closes dialogs. Tab stays within an open dialog. The interface follows your system’s reduced-motion preference. If a feature is difficult to use, this local source can be adjusted to your accessibility needs.',
  'Get in touch':
    'This is a local brand concept, so there is no staffed support inbox or real shop address. For prescription and eye health questions, consult your eye care professional.',
  Instagram:
    'The brand’s social profile has not been connected. This demo does not open or send data to a social network.',
  Pinterest:
    'The brand’s inspiration board has not been connected. Explore the collection here to find your favorite frame.',
}

export default function Footer() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const open = useUI((state) => state.open)
  const info = (title: string) => open({ type: 'info', title, body: information[title] })
  return (
    <footer id="contact" className="site-footer">
      <div className="page-width">
        <div className="newsletter-row">
          <div>
            <span className="eyebrow">A CLEARER INBOX</span>
            <h3>A little perspective, delivered.</h3>
            <p>New frames, fresh ideas, and a closer look at what’s next.</p>
          </div>
          <div className="newsletter-wrapper">
            <AnimatePresence mode="wait">
              {success ? (
                <motion.div
                  key="success"
                  className="newsletter-success"
                  role="status"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <span>
                    <Check aria-hidden="true" focusable="false" size={19} />
                  </span>
                  <div>
                    Looking good.<small>Demo complete. Your email was not stored or sent.</small>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  noValidate
                  onSubmit={(event) => {
                    event.preventDefault()
                    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
                      setError('Please enter a valid email address.')
                      return
                    }
                    setError('')
                    setEmail('')
                    setSuccess(true)
                  }}
                >
                  <label className="sr-only" htmlFor="newsletter-email">
                    Email address
                  </label>
                  <div className={`newsletter-field ${error ? 'has-error' : ''}`}>
                    <Mail aria-hidden="true" focusable="false" size={17} />
                    <input
                      id="newsletter-email"
                      type="email"
                      placeholder="Your email address"
                      autoComplete="email"
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value)
                        setError('')
                      }}
                      aria-invalid={Boolean(error)}
                      aria-describedby="newsletter-feedback"
                    />
                    <button aria-label="Subscribe to newsletter" type="submit">
                      <ArrowRight aria-hidden="true" focusable="false" size={19} />
                    </button>
                  </div>
                  <p
                    className={error ? 'form-error' : 'newsletter-note'}
                    id="newsletter-feedback"
                    aria-live="polite"
                  >
                    {error || 'A local preview. No email will be sent or stored.'}
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home" aria-label={`${BRAND.name}. back to home`}>
              <Logo />
            </a>
            <p>
              Precision in every detail.
              <br />
              Possibility in every view.
              <br />
              {BRAND.tagline}
            </p>
            <div className="social-links">
              <button aria-label="Instagram information" onClick={() => info('Instagram')}>
                <Instagram aria-hidden="true" focusable="false" size={14} />
                <ArrowUpRight aria-hidden="true" focusable="false" size={12} />
              </button>
              <button aria-label="Pinterest information" onClick={() => info('Pinterest')}>
                <svg
                  aria-hidden="true"
                  focusable="false"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="m9 20 3-13m-1 8c8 4 9-10 2-10-6 0-8 7-4 10" />
                </svg>
                <ArrowUpRight aria-hidden="true" focusable="false" size={12} />
              </button>
            </div>
          </div>
          <div className="footer-column">
            <h4>Explore</h4>
            <a href="#collections">All eyewear</a>
            <a href="#collections">Our collections</a>
            <button onClick={() => info('Frame guide')}>Frame guide</button>
            <button onClick={() => info('Lens guide')}>Lens guide</button>
          </div>
          <div className="footer-column">
            <h4>Company</h4>
            <button onClick={() => info('Our story')}>Our story</button>
            <a href="#technology">Our technology</a>
            <a href="#about">Our perspective</a>
            <button onClick={() => info('Get in touch')}>Get in touch</button>
          </div>
          <div className="footer-column">
            <h4>Here to help</h4>
            <button onClick={() => info('Care & cleaning')}>Care & cleaning</button>
            <button onClick={() => info('Shipping & returns')}>Shipping & returns</button>
            <button onClick={() => info('Accessibility')}>Accessibility</button>
            <button className="footer-email" onClick={() => info('Get in touch')}>
              <Mail aria-hidden="true" focusable="false" size={13} />
              {BRAND.email}
            </button>
          </div>
          <div className="footer-column">
            <h4>The fine print</h4>
            <button onClick={() => info('Privacy policy')}>Privacy policy</button>
            <button onClick={() => info('Terms of use')}>Terms of use</button>
            <span className="local-note">
              <MapPin aria-hidden="true" focusable="false" size={13} />
              Designed for everywhere.
            </span>
            <span className="demo-label">A LOCAL STOREFRONT CONCEPT</span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {BRAND.name}. A new perspective.
          </span>
          <span>Consult your eye care professional before purchasing prescription eyewear.</span>
          <a href="#home">
            BACK TO TOP <ArrowUpRight aria-hidden="true" focusable="false" size={13} />
          </a>
        </div>
      </div>
    </footer>
  )
}
