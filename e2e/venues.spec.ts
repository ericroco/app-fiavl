import { expect, test } from '@playwright/test'

// CAL-09: un E2E por requisito principal de specs/03-lugares.md.
test.beforeEach(async ({ page }) => {
  await page.route('**/*.tile.openstreetmap.org/**', (route) => route.abort())
})

test('LUG-01: el listado muestra cada lugar con su cantidad de eventos', async ({ page }) => {
  await page.goto('/#/venues')
  await expect(page.getByRole('heading', { name: 'Lugares' })).toBeVisible()
  const teatro = page.getByRole('listitem').filter({ hasText: 'Teatro Bolívar' })
  await expect(teatro).toContainText(/\d+ eventos?/)
})

test('LUG-02: el buscador ignora tildes y avisa si no hay resultados', async ({ page }) => {
  await page.goto('/#/venues')
  const search = page.getByRole('searchbox', { name: 'Buscar lugar' })

  await search.fill('jipiro')
  await expect(page.getByRole('link', { name: 'Parque Recreacional Jipiro' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Teatro Bolívar' })).toHaveCount(0)

  await search.fill('xyz')
  await expect(page.getByText('No encontramos lugares con ese nombre.')).toBeVisible()
})

test('LUG-03 y LUG-04: el detalle muestra eventos y el enlace "Cómo llegar"', async ({ page }) => {
  await page.goto('/#/venues')
  await page.getByRole('link', { name: 'Teatro Bolívar' }).click()
  await expect(page).toHaveURL(/#\/venues\/teatro-bolivar$/)
  await expect(page.getByRole('heading', { name: 'Teatro Bolívar' })).toBeVisible()
  await expect(page.getByRole('list', { name: 'Eventos en Teatro Bolívar' })).toBeVisible()

  const directions = page.getByRole('link', { name: /Cómo llegar/ })
  await expect(directions).toHaveAttribute('href', /openstreetmap\.org\/\?mlat=-3\.99/)
  await expect(directions).toHaveAttribute('target', '_blank')
  await expect(directions).toHaveAttribute('rel', 'noopener noreferrer')

  await page.getByRole('link', { name: 'Volver a lugares' }).click()
  await expect(page.getByRole('searchbox', { name: 'Buscar lugar' })).toBeVisible()
})

test('LUG-03: un lugar inexistente muestra un mensaje amable', async ({ page }) => {
  await page.goto('/#/venues/no-existe')
  await expect(page.getByText('No encontramos ese lugar.')).toBeVisible()
})
