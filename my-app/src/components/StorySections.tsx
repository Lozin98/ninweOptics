import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Feather,
  Focus,
  Layers3,
  Monitor,
  Plus,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  ScanEye,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { products } from '../data/products'
import { formatPrice } from '../lib/config'
import { useUI } from '../store/shop'
import { Eyebrow, Reveal, ShopLink } from './Primitives'

const features = [
  {
    icon: Monitor,
    number: '01',
    title: 'A softer screen time.',
    subtitle: 'BLUE-LIGHT FILTERING',
    description:
      'An optional lens coating that filters a portion of blue-violet light. A considered choice for your digital routine.',
    className: 'blue-feature',
  },
  {
    icon: Sparkles,
    number: '02',
    title: 'Clarity without distraction.',
    subtitle: 'ANTI-REFLECTIVE FINISH',
    description:
      'Designed to reduce distracting lens reflections, letting more of the world—and more of you—come through.',
    className: 'mint-feature',
  },
  {
    icon: Sun,
    number: '03',
    title: 'Made for brighter days.',
    subtitle: 'UV400 LENS OPTIONS',
    description:
      'Choose lenses specified for ultraviolet protection. Confirm the right lens and coating with your eye care professional.',
    className: 'violet-feature',
  },
  {
    icon: Feather,
    number: '04',
    title: 'Less weight. More freedom.',
    subtitle: 'TITANIUM FRAME OPTIONS',
    description:
      'Clean profiles, considered balance, and lightweight material options. Designed to become part of your everyday.',
    className: 'amber-feature',
  },
]

export function Spotlight() {
  const open = useUI((state) => state.open)
  const product = products[1]
  return (
    <section className="spotlight-section page-width" aria-labelledby="spotlight-heading">
      <Reveal className="spotlight-panel">
        <div className="spotlight-art">
          <span className="spotlight-edition">THE ART OF LESS</span>
          <div className="spotlight-circle" />
          <img
            src="/media/atlas-air-silver.svg"
            alt="Atlas Air in Silver, a delicate rounded optical frame"
            width="800"
            height="520"
            loading="lazy"
          />
          <div className="spotlight-art-bottom">
            <span>ATLAS AIR / SILVER</span>
            <span>
              FORM MEETS FUNCTION <Plus aria-hidden="true" focusable="false" size={12} />
            </span>
          </div>
        </div>
        <div className="spotlight-copy">
          <Eyebrow>LESS FRAME. MORE POSSIBILITY.</Eyebrow>
          <h2 id="spotlight-heading">
            Feel almost nothing.
            <br />
            <span className="muted-heading">See almost everything.</span>
          </h2>
          <p>
            Meet Atlas Air. A study in precision, with a barely-there silhouette and a whole new
            perspective on everyday comfort.
          </p>
          <div className="spotlight-specs">
            <span>
              <Feather aria-hidden="true" focusable="false" size={17} />
              Considered balance
            </span>
            <span>
              <Focus aria-hidden="true" focusable="false" size={17} />
              Progressive-ready
            </span>
          </div>
          <button
            className="button button-primary"
            onClick={() => open({ type: 'product', productId: product.id, color: 'Silver' })}
          >
            Discover Atlas Air <ArrowUpRight aria-hidden="true" focusable="false" size={16} />
          </button>
          <span className="spotlight-price">
            A clearer outlook, from {formatPrice(product.price)}
          </span>
        </div>
      </Reveal>
    </section>
  )
}

export function Technology() {
  return (
    <section className="technology-section section-space page-width" id="technology">
      <Reveal className="section-heading">
        <div>
          <Eyebrow>INNOVATION YOU CAN SEE</Eyebrow>
          <h2>
            Small details.
            <br />A remarkable difference<span className="mint-text">.</span>
          </h2>
        </div>
        <p className="section-description">
          The science behind a better point of view.
          <br />
          Explore the possibilities in every lens.
        </p>
      </Reveal>
      <div className="technology-grid">
        {features.map((feature, index) => (
          <Reveal
            className={`technology-card ${feature.className}`}
            delay={index * 0.08}
            key={feature.title}
          >
            <div className="technology-card-top">
              <span className="tech-icon">
                <feature.icon aria-hidden="true" focusable="false" size={25} strokeWidth={1.4} />
              </span>
              <span>{feature.number} /</span>
            </div>
            <span className="tech-eyebrow">{feature.subtitle}</span>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
            <span className="tech-line" />
          </Reveal>
        ))}
      </div>
      <p className="technology-note">
        Illustrative product options. Lens specifications and suitability must be verified with your
        eye care professional.
      </p>
    </section>
  )
}

const stories = [
  {
    quote:
      'The first thing I noticed? I stopped noticing my glasses. Light, beautifully simple, and just my kind of everyday.',
    name: 'Alex M.',
    role: 'Designer · Aura One',
    initials: 'AM',
    color: 'mint',
    label: 'Comfort that stays with you.',
  },
  {
    quote:
      'From the first meeting to the last page of a book, these are the frames I keep reaching for. Everything feels considered.',
    name: 'Sam R.',
    role: 'Architect · Atlas Air',
    initials: 'SR',
    color: 'violet',
    label: 'Designed for your everyday.',
  },
  {
    quote:
      'Clean lines, a beautiful finish, and a frame that feels like me. A small detail that changes the way I start my day.',
    name: 'Jordan L.',
    role: 'Photographer · Vertex',
    initials: 'JL',
    color: 'blue',
    label: 'A perspective of your own.',
  },
]

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduced = useReducedMotion()
  useEffect(() => {
    if (paused || reduced) return
    const timer = window.setInterval(
      () => setIndex((current) => (current + 1) % stories.length),
      8000,
    )
    return () => window.clearInterval(timer)
  }, [paused, reduced])
  const story = stories[index]
  return (
    <section className="testimonials-section page-width" id="about">
      <Reveal className="testimonial-panel">
        <div className="testimonial-intro">
          <Eyebrow>A HUMAN PERSPECTIVE</Eyebrow>
          <h2>
            Better vision.
            <br />
            Beautifully personal.
          </h2>
          <p>
            Thoughtfully made eyewear for the people
            <br className="desktop-break" /> and moments that make life yours.
          </p>
          <span className="sample-label">ILLUSTRATIVE CUSTOMER STORIES</span>
        </div>
        <div
          className="testimonial-content"
          role="region"
          aria-roledescription="carousel"
          aria-label="Illustrative customer stories"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false)
          }}
        >
          <div className="quote-top">
            <div className="stars" role="img" aria-label="Illustrative five-star rating">
              {Array.from({ length: 5 }, (_, i) => (
                <Star aria-hidden="true" focusable="false" key={i} size={12} fill="currentColor" />
              ))}
            </div>
            <span>“</span>
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={index}
              initial={reduced ? false : { opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.2 }}
              aria-live={paused ? 'polite' : 'off'}
            >
              <blockquote>{story.quote}</blockquote>
              <div className="reviewer">
                <span className={`avatar ${story.color}`}>{story.initials}</span>
                <span>
                  <strong>{story.name}</strong>
                  <small>{story.role}</small>
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="carousel-bottom">
            <div className="carousel-dots">
              {stories.map((item, i) => (
                <button
                  key={item.name}
                  aria-label={`Show story ${i + 1}`}
                  aria-pressed={i === index}
                  className={i === index ? 'active' : ''}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>
            <div className="carousel-controls">
              <button
                className="icon-button"
                aria-label="Previous story"
                onClick={() => setIndex((index + stories.length - 1) % stories.length)}
              >
                <ArrowLeft aria-hidden="true" focusable="false" size={16} />
              </button>
              <button
                className="icon-button"
                aria-label="Next story"
                onClick={() => setIndex((index + 1) % stories.length)}
              >
                <ArrowRight aria-hidden="true" focusable="false" size={16} />
              </button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

const principles = [
  { icon: ScanEye, label: 'PRECISION OPTICS' },
  { icon: Feather, label: 'CONSIDERED MATERIALS' },
  { icon: Layers3, label: 'ADVANCED LENS OPTIONS' },
  { icon: ShieldCheck, label: 'CARE IN EVERY DETAIL' },
  { icon: Focus, label: 'A PERSONAL PERSPECTIVE' },
]
export function BrandMarquee() {
  return (
    <div className="principles-marquee" role="group" aria-label="Our design principles">
      <div className="marquee-track">
        {[0, 1].map((repeat) => (
          <div className="marquee-group" key={repeat} aria-hidden={repeat === 1}>
            {principles.map((principle) => (
              <span key={principle.label}>
                <principle.icon aria-hidden="true" focusable="false" size={23} strokeWidth={1.2} />
                {principle.label}
                <Plus aria-hidden="true" focusable="false" size={14} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export function FinalCTA() {
  return (
    <section className="cta-section page-width">
      <Reveal className="cta-panel">
        <div className="cta-orbit" />
        <div>
          <Eyebrow>YOUR NEXT CHAPTER STARTS HERE</Eyebrow>
          <h2>
            A fresh frame.
            <br />A whole new perspective.
          </h2>
          <p>Find the pair that feels like you.</p>
        </div>
        <ShopLink>Find Your Frame</ShopLink>
        <span className="cta-coordinate">FOCUS ON WHAT MATTERS.</span>
      </Reveal>
    </section>
  )
}
