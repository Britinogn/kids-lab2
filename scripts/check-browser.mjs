import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { chromium } from 'playwright-core'

const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
const executablePath = process.env.CHROME_PATH || (existsSync(edge) ? edge : undefined)
const server = spawn(process.execPath, ['scripts/serve-generated.mjs', '3102'], {
  stdio: 'pipe',
})
let serverLog = ''
server.stdout.on('data', chunk => { serverLog += chunk })
server.stderr.on('data', chunk => { serverLog += chunk })
let browser

try {
  const origin = 'http://127.0.0.1:3102'
  let ready = false
  for (let attempt = 0; attempt < 120; attempt++) {
    if (server.exitCode !== null) throw new Error(serverLog)
    try {
      if ((await fetch(origin)).ok) { ready = true; break }
    } catch { /* Wait for the preview server to start. */ }
    await new Promise(resolve => setTimeout(resolve, 1000))
  }
  assert(ready, 'Development server did not start')
  browser = await chromium.launch({ executablePath, headless: true })
  for (const width of [360, 768, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } })
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    await page.route('**/*', async route => {
      if (route.request().resourceType() !== 'document') return route.continue()
      const response = await route.fetch()
      const html = (await response.text()).replace('whatsappNumber:""', 'whatsappNumber:"2340000000000"')
      await route.fulfill({ response, body: html })
    })
    await page.goto(origin + '/?utm_source=browser-check')
    if (width === 360 || width === 1280) await page.screenshot({ path: '.output/home-' + width + '.png' })
    if (width === 360 || width === 1280) await page.locator('#enrol').screenshot({ path: '.output/enrol-' + width + '.png' })
    assert.equal(await page.locator('h1').count(), 1)
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), 'Horizontal overflow at ' + width)
    const missing = await page.locator('a[href^="#"], a[href^="/#"]').evaluateAll(links =>
      links.map(link => link.getAttribute('href').split('#')[1]).filter(id => id && !document.getElementById(id)),
    )
    assert.deepEqual(missing, [], 'Missing anchor targets')
    const schemas = await page.locator('script[type="application/ld+json"]').allTextContents()
    assert(schemas.length > 0)
    schemas.forEach(schema => JSON.parse(schema))
    if (width < 901) {
      await page.getByRole('button', { name: 'Open menu' }).click()
      assert.equal(await page.getByRole('button', { name: 'Close menu' }).first().getAttribute('aria-expanded') ?? 'true', 'true')
      for (let step = 0; step < 10; step++) {
        await page.keyboard.press('Tab')
        assert(await page.evaluate(() => Boolean(document.activeElement?.closest('#mobile-menu'))))
      }
      await page.keyboard.press('Escape')
      assert.equal(await page.getByRole('button', { name: 'Open menu' }).getAttribute('aria-expanded'), 'false')
    }
    await page.getByRole('link', { name: 'Ask about this programme' }).first().click()
    await page.waitForFunction(() => document.querySelector('#field-programme')?.value === 'Kindergarten')
    assert.equal(await page.locator('#field-programme').inputValue(), 'Kindergarten')
    await page.getByRole('button', { name: 'Enrol Your Child' }).click()
    assert.equal(await page.locator(':focus').getAttribute('id'), 'field-parent')
    await page.locator('#field-parent').fill('Test Parent')
    await page.locator('#field-phone').fill('+2348012345678')
    await page.locator('#field-child').fill('Test Child')
    await page.evaluate(() => { window.open = url => { window.testOpenedUrl = String(url); return null } })
    await page.getByRole('button', { name: 'Enrol Your Child' }).click()
    const opened = await page.evaluate(() => window.testOpenedUrl)
    assert(opened?.startsWith('https://wa.me/2340000000000?text='))
    assert(decodeURIComponent(opened).includes('utm_source=browser-check'))
    assert.equal(await page.getByRole('link', { name: 'Open WhatsApp with your details' }).getAttribute('href'), opened)
    assert.deepEqual(errors, [])
    await page.close()
    console.log('Browser checks passed at ' + width + 'px')
  }
} finally {
  await browser?.close()
  server.kill()
}
