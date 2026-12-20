import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { findProduct } from '../data/products'
import { formatPrice } from '../lib/config'
import { useCart, useUI } from '../store/shop'
import Dialog from './Dialog'

export default function CartDrawer() {
  const { items, changeQuantity, removeItem, storageAvailable } = useCart()
  const open = useUI((state) => state.open)
  const notify = useUI((state) => state.notify)
  const count = items.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = items.reduce(
    (sum, item) => sum + (findProduct(item.productId)?.price ?? 0) * item.quantity,
    0,
  )
  return (
    <Dialog label="Shopping bag" drawer>
      <div className="drawer-heading">
        <span className="eyebrow">YOUR NEXT PERSPECTIVE</span>
        <h2>
          Your bag<span>{count}</span>
        </h2>
      </div>
      {items.length ? (
        <>
          <div className="cart-items">
            <AnimatePresence initial={false}>
              {items.map((item) => {
                const product = findProduct(item.productId)!
                const color = product.colors.find((color) => color.name === item.color)!
                return (
                  <motion.div
                    layout
                    className="cart-item"
                    key={`${item.productId}-${item.color}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 30 }}
                  >
                    <div className="cart-thumbnail">
                      <img
                        src={color.media[0].src}
                        alt={`${product.name} in ${color.name}`}
                        width="120"
                        height="90"
                      />
                    </div>
                    <div className="cart-item-info">
                      <div className="cart-name-line">
                        <h3>{product.name}</h3>
                        <button
                          className="icon-button"
                          aria-label={`Remove ${product.name} in ${item.color}`}
                          onClick={(event) => {
                            const button = event.currentTarget
                            removeItem(product.id, item.color)
                            requestAnimationFrame(() => {
                              if (!button.isConnected)
                                document.querySelector<HTMLElement>('.dialog-close')?.focus()
                            })
                          }}
                        >
                          <Trash2 aria-hidden="true" focusable="false" size={15} />
                        </button>
                      </div>
                      <p>
                        {item.color}
                        <span> / {product.category}</span>
                      </p>
                      <div className="cart-quantity-line">
                        <div className="quantity-stepper">
                          <button
                            aria-label={`Decrease ${product.name} quantity`}
                            disabled={item.quantity <= 1}
                            onClick={() => changeQuantity(product.id, item.color, -1)}
                          >
                            <Minus aria-hidden="true" focusable="false" size={12} />
                          </button>
                          <span
                            role="status"
                            aria-live="polite"
                            aria-label={`${product.name} quantity`}
                          >
                            {item.quantity}
                          </span>
                          <button
                            aria-label={`Increase ${product.name} quantity`}
                            disabled={item.quantity >= 99}
                            onClick={() => changeQuantity(product.id, item.color, 1)}
                          >
                            <Plus aria-hidden="true" focusable="false" size={12} />
                          </button>
                        </div>
                        <span>{formatPrice(product.price * item.quantity, product.currency)}</span>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>
          <div className="cart-summary">
            <div>
              <span>Subtotal</span>
              <strong data-testid="cart-subtotal">{formatPrice(subtotal)}</strong>
            </div>
            <p>Illustrative prices. No payment or shipping is collected.</p>
            <button
              className="button button-primary"
              onClick={() => notify('Demo only — no order was placed and no payment is required.')}
            >
              Checkout <ArrowRight aria-hidden="true" focusable="false" size={17} />
            </button>
            <button className="continue-shopping" onClick={() => open(null)}>
              Continue exploring
            </button>
            {!storageAvailable && (
              <p role="status">
                Browser storage is unavailable. Your bag will last for this visit.
              </p>
            )}
            <span className="cart-local-note">Your bag stays in this browser.</span>
          </div>
        </>
      ) : (
        <div className="cart-empty">
          <span>
            <ShoppingBag aria-hidden="true" focusable="false" size={37} strokeWidth={1.2} />
          </span>
          <h3>A little room for possibility.</h3>
          <p>
            Your bag is waiting for a new perspective.
            <br />
            Find a frame that feels like you.
          </p>
          <button
            className="button button-primary"
            onClick={() => {
              open(null)
              document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            Explore the collection
            <ArrowRight aria-hidden="true" focusable="false" size={16} />
          </button>
        </div>
      )}
    </Dialog>
  )
}
