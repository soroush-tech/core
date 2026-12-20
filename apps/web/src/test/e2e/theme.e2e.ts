import type { Page } from '@playwright/test'
import { test, expect } from 'src/test/e2e/fixtures'

// The page is server-rendered; wait until React has attached so the switch's handler is live.
const waitForReact = (page: Page) =>
  page.waitForFunction(() =>
    Object.keys(document.getElementById('root') ?? {}).some((key) =>
      key.startsWith('__reactContainer$')
    )
  )

test.use({ viewport: { width: 1280, height: 800 } })

test('the theme switch persists light across reloads and pages, from the first paint', async ({
  page,
}) => {
  // Record the theme on <html> once the HTML is parsed, before any module script (and so before
  // hydration) runs: only the inline head script can have set it by then.
  await page.addInitScript(() => {
    document.addEventListener('readystatechange', () => {
      if (document.readyState === 'interactive') {
        ;(window as unknown as { themeAtParse: string | null }).themeAtParse =
          document.documentElement.getAttribute('data-theme')
      }
    })
  })
  const themeAtParse = () =>
    page.evaluate(() => (window as unknown as { themeAtParse: string | null }).themeAtParse)
  const html = page.locator('html')
  const toggle = page.getByRole('switch', { name: 'Toggle theme' })
  // The native input is visually hidden under the switch's track; a visitor clicks its label.
  const switchLabel = page.locator('label').filter({ has: toggle })

  await page.goto('/')
  expect(await themeAtParse()).toBe('dark')
  await waitForReact(page)
  await expect(toggle).toBeChecked()

  // A click that lands before hydration is dropped; retry until it switches.
  await expect(async () => {
    await switchLabel.click()
    await expect(html).toHaveAttribute('data-theme', 'light', { timeout: 1000 })
  }).toPass({ timeout: 15000 })
  await expect(toggle).not.toBeChecked()

  await page.reload()
  expect(await themeAtParse()).toBe('light')
  await expect(page.locator('[class*="SunSlot"]')).toBeVisible()
  await expect(page.locator('[class*="MoonSlot"]')).toBeHidden()
  await waitForReact(page)
  await expect(toggle).not.toBeChecked()

  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'About' }).click()
  await expect(page).toHaveURL(/\/about\/$/)
  await expect(html).toHaveAttribute('data-theme', 'light')
  await expect(toggle).not.toBeChecked()
})
