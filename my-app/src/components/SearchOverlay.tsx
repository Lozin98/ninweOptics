import { ArrowUpRight, Search, SearchX } from 'lucide-react'
import { useState } from 'react'
import { products } from '../data/products'
import { formatPrice } from '../lib/config'
import { useUI } from '../store/shop'
import Dialog from './Dialog'

export default function SearchOverlay() {
  const [query, setQuery] = useState('')
  const open = useUI((state) => state.open)
  const results = products.filter((product) =>
    product.name.toLowerCase().includes(query.trim().toLowerCase()),
  )
  return (
    <Dialog label="Search eyewear" className="search-modal">
      <span className="eyebrow">FIND YOUR NEXT PERSPECTIVE</span>
      <h2>What catches your eye?</h2>
      <div className="search-field">
        <Search aria-hidden="true" focusable="false" size={21} />
        <label className="sr-only" htmlFor="product-search">
          Search by product name
        </label>
        <input
          id="product-search"
          data-autofocus
          type="search"
          autoComplete="off"
          placeholder="Search frames, e.g. Aura One"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>
      <div className="search-results-heading">
        <span>{query ? 'SEARCH RESULTS' : 'EXPLORE OUR FRAMES'}</span>
        <span role="status">
          {results.length} {results.length === 1 ? 'frame' : 'frames'}
        </span>
      </div>
      <div className="search-results">
        {results.length ? (
          results.map((product) => (
            <button
              className="search-result"
              key={product.id}
              onClick={() =>
                open({ type: 'product', productId: product.id, color: product.colors[0].name })
              }
            >
              <img
                src={product.colors[0].media[0].src}
                width="104"
                height="68"
                alt=""
                loading="lazy"
              />
              <span>
                <strong>{product.name}</strong>
                <small>{product.category}</small>
              </span>
              <span className="search-price">{formatPrice(product.price)}</span>
              <ArrowUpRight aria-hidden="true" focusable="false" size={17} />
            </button>
          ))
        ) : (
          <div className="search-empty">
            <SearchX aria-hidden="true" focusable="false" size={32} />
            <h3>No frames found.</h3>
            <p>Try a name like “Aura”, “Atlas”, or “Nova”.</p>
            <button className="text-link" onClick={() => setQuery('')}>
              Show all frames <ArrowUpRight aria-hidden="true" focusable="false" size={15} />
            </button>
          </div>
        )}
      </div>
    </Dialog>
  )
}
