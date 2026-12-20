import { chromium } from '@playwright/test'
import { readFile, writeFile } from 'node:fs/promises'

const catalog = JSON.parse(
  await readFile(new URL('../src/data/catalog.json', import.meta.url), 'utf8'),
)
const browser = await chromium.launch({
  channel: 'chrome',
  headless: true,
  args: ['--disable-background-networking'],
})
const page = await browser.newPage()
await page.route('**/*', (route) => route.abort())
await page.goto('about:blank')
const supported = await page.evaluate(() =>
  ['video/mp4;codecs=avc1.42001E', 'video/mp4'].find((mime) => MediaRecorder.isTypeSupported(mime)),
)
if (!supported) {
  await browser.close()
  throw new Error('A Chrome version with MP4 MediaRecorder support is required.')
}

async function createClip(source, destination, duration, film = false, attempt = 0) {
  const svg = await readFile(source, 'utf8')
  const bytes = await page.evaluate(
    async ({ svg, duration, film, mime }) => {
      const img = new window.Image()
      img.src = `data:image/svg+xml;base64,${btoa(svg)}`
      await img.decode()
      const canvas = document.createElement('canvas')
      canvas.width = 800
      canvas.height = 520
      const ctx = canvas.getContext('2d')
      ctx.fillStyle = '#0d181d'
      ctx.fillRect(0, 0, 800, 520)
      ctx.drawImage(img, 0, 0, 800, 520)
      const stream = canvas.captureStream(24)
      const recorder = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 900000 })
      const chunks = []
      const done = new Promise((resolve, reject) => {
        recorder.ondataavailable = (event) => {
          if (event.data.size) chunks.push(event.data)
        }
        recorder.onstop = async () => {
          const buffer = await new Blob(chunks, { type: mime }).arrayBuffer()
          resolve(Array.from(new Uint8Array(buffer)))
        }
        recorder.onerror = reject
      })
      recorder.start()
      let started
      await new Promise((resolve) => {
        const draw = (now) => {
          started ??= now
          const progress = (now - started) / duration
          ctx.fillStyle = '#0d181d'
          ctx.fillRect(0, 0, 800, 520)
          const gradient = ctx.createRadialGradient(420, 245, 5, 400, 260, 340)
          gradient.addColorStop(0, '#243d35')
          gradient.addColorStop(1, '#0d181d')
          ctx.fillStyle = gradient
          ctx.fillRect(0, 0, 800, 520)
          ctx.strokeStyle = '#9af4db15'
          ctx.lineWidth = 1
          for (const radius of [150, 205, 250]) {
            ctx.beginPath()
            ctx.arc(400, 250, radius, 0, Math.PI * 2)
            ctx.stroke()
          }
          ctx.save()
          ctx.translate(400, 260 + Math.sin(progress * Math.PI * 2) * 9)
          ctx.rotate(Math.sin(progress * Math.PI * 2) * 0.035)
          ctx.scale(1 + Math.sin(progress * Math.PI * 2) * 0.035, 1)
          ctx.drawImage(img, -400, -260, 800, 520)
          ctx.restore()
          if (film) {
            ctx.fillStyle = '#a5e3ce'
            ctx.font = '11px sans-serif'
            ctx.letterSpacing = '3px'
            ctx.fillText('A STUDY IN PERSPECTIVE', 43, 45)
            ctx.font = '10px sans-serif'
            ctx.fillStyle = '#91b4a4'
            ctx.fillText('PRECISION. FORM. POSSIBILITY.', 43, 480)
          }
          if (progress < 1) requestAnimationFrame(draw)
          else resolve()
        }
        requestAnimationFrame(draw)
      })
      await new Promise((resolve) => setTimeout(resolve, 150))
      recorder.stop()
      const result = await done
      stream.getTracks().forEach((track) => track.stop())
      return result
    },
    { svg, duration, film, mime: supported },
  )
  if (bytes.length < 1000) {
    if (attempt < 2) return createClip(source, destination, duration, film, attempt + 1)
    throw new Error(`The recorder returned an empty clip for ${destination}.`)
  }
  await writeFile(destination, Buffer.from(bytes))
  console.log(`Created ${destination} (${Math.round(bytes.length / 1024)} KB)`)
}

try {
  for (const item of catalog.filter((item) => item.video)) {
    for (const color of ['obsidian', 'silver', 'champagne']) {
      const base = `public/media/${item.id}-${color}`
      await createClip(`${base}.svg`, `${base}.mp4`, 2200)
    }
  }
  await createClip('public/media/hero-frame.svg', 'public/media/brand-film.mp4', 6000, true)
} finally {
  await browser.close()
}
