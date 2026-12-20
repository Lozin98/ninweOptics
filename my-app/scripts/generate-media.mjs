import { readFile, mkdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const catalog = JSON.parse(
  await readFile(new URL('../src/data/catalog.json', import.meta.url), 'utf8'),
)
const output = resolve('public/media')
await mkdir(output, { recursive: true })
const palette = [
  { slug: 'obsidian', base: '#303b43', light: '#a8b3b9', dark: '#0a1015' },
  { slug: 'silver', base: '#93a5ae', light: '#eef5f6', dark: '#374b58' },
  { slug: 'champagne', base: '#a88c66', light: '#f7dfb6', dark: '#44372d' },
]

function lensPath(shape) {
  if (shape === 'round')
    return 'M190 274 C191 226 226 211 282 216 C345 221 373 244 369 286 C366 337 339 373 286 374 C228 373 194 336 190 274Z'
  if (shape === 'aviator')
    return 'M185 251 C195 223 249 216 304 226 C347 234 376 247 370 278 L348 345 C336 378 308 390 280 372 L213 326 C193 312 177 276 185 251Z'
  if (shape === 'geometric')
    return 'M193 242 L245 217 L328 226 L372 263 L357 333 L310 371 L231 352 L191 305Z'
  return 'M184 244 C194 222 233 218 290 224 L348 232 C369 236 380 247 376 269 L363 327 C360 345 343 354 323 353 L222 339 C202 336 192 325 189 306 L181 267 C179 257 180 249 184 244Z'
}

function eyewear(shape, color, tinted = false, detail = false, hero = false) {
  const lens = lensPath(shape)
  const stroke = shape === 'square' ? 14 : 8
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 520" fill="none">
  <defs>
    <linearGradient id="metal" x1="170" y1="210" x2="440" y2="360" gradientUnits="userSpaceOnUse"><stop stop-color="${color.light}"/><stop offset=".12" stop-color="${color.base}"/><stop offset=".37" stop-color="${color.dark}"/><stop offset=".5" stop-color="${color.light}"/><stop offset=".58" stop-color="${color.base}"/><stop offset=".9" stop-color="${color.dark}"/><stop offset="1" stop-color="${color.base}"/></linearGradient>
    <linearGradient id="arm" x1="270" y1="110" x2="650" y2="290" gradientUnits="userSpaceOnUse"><stop stop-color="${color.dark}"/><stop offset=".46" stop-color="${color.base}"/><stop offset=".51" stop-color="${color.light}"/><stop offset=".56" stop-color="${color.base}"/><stop offset="1" stop-color="${color.dark}"/></linearGradient>
    <linearGradient id="lens" x1="180" y1="205" x2="390" y2="380" gradientUnits="userSpaceOnUse"><stop stop-color="${tinted ? '#14272d' : '#46b3ad'}" stop-opacity="${tinted ? '.95' : '.25'}"/><stop offset=".38" stop-color="${tinted ? '#1d4447' : '#c3f2ef'}" stop-opacity="${tinted ? '.9' : '.08'}"/><stop offset=".7" stop-color="#345d68" stop-opacity="${tinted ? '.8' : '.13'}"/><stop offset="1" stop-color="#7eddd1" stop-opacity="${tinted ? '.6' : '.35'}"/></linearGradient>
    <linearGradient id="shine" x1="260" y1="230" x2="330" y2="360" gradientUnits="userSpaceOnUse"><stop stop-color="#e9ffff" stop-opacity=".3"/><stop offset="1" stop-color="#d0ffff" stop-opacity="0"/></linearGradient>
    <filter id="shadow" x="-50%" y="-80%" width="200%" height="260%"><feGaussianBlur stdDeviation="12"/></filter>
    <clipPath id="clip"><path d="${lens}"/></clipPath>
  </defs>
  <ellipse cx="410" cy="414" rx="239" ry="17" fill="#000" opacity=".55" filter="url(#shadow)"/>
  <g transform="${detail ? 'translate(-220,-100) scale(1.65)' : hero ? 'translate(-46,-20) rotate(-8 400 260) scale(1.12)' : 'translate(-5,-5) rotate(-7 400 260)'}">
    <path d="M190 252 L350 128 Q366 119 385 126 L572 181 Q587 187 587 198 Q586 204 578 203 L369 140 L207 270Z" fill="url(#arm)" stroke="${color.base}" stroke-width="1.5"/>
    <path d="M632 278 L520 124 Q509 110 493 113 L319 143 Q303 147 299 157 L295 170 Q303 175 311 167 L498 130 L618 289Z" fill="url(#arm)" stroke="${color.base}" stroke-width="1.5"/>
    <path d="M305 163 L354 154" stroke="${color.dark}" stroke-width="9" stroke-linecap="round"/>
    <path d="M546 183 L578 194" stroke="${color.dark}" stroke-width="10" stroke-linecap="round"/>
    <path d="M372 254 Q401 238 427 259" stroke="${color.dark}" stroke-width="12"/>
    <path d="M373 250 Q400 235 429 256" stroke="url(#metal)" stroke-width="7"/>
    ${shape === 'aviator' ? '<path d="M363 234 Q405 213 439 240" stroke="url(#metal)" stroke-width="5"/>' : ''}
    <g>
      <path d="${lens}" fill="url(#lens)" stroke="${color.dark}" stroke-width="${stroke + 3}" transform="translate(0 4)"/>
      <path d="${lens}" fill="url(#lens)" stroke="url(#metal)" stroke-width="${stroke}"/>
      <path d="${lens}" stroke="${color.light}" stroke-opacity=".45" stroke-width="1.3"/>
      <g clip-path="url(#clip)"><path d="M215 215 L269 215 L365 378 L311 378Z" fill="url(#shine)"/><path d="M279 210 L288 210 L383 378 L374 378Z" fill="#e5ffff" opacity=".07"/></g>
    </g>
    <g transform="translate(247 18)">
      <path d="${lens}" fill="url(#lens)" stroke="${color.dark}" stroke-width="${stroke + 3}" transform="translate(0 4)"/>
      <path d="${lens}" fill="url(#lens)" stroke="url(#metal)" stroke-width="${stroke}"/>
      <path d="${lens}" stroke="${color.light}" stroke-opacity=".45" stroke-width="1.3"/>
      <g clip-path="url(#clip)"><path d="M215 215 L269 215 L365 378 L311 378Z" fill="url(#shine)"/></g>
    </g>
    <path d="M372 274 Q384 278 383 293" stroke="${color.light}" stroke-width="3"/>
    <path d="M434 283 Q423 288 423 304" stroke="${color.light}" stroke-width="3"/>
    <ellipse cx="383" cy="298" rx="6" ry="12" fill="#b6cec9" opacity=".3" transform="rotate(-18 383 298)"/>
    <ellipse cx="423" cy="308" rx="6" ry="12" fill="#b6cec9" opacity=".3" transform="rotate(18 423 308)"/>
    <rect x="173" y="247" width="16" height="8" rx="3" fill="${color.base}"/><rect x="621" y="275" width="16" height="8" rx="3" fill="${color.base}"/>
    <circle cx="181" cy="251" r="1.8" fill="${color.light}"/><circle cx="629" cy="279" r="1.8" fill="${color.light}"/>
    <path d="M199 237 Q237 221 291 231" stroke="white" stroke-opacity=".5" stroke-width="1"/>
    <path d="M446 255 Q484 239 538 249" stroke="white" stroke-opacity=".5" stroke-width="1"/>
  </g>
  </svg>`
}

for (const item of catalog) {
  for (const color of palette) {
    const base = `${output}/${item.id}-${color.slug}`
    await writeFile(`${base}.svg`, eyewear(item.shape, color, item.category === 'Sunglasses'))
    await writeFile(
      `${base}-detail.svg`,
      eyewear(item.shape, color, item.category === 'Sunglasses', true),
    )
  }
}
await writeFile(`${output}/hero-frame.svg`, eyewear('square', palette[0], false, false, true))
await writeFile(
  'public/favicon.svg',
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="14" fill="#080c11"/><circle cx="24" cy="24" r="14" fill="none" stroke="#83f6d4" stroke-width="3"/><path d="M24 10L36 31H12L24 10Z" fill="none" stroke="#83f6d4" stroke-width="2"/></svg>',
)
console.log(`Generated ${catalog.length * palette.length * 2 + 1} local eyewear illustrations.`)
