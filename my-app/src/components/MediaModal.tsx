import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Check, Image, Play, Plus, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { findProduct } from '../data/products'
import { formatPrice } from '../lib/config'
import { useCart, useUI } from '../store/shop'
import ColorSwatches from './ColorSwatches'
import Dialog from './Dialog'
import { Eyebrow } from './Primitives'

export default function MediaModal({
  productId,
  color: initialColor,
}: {
  productId: string
  color: string
}) {
  const product = findProduct(productId)!
  const [selected, setSelected] = useState(
    Math.max(
      0,
      product.colors.findIndex((color) => color.name === initialColor),
    ),
  )
  const [mediaIndex, setMediaIndex] = useState(0)
  const [videoError, setVideoError] = useState(false)
  const addItem = useCart((state) => state.addItem)
  const added = useUI((state) => state.added)
  const reduced = useReducedMotion()
  const color = product.colors[selected]
  const media = color.media[mediaIndex]
  function switchMedia(index: number) {
    setMediaIndex((index + color.media.length) % color.media.length)
    setVideoError(false)
  }
  return (
    <Dialog label={`${product.name} preview`} className="media-modal">
      <div className="media-viewer">
        <span className="media-product-tag">{product.category} / PRECISION SERIES</span>
        <div className="viewer-orbit" />
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            className="media-current"
            key={`${selected}-${mediaIndex}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.18 }}
          >
            {media.type === 'video' ? (
              <>
                <video
                  src={media.src}
                  poster={media.poster}
                  autoPlay={!reduced}
                  muted
                  loop
                  playsInline
                  controls
                  preload="metadata"
                  aria-label={`${product.name} in ${color.name} rotating preview`}
                  onError={() => setVideoError(true)}
                />
                {videoError && (
                  <p className="video-error" role="status">
                    This browser couldn’t play the preview. Use the image views below.
                  </p>
                )}
              </>
            ) : (
              <img
                src={media.src}
                width="800"
                height="520"
                alt={`${product.name} in ${color.name}${mediaIndex > 0 ? ', close-up detail' : ''}`}
              />
            )}
          </motion.div>
        </AnimatePresence>
        <div className="media-navigation">
          <button
            className="icon-button"
            aria-label="Previous media"
            onClick={() => switchMedia(mediaIndex - 1)}
          >
            <ArrowLeft aria-hidden="true" focusable="false" size={18} />
          </button>
          <span>
            {String(mediaIndex + 1).padStart(2, '0')}
            <span> / {String(color.media.length).padStart(2, '0')}</span>
          </span>
          <button
            className="icon-button"
            aria-label="Next media"
            onClick={() => switchMedia(mediaIndex + 1)}
          >
            <ArrowRight aria-hidden="true" focusable="false" size={18} />
          </button>
        </div>
        <div className="media-thumbnails">
          {color.media.map((item, index) => (
            <button
              className={index === mediaIndex ? 'selected' : ''}
              key={item.src}
              onClick={() => switchMedia(index)}
              aria-label={`Show ${item.type === 'video' ? 'video' : index === 0 ? 'front view' : 'detail view'}`}
              aria-pressed={index === mediaIndex}
            >
              <img src={item.poster ?? item.src} alt="" width="80" height="52" />
              {item.type === 'video' ? (
                <Play aria-hidden="true" focusable="false" size={12} />
              ) : (
                <Image aria-hidden="true" focusable="false" size={11} />
              )}
            </button>
          ))}
        </div>
      </div>
      <div className="media-description">
        <Eyebrow>YOUR NEW PERSPECTIVE</Eyebrow>
        <h2>{product.name}</h2>
        <span className="modal-price">
          {formatPrice(product.price, product.currency)}
          <small>Frame price · illustrative product</small>
        </span>
        <p>{product.description}</p>
        <div className="modal-color-label">CHOOSE YOUR FINISH</div>
        <ColorSwatches
          product={product}
          selected={selected}
          onChange={(index) => {
            setSelected(index)
            setMediaIndex(0)
            setVideoError(false)
          }}
        />
        <button
          className="button button-primary modal-add"
          onClick={() => {
            addItem(product.id, color.name)
            added(product.name, color.name)
          }}
        >
          Add to bag <Plus aria-hidden="true" focusable="false" size={18} />
        </button>
        <div className="modal-assurances">
          <span>
            <Check aria-hidden="true" focusable="false" size={14} />
            {color.name} selected
          </span>
          <span>
            <ShieldCheck aria-hidden="true" focusable="false" size={14} />
            Prescription-ready design
          </span>
        </div>
        <p className="modal-disclaimer">
          A frame concept, made to explore. Consult your eye care professional for prescription
          lenses, sizing, and suitability.
        </p>
      </div>
    </Dialog>
  )
}
