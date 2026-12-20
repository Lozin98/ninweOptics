import catalog from './catalog.json'
import { BRAND } from '../lib/config'

export const categories = [
  'All',
  'Single Vision',
  'Progressive',
  'Blue-Light',
  'Photochromic',
  'Sunglasses',
  'Kids',
] as const
export type Category = (typeof categories)[number]
export type Media = { type: 'image' | 'video'; src: string; poster?: string }
export type ProductColor = { name: string; hex: string; media: Media[] }
export type Product = {
  id: string
  name: string
  category: Exclude<Category, 'All'>
  price: number
  currency: string
  description: string
  colors: ProductColor[]
  tag: string
}

export const colorPalette = [
  { name: 'Obsidian', hex: '#414953', slug: 'obsidian' },
  { name: 'Silver', hex: '#bcc8d0', slug: 'silver' },
  { name: 'Champagne', hex: '#bc9e7b', slug: 'champagne' },
]

export const products: Product[] = catalog.map((item) => ({
  id: item.id,
  name: item.name,
  category: item.category as Product['category'],
  price: item.price,
  currency: BRAND.currency,
  description: item.description,
  tag: item.tag,
  colors: colorPalette.map((color) => {
    const base = `/media/${item.id}-${color.slug}`
    return {
      name: color.name,
      hex: color.hex,
      media: [
        { type: 'image', src: `${base}.svg` },
        ...(item.video
          ? [{ type: 'video' as const, src: `${base}.mp4`, poster: `${base}.svg` }]
          : []),
        { type: 'image', src: `${base}-detail.svg` },
      ],
    }
  }),
}))

export const findProduct = (id: string) => products.find((product) => product.id === id)
