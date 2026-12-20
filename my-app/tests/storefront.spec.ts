import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem('optics-intro', 'seen'))
})

test('renders locally without browser errors or external requests', async ({ page }) => {
  const errors: string[] = []
  const external: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  page.on('request', (request) => {
    if (!request.url().startsWith('http://127.0.0.1:5173') && !request.url().startsWith('data:'))
      external.push(request.url())
  })
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'See beyond. Live clearer.' })).toBeVisible()
  await expect(page.locator('.product-grid article')).toHaveCount(4)
  await page.getByRole('button', { name: 'View all frames', exact: true }).click()
  await expect(page.locator('.product-grid article')).toHaveCount(14)
  await page.locator('footer').scrollIntoViewIfNeeded()
  await expect(page.locator('footer')).toBeVisible()
  expect(errors).toEqual([])
  expect(external).toEqual([])
})

test('filters all six categories and sorts the complete collection', async ({ page }) => {
  await page.goto('/')
  for (const [category, count] of [
    ['Single Vision', 3],
    ['Progressive', 3],
    ['Blue-Light', 2],
    ['Photochromic', 2],
    ['Sunglasses', 2],
    ['Kids', 2],
  ] as const) {
    await page.getByRole('button', { name: category, exact: true }).click()
    await expect(page.locator('.product-grid article')).toHaveCount(count)
    for (const text of await page.locator('.product-category').allTextContents())
      expect(text.toLowerCase()).toContain(category.toLowerCase())
  }
  await page.getByRole('button', { name: 'All 14', exact: true }).click()
  await page.getByRole('button', { name: 'Discover all 14 frames' }).click()
  await page.getByLabel('Sort products').selectOption('price-asc')
  await expect(page.locator('.product-grid article').first()).toHaveAttribute(
    'data-testid',
    'product-sprout',
  )
  await page.getByLabel('Sort products').selectOption('price-desc')
  await expect(page.locator('.product-grid article').first()).toHaveAttribute(
    'data-testid',
    'product-solstice',
  )
})

test('switches colors and previews images, video, and detail views', async ({ page }) => {
  await page.goto('/')
  const card = page.getByTestId('product-aura-one')
  await card.getByRole('button', { name: 'Silver', exact: true }).click()
  await expect(card.locator('.product-image-button img')).toHaveAttribute(
    'src',
    '/media/aura-one-silver.svg',
  )
  await expect(card.getByRole('button', { name: 'Silver', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await card.getByRole('button', { name: 'View Aura One', exact: true }).click()
  const dialog = page.getByRole('dialog', { name: 'Aura One preview' })
  await expect(dialog).toBeVisible()
  await expect(dialog.getByRole('button', { name: 'Silver', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await dialog.getByRole('button', { name: 'Champagne', exact: true }).click()
  await expect(dialog.locator('.media-current img')).toHaveAttribute(
    'src',
    '/media/aura-one-champagne.svg',
  )
  await dialog.getByRole('button', { name: 'Next media', exact: true }).click()
  const video = dialog.locator('video')
  await expect(video).toHaveAttribute('src', '/media/aura-one-champagne.mp4')
  await expect
    .poll(() => video.evaluate((element: HTMLVideoElement) => element.readyState))
    .toBeGreaterThanOrEqual(2)
  expect(
    await video.evaluate((element: HTMLVideoElement) => ({
      muted: element.muted,
      controls: element.controls,
      loop: element.loop,
      paused: element.paused,
    })),
  ).toEqual({ muted: true, controls: true, loop: true, paused: true })
  await video.evaluate((element: HTMLVideoElement) => element.play())
  await expect
    .poll(() => video.evaluate((element: HTMLVideoElement) => element.currentTime))
    .toBeGreaterThan(0.1)
  await dialog.getByRole('button', { name: 'Next media', exact: true }).click()
  await expect(dialog.locator('.media-current img')).toHaveAttribute(
    'src',
    '/media/aura-one-champagne-detail.svg',
  )
  await dialog.getByRole('button', { name: 'Next media', exact: true }).click()
  await expect(dialog.locator('.media-current img')).toHaveAttribute(
    'src',
    '/media/aura-one-champagne.svg',
  )
  await page.keyboard.press('Escape')
  await expect(dialog).not.toBeVisible()
  await expect(card.getByRole('button', { name: 'View Aura One', exact: true })).toBeFocused()
})

test('persists colored cart items, updates quantities and subtotal, and removes items', async ({
  page,
}) => {
  await page.goto('/')
  const card = page.getByTestId('product-aura-one')
  await card.getByRole('button', { name: 'Silver', exact: true }).click()
  await card.getByRole('button', { name: 'Add Aura One in Silver to bag' }).click()
  await expect(
    page.getByRole('status').filter({ hasText: 'Aura One in Silver added' }),
  ).toBeVisible()
  await card.getByRole('button', { name: 'Champagne', exact: true }).click()
  await card.getByRole('button', { name: 'Add Aura One in Champagne to bag' }).click()
  await page.reload()
  await page.getByRole('button', { name: 'Open shopping bag, 2 items' }).click()
  const dialog = page.getByRole('dialog', { name: 'Shopping bag' })
  await expect(dialog.locator('.cart-item')).toHaveCount(2)
  await expect(page.getByTestId('cart-subtotal')).toHaveText('$298')
  await dialog.getByRole('button', { name: 'Increase Aura One quantity' }).first().click()
  await expect(page.getByTestId('cart-subtotal')).toHaveText('$447')
  await dialog.getByRole('button', { name: 'Decrease Aura One quantity' }).first().click()
  await expect(page.getByTestId('cart-subtotal')).toHaveText('$298')
  await dialog.getByRole('button', { name: 'Checkout', exact: true }).click()
  await expect(page.getByRole('status').filter({ hasText: 'Demo only' })).toBeVisible()
  await dialog.getByRole('button', { name: 'Remove Aura One in Silver' }).click()
  await expect(page.getByTestId('cart-subtotal')).toHaveText('$149')
  await dialog.getByRole('button', { name: 'Remove Aura One in Champagne' }).click()
  await expect(
    dialog.getByRole('heading', { name: 'A little room for possibility.' }),
  ).toBeVisible()
  await page.reload()
  await page.getByRole('button', { name: 'Open shopping bag, 0 items' }).click()
  await expect(page.getByRole('heading', { name: 'A little room for possibility.' })).toBeVisible()
})

test('searches by name, handles no results, and opens a frame', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Search products' }).click()
  const input = page.getByRole('searchbox', { name: 'Search by product name' })
  await expect(input).toBeFocused()
  await input.fill('aura')
  await expect(page.locator('.search-result')).toHaveCount(2)
  await input.fill('no such eyewear')
  await expect(page.getByRole('heading', { name: 'No frames found.' })).toBeVisible()
  await input.fill('  ATLAS  ')
  await expect(page.locator('.search-result')).toHaveCount(1)
  await page.locator('.search-result').click()
  await expect(page.getByRole('dialog', { name: 'Atlas Air preview' })).toBeVisible()
})

test('traps keyboard focus, closes on backdrop, and restores page access', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Search products' }).click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  await dialog.getByRole('button', { name: 'Close search eyewear' }).focus()
  await page.keyboard.press('Shift+Tab')
  await expect(page.locator('.search-result').last()).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(dialog.getByRole('button', { name: 'Close search eyewear' })).toBeFocused()
  await expect(page.locator('#app-shell')).toHaveAttribute('inert', '')
  await page.locator('.dialog-backdrop').click({ position: { x: 5, y: 5 } })
  await expect(dialog).not.toBeVisible()
  await expect(page.locator('#app-shell')).not.toHaveAttribute('inert')
  await expect(page.getByRole('button', { name: 'Search products' })).toBeFocused()
})

test('validates newsletter input without transmitting or storing email', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Subscribe to newsletter' }).click()
  await expect(page.getByText('Please enter a valid email address.')).toBeVisible()
  await page.getByRole('textbox', { name: 'Email address' }).fill('invalid@')
  await page.getByRole('button', { name: 'Subscribe to newsletter' }).click()
  await expect(page.getByRole('textbox', { name: 'Email address' })).toHaveAttribute(
    'aria-invalid',
    'true',
  )
  await page.getByRole('textbox', { name: 'Email address' }).fill('local@example.test')
  await page.getByRole('button', { name: 'Subscribe to newsletter' }).click()
  await expect(page.getByText('Demo complete. Your email was not stored or sent.')).toBeVisible()
  expect(await page.evaluate(() => JSON.stringify({ ...localStorage }))).not.toContain(
    'local@example.test',
  )
})

test('all generated color videos and brand film decode successfully', async ({ page }) => {
  test.setTimeout(90000)
  await page.goto('/')
  for (const product of ['aura-one', 'atlas-air', 'nova-screen', 'eclipse-shift']) {
    for (const color of ['obsidian', 'silver', 'champagne']) {
      const src = `/media/${product}-${color}.mp4`
      const metadata = await page.evaluate(async (src) => {
        const video = document.createElement('video')
        video.muted = true
        video.preload = 'metadata'
        video.src = src
        return await new Promise<{ duration: number; width: number; error?: string }>((resolve) => {
          const timer = window.setTimeout(
            () => resolve({ duration: 0, width: 0, error: 'Timeout' }),
            8000,
          )
          video.onloadedmetadata = () => {
            clearTimeout(timer)
            resolve({ duration: video.duration, width: video.videoWidth })
            video.removeAttribute('src')
            video.load()
          }
          video.onerror = () => {
            clearTimeout(timer)
            resolve({ duration: 0, width: 0, error: video.error?.message })
          }
        })
      }, src)
      expect(metadata.error, src).toBeUndefined()
      expect(metadata.duration, src).toBeGreaterThan(1)
      expect(metadata.width, src).toBe(800)
    }
  }
  await page.getByRole('button', { name: /Watch Film/ }).click()
  const video = page.getByRole('dialog').locator('video')
  await expect
    .poll(() => video.evaluate((element: HTMLVideoElement) => element.readyState))
    .toBeGreaterThanOrEqual(2)
  expect(await video.evaluate((element: HTMLVideoElement) => element.duration)).toBeGreaterThan(5)
})

test('recovers from invalid saved cart data', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('optics-cart-v1', '{invalid json'))
  await page.goto('/')
  await page.getByRole('button', { name: 'Open shopping bag, 0 items' }).click()
  await expect(page.getByRole('heading', { name: 'A little room for possibility.' })).toBeVisible()
})

test('is usable when localStorage writes are unavailable', async ({ page }) => {
  await page.addInitScript(() => {
    Storage.prototype.setItem = function (key, value) {
      if (key === 'optics-cart-v1') throw new DOMException('Quota exceeded', 'QuotaExceededError')
      Object.defineProperty(this, key, { value, configurable: true })
    }
  })
  await page.goto('/')
  await page
    .getByTestId('product-aura-one')
    .getByRole('button', { name: 'View Aura One', exact: true })
    .click()
  await page.getByRole('button', { name: 'Add to bag', exact: true }).click()
  await page.keyboard.press('Escape')
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.getByRole('button', { name: 'Open shopping bag, 1 items' }).click()
  await expect(
    page.getByText('Browser storage is unavailable. Your bag will last for this visit.'),
  ).toBeVisible()
})

for (const width of [360, 768, 1280, 1920]) {
  test(`responsive layout at ${width}px has no horizontal overflow`, async ({ page }) => {
    await page.setViewportSize({ width, height: width < 500 ? 800 : 1000 })
    await page.goto('/')
    await page.evaluate(() => document.fonts.ready)
    for (const selector of [
      '#collections',
      '.spotlight-section',
      '#technology',
      '#about',
      '.cta-section',
      'footer',
    ])
      await page.locator(selector).scrollIntoViewIfNeeded()
    await page.evaluate(() => window.scrollTo(0, 0))
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      width,
    )
    await page.screenshot({
      path: `artifacts/home-${width}.png`,
      fullPage: true,
      animations: 'disabled',
    })
    if (width === 360) {
      await page.getByRole('button', { name: 'Open navigation menu' }).click()
      const menu = page.getByRole('dialog', { name: 'Navigation menu' })
      await expect(menu).toBeVisible()
      await menu.getByRole('link', { name: '02 Collections' }).click()
      await expect(menu).not.toBeVisible()
      await expect(page.locator('#collections')).toBeInViewport()
      await page
        .getByTestId('product-aura-one')
        .getByRole('button', { name: 'View Aura One', exact: true })
        .click()
      await expect(page.getByRole('dialog', { name: 'Aura One preview' })).toBeVisible()
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        width,
      )
      await page.screenshot({ path: 'artifacts/modal-360.png', animations: 'disabled' })
    }
  })
}

test('meets automated WCAG AA checks on page and shopping dialogs', async ({ page }) => {
  test.setTimeout(90000)
  await page.goto('/')
  const audit = () =>
    new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
  const home = await audit()
  expect(home.violations).toEqual([])
  await page.getByRole('button', { name: 'Search products' }).click()
  await expect(page.getByRole('dialog')).toBeVisible()
  expect((await audit()).violations).toEqual([])
  await page.keyboard.press('Escape')
  await page
    .getByTestId('product-aura-one')
    .getByRole('button', { name: 'View Aura One', exact: true })
    .click()
  await expect(page.getByRole('dialog')).toBeVisible()
  expect((await audit()).violations).toEqual([])
  await page.getByRole('button', { name: 'Add to bag', exact: true }).click()
  await page.keyboard.press('Escape')
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.getByRole('button', { name: 'Open shopping bag, 1 items' }).click()
  await expect(page.getByRole('dialog', { name: 'Shopping bag' })).toBeVisible()
  expect((await audit()).violations).toEqual([])
})

test('touch layout keeps color names visible and supports bag controls', async ({ browser }) => {
  const context = await browser.newContext({
    viewport: { width: 360, height: 800 },
    isMobile: true,
    hasTouch: true,
    reducedMotion: 'reduce',
  })
  const page = await context.newPage()
  await page.goto('http://127.0.0.1:5173')
  const card = page.getByTestId('product-aura-one')
  await card.getByRole('button', { name: 'Silver', exact: true }).tap()
  await expect(card.locator('.color-name')).toHaveText('Silver')
  await expect(card.locator('.color-name')).toBeVisible()
  await card.getByRole('button', { name: 'Add Aura One in Silver to bag' }).tap()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360)
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.getByRole('button', { name: 'Open shopping bag, 1 items' }).tap()
  await expect(page.getByTestId('cart-subtotal')).toHaveText('$149')
  await expect(page.getByRole('button', { name: 'Checkout', exact: true })).toBeInViewport()
  await page.screenshot({ path: 'artifacts/cart-touch-360.png' })
  await context.close()
})

test('motion-enabled videos autoplay and carousel controls change the story', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')
  await page.getByRole('button', { name: /Watch Film/ }).click()
  const video = page.getByRole('dialog').locator('video')
  await expect
    .poll(() => video.evaluate((element: HTMLVideoElement) => element.currentTime))
    .toBeGreaterThan(0.1)
  expect(await video.evaluate((element: HTMLVideoElement) => element.muted)).toBe(true)
  await page.keyboard.press('Escape')
  await page.getByRole('button', { name: 'Next story' }).click()
  await expect(page.getByText('Sam R.', { exact: true })).toBeVisible()
  await page.getByRole('button', { name: 'Previous story' }).click()
  await expect(page.getByText('Alex M.', { exact: true })).toBeVisible()
})
