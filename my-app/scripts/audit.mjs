import lighthouse, { desktopConfig } from 'lighthouse'
import puppeteer from 'puppeteer-core'
import { mkdir, writeFile } from 'node:fs/promises'

await mkdir('artifacts', { recursive: true })
const browser = await puppeteer.launch({
  executablePath:
    process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
  pipe: true,
  args: [
    '--no-sandbox',
    '--disable-background-networking',
    '--disable-component-update',
    '--no-first-run',
  ],
})

try {
  for (const mode of ['mobile', 'desktop']) {
    console.log(`Auditing local production build (${mode})…`)
    const page = await browser.newPage()
    const result = await lighthouse(
      'http://127.0.0.1:4173',
      {
        output: ['html', 'json'],
        logLevel: 'error',
        onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
      },
      mode === 'desktop' ? desktopConfig : undefined,
      page,
    )
    await writeFile(`artifacts/lighthouse-${mode}.html`, result.report[0])
    await writeFile(`artifacts/lighthouse-${mode}.json`, result.report[1])
    console.log(
      JSON.stringify(
        {
          mode,
          scores: Object.fromEntries(
            Object.entries(result.lhr.categories).map(([key, value]) => [
              key,
              Math.round(value.score * 100),
            ]),
          ),
          metrics: Object.fromEntries(
            [
              'first-contentful-paint',
              'largest-contentful-paint',
              'total-blocking-time',
              'cumulative-layout-shift',
              'speed-index',
            ].map((key) => [key, result.lhr.audits[key].displayValue]),
          ),
          issues: Object.entries(result.lhr.audits)
            .filter(([, audit]) => audit.score !== null && audit.score < 0.9)
            .map(([id, audit]) => ({ id, title: audit.title, displayValue: audit.displayValue })),
        },
        null,
        2,
      ),
    )
    await page.close()
  }
} finally {
  await browser.close()
}
