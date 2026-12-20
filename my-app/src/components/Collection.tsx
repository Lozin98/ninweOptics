import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, SlidersHorizontal } from 'lucide-react'
import { useMemo, useState } from 'react'
import { categories, products } from '../data/products'
import type { Category } from '../data/products'
import ProductCard from './ProductCard'
import { Eyebrow, Reveal } from './Primitives'

export default function Collection() {
  const [category, setCategory] = useState<Category>('All')
  const [expanded, setExpanded] = useState(false)
  const [sort, setSort] = useState('featured')
  const filtered = useMemo(() => {
    const result = products.filter((product) => category === 'All' || product.category === category)
    if (sort === 'price-asc') result.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') result.sort((a, b) => b.price - a.price)
    return result
  }, [category, sort])
  const shown = category === 'All' && !expanded ? filtered.slice(0, 4) : filtered
  return (
    <section className="collection-section section-space page-width" id="collections">
      <Reveal className="section-heading">
        <div>
          <Eyebrow>FIND YOUR FOCUS</Eyebrow>
          <h2>
            Extraordinary vision.
            <br />
            Everyday style<span className="mint-text">.</span>
          </h2>
        </div>
        <div className="section-heading-aside">
          <p>
            Made for the way you see.
            <br />
            Designed for the way you live.
          </p>
          <button
            className="text-link"
            onClick={() => {
              setCategory('All')
              setExpanded(true)
            }}
          >
            View all frames <ArrowUpRight aria-hidden="true" focusable="false" size={16} />
          </button>
        </div>
      </Reveal>
      <div className="collection-controls">
        <div className="category-filters" role="group" aria-label="Filter by lens category">
          {categories.map((item) => (
            <button
              key={item}
              className={`filter-pill ${category === item ? 'selected' : ''}`}
              aria-pressed={category === item}
              onClick={() => {
                setCategory(item)
                setExpanded(false)
              }}
            >
              {item}
              {item === 'All' && <span>{products.length}</span>}
            </button>
          ))}
        </div>
        <div className="sort-control">
          <SlidersHorizontal aria-hidden="true" focusable="false" size={14} />
          <label className="sr-only" htmlFor="sort">
            Sort products
          </label>
          <select id="sort" value={sort} onChange={(event) => setSort(event.target.value)}>
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
        </div>
      </div>
      <div className="sr-only" role="status">
        {filtered.length} frames in {category}
      </div>
      <motion.div layout className="product-grid">
        <AnimatePresence mode="popLayout">
          {shown.map((product, index) => (
            <ProductCard product={product} key={product.id} index={index} />
          ))}
        </AnimatePresence>
      </motion.div>
      <div className="collection-bottom">
        <span>YOUR PERSPECTIVE. YOUR PERFECT PAIR.</span>
        {category === 'All' && !expanded ? (
          <button className="text-link" onClick={() => setExpanded(true)}>
            Discover all {products.length} frames{' '}
            <ArrowDown aria-hidden="true" focusable="false" size={15} />
          </button>
        ) : (
          <span className="result-count">{shown.length} considered designs</span>
        )}
      </div>
    </section>
  )
}
