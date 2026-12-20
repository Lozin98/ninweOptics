import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Plus, Video } from 'lucide-react'
import { useState } from 'react'
import type { Product } from '../data/products'
import { useTilt } from '../hooks/useTilt'
import { formatPrice } from '../lib/config'
import { useCart, useUI } from '../store/shop'
import ColorSwatches from './ColorSwatches'

export default function ProductCard({ product, index }: { product: Product; index: number }) {
  const [selected, setSelected] = useState(0)
  const tilt = useTilt(5)
  const open = useUI((state) => state.open)
  const added = useUI((state) => state.added)
  const addItem = useCart((state) => state.addItem)
  const color = product.colors[selected]
  return (
    <motion.article
      layout
      className="product-card"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.035, 0.2) }}
      data-testid={`product-${product.id}`}
    >
      <motion.div className="product-visual" {...tilt}>
        <span className={`product-tag ${product.tag === 'Bestseller' ? 'mint-tag' : ''}`}>
          {product.tag}
        </span>
        {color.media.some((media) => media.type === 'video') && (
          <span className="video-indicator" title="Video preview available">
            <Video aria-hidden="true" focusable="false" size={13} />
          </span>
        )}
        <button
          className="product-image-button"
          aria-label={`View ${product.name}`}
          onClick={() => open({ type: 'product', productId: product.id, color: color.name })}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={selected}
              src={color.media[0].src}
              alt={`${product.name} glasses in ${color.name}`}
              width="800"
              height="520"
              loading="lazy"
              decoding="async"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
            />
          </AnimatePresence>
          <span className="quick-view">
            Explore frame <ArrowUpRight aria-hidden="true" focusable="false" size={14} />
          </span>
        </button>
        <div className="product-floor" />
      </motion.div>
      <div className="product-details">
        <div className="product-category">
          {product.category}
          <span> / </span>PRECISION SERIES
        </div>
        <div className="product-title-row">
          <h3>
            <button
              onClick={() => open({ type: 'product', productId: product.id, color: color.name })}
            >
              {product.name}
            </button>
          </h3>
          <span className="product-price">{formatPrice(product.price, product.currency)}</span>
        </div>
        <div className="product-bottom">
          <ColorSwatches product={product} selected={selected} onChange={setSelected} compact />
          <button
            className="add-button"
            aria-label={`Add ${product.name} in ${color.name} to bag`}
            onClick={() => {
              addItem(product.id, color.name)
              added(product.name, color.name)
            }}
          >
            <Plus aria-hidden="true" focusable="false" size={18} />
          </button>
        </div>
      </div>
    </motion.article>
  )
}
