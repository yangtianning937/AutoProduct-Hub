import { test, expect, type Page } from '@playwright/test'
import { readFile } from 'node:fs/promises'

const go = async (p: Page, path = '') => {
  await p.goto('./#/' + path)
  await expect(p.locator('h1')).toBeVisible()
}
const btn = (p: Page, name: string) => p.getByRole('button', { name, exact: true })
test('Dashboard: carousel, status drill-down, sources, export and alerts', async ({ page: p }) => {
  await go(p)
  await btn(p, 'Next vehicle').click()
  await expect(p.locator('.hero h2')).toHaveText('BYD Dolphin')
  await btn(p, 'View details').click()
  await expect(p.locator('dialog a')).toHaveCount(2)
  await btn(p, 'Close').click()
  await btn(p, 'Notifications').click()
  await expect(p.locator('dialog .pair')).toHaveCount(5)
  await p.keyboard.press('Escape')
  const file = p.waitForEvent('download')
  await btn(p, 'Export CSV').click()
  expect(await readFile(await (await file).path(), 'utf8')).toContain('Completion rate')
  await p.locator('.legend a').nth(1).click()
  await expect(p.locator('tbody tr')).toHaveCount(4)
})
test('Create and edit a local variant, compare 2–4 trims and isolate historical sample', async ({
  page: p,
}) => {
  await go(p, 'vehicles')
  await btn(p, 'Add vehicle').click()
  const form = p.locator('dialog')
  for (const [i, value] of [
    'Sample',
    'Local',
    'Test',
    '41000',
    '370',
    '120',
    '54',
    '4210',
    '1810',
    '1520',
    '12.1',
  ].entries())
    await form.locator('input:not([type=checkbox])').nth(i).fill(value)
  await form.getByRole('checkbox').first().check()
  await btn(p, 'Save').click()
  await expect(p.locator('.car')).toHaveCount(9)
  await p.locator('.car').last().getByRole('button', { name: 'Edit', exact: true }).click()
  await form.getByLabel('Price (AUD)').fill('41500')
  await btn(p, 'Save').click()
  await p.reload()
  await expect(p.locator('.car').last()).toContainText('$41,500')
  await p.getByRole('checkbox').first().check()
  await p.getByRole('checkbox').last().check()
  await p.getByRole('link', { name: 'Compare 2' }).click()
  await expect(p.locator('.compare select')).toHaveCount(2)
  await expect(p.locator('tbody')).toContainText('$41,500')
  await p.getByRole('checkbox').check()
  await expect(p.locator('tbody')).not.toContainText('Powertrain')
  for (let i = 0; i < 2; i++) await btn(p, 'Add variant').click()
  await expect(btn(p, 'Add variant')).toBeDisabled()
  await btn(p, 'Remove').first().click()
  await expect(p.locator('.compare select')).toHaveCount(3)
  await go(p, 'vehicles')
  await p.locator('.car').last().getByRole('button', { name: 'Edit', exact: true }).click()
  await form.getByLabel('Brand').fill('MG')
  await form.getByLabel('Model').fill('MG4')
  await form.getByLabel('Variant').fill('Excite 51')
  await btn(p, 'Save').click()
  await expect(form).toContainText('This variant exists')
  await btn(p, 'Close').click()
  await go(p, 'market')
  await expect(p.locator('tbody tr')).toHaveCount(8)
  await expect(p.locator('tbody')).not.toContainText('Sample')
  await p.getByLabel('Budget').selectOption('40000')
  await p.getByLabel('Rank by').selectOption('range')
  await expect(p.locator('tbody tr')).toHaveCount(3)
  await expect(p.locator('tbody tr').first()).toContainText('MG4')
  await p.getByLabel('Benchmark').selectOption({ index: 1 })
  await expect(p.locator('tbody tr').first()).toContainText('+100')
})
test('Create a feedback item, link a new requirement, advance it, persist, reset', async ({
  page: p,
}) => {
  await go(p, 'feedback')
  await p.getByPlaceholder('Search records').fill('no-match-xyz')
  await expect(p.locator('.scroll')).toContainText('No matching records')
  await p.getByPlaceholder('Search records').clear()
  await btn(p, 'New feedback').click()
  const form = p.locator('dialog')
  await form.getByLabel('Title').fill('Demo charging test')
  await form.getByLabel('Priority').selectOption('P0')
  await btn(p, 'Save').click()
  await btn(p, 'Demo charging test').click()
  await form.getByLabel('Status').selectOption('1')
  await btn(p, 'Save & create requirement').click()
  await form.getByLabel('Title').fill('Show charge status')
  await btn(p, 'Save').click()
  await btn(p, 'Demo charging test').click()
  await form.getByText('RQ-113', { exact: false }).click()
  await expect(form.getByLabel('Title')).toHaveValue('Show charge status')
  await expect(form.getByLabel('Status').locator('option').last()).toBeDisabled()
  await form.getByLabel('Status').selectOption('1')
  await btn(p, 'Save').click()
  await go(p, 'requirements')
  await expect(p.locator('tbody tr').nth(2)).toContainText('Show charge status')
  for (const s of ['2', '3']) {
    await btn(p, 'Show charge status').click()
    await form.getByLabel('Status').selectOption(s)
    await btn(p, 'Save').click()
  }
  await go(p)
  await expect(p.locator('.donut strong')).toHaveText('13')
  await expect(p.locator('.stats')).toContainText('31%')
  await btn(p, 'Settings').click()
  p.once('dialog', (d) => d.dismiss())
  await btn(p, 'Reset demo').click()
  await expect(p.locator('.donut strong')).toHaveText('13')
  p.once('dialog', (d) => d.accept())
  await btn(p, 'Reset demo').click()
  await expect(p.locator('.donut strong')).toHaveText('12')
})
test('Append a brief and check version history in the downloaded CSV', async ({ page: p }) => {
  await go(p, 'documents')
  await p.locator('.docs article').first().getByRole('button').click()
  await p.locator('dialog textarea').first().fill('AU brief, "test"')
  await btn(p, 'Save revision').click()
  await p.reload()
  await p.locator('summary').first().click()
  await expect(p.locator('details').first().locator('section')).toHaveCount(2)
  const file = p.waitForEvent('download')
  await btn(p, 'Export CSV').click()
  const csv = await readFile(await (await file).path(), 'utf8')
  expect(csv).toContain('"AU brief, ""test"""')
  expect(csv.match(/"AU01"/g)).toHaveLength(2)
})
test('Mobile navigation and language persistence', async ({ page: p }) => {
  await p.setViewportSize({ width: 390, height: 844 })
  await go(p)
  await btn(p, 'EN').click()
  await btn(p, 'Menu').click()
  await p.getByRole('link', { name: '用户反馈' }).click()
  await p.reload()
  await expect(p.locator('h1')).toHaveText('用户反馈')
  await btn(p, '新增反馈').click()
  await expect(p.locator('dialog')).toContainText('演示数据')
})
test('Render every route at desktop and mobile widths; capture real pages on request', async ({
  page: p,
}) => {
  const errors: string[] = []
  p.on('pageerror', (e) => errors.push(e.message))
  p.on('response', (r) => {
    if (r.status() >= 400) errors.push(r.url())
  })
  for (const width of [1440, 1024, 768, 390, 320]) {
    await p.setViewportSize({ width, height: width === 1440 ? 1050 : 844 })
    for (const route of [
      '',
      'vehicles',
      'comparison',
      'documents',
      'feedback',
      'requirements',
      'market',
    ]) {
      await go(p, route)
      if (width === 390 && !route) await p.locator('.language').click()
      await p.evaluate(async () => {
        await document.fonts.ready
        await Promise.all(Array.from(document.images).map((i) => i.decode()))
      })
      expect(await p.evaluate(() => document.documentElement.scrollWidth), route).toBeLessThanOrEqual(
        width,
      )
      if (
        process.env.CAPTURE &&
        (width === 1440 || (width === 390 && ['', 'comparison'].includes(route)))
      )
        await p.screenshot({
          path:
            'docs/screenshots/' + (route || 'dashboard') + (width === 390 ? '-zh-mobile' : '') + '.png',
          fullPage: true,
        })
    }
  }
  expect(errors).toEqual([])
})
