import type { Product } from '../data/products'

export default function ColorSwatches({
  product,
  selected,
  onChange,
  compact = false,
}: {
  product: Product
  selected: number
  onChange: (index: number) => void
  compact?: boolean
}) {
  return (
    <div className={`color-picker ${compact ? 'compact' : ''}`}>
      <div className="swatches" role="group" aria-label={`Choose ${product.name} color`}>
        {product.colors.map((color, index) => (
          <button
            type="button"
            key={color.name}
            className={`swatch ${selected === index ? 'selected' : ''}`}
            style={{ '--swatch': color.hex } as React.CSSProperties}
            aria-label={color.name}
            aria-pressed={selected === index}
            title={color.name}
            onClick={() => onChange(index)}
          >
            <span />
          </button>
        ))}
      </div>
      <span className="color-name">{product.colors[selected].name}</span>
    </div>
  )
}
