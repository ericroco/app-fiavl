import { expect, test, type Page } from '@playwright/test'

// Con todos los lugares encuadrados, los marcadores del centro histórico se superponen:
// se dispara el clic sobre el marcador buscado aunque otro lo tape.
const openTeatroBolivar = (page: Page) => page.getByTitle('Teatro Bolívar').dispatchEvent('click')

// No dependemos de internet: los tiles de OpenStreetMap se bloquean.
test.beforeEach(async ({ page }) => {
  await page.route('**/*.tile.openstreetmap.org/**', (route) => route.abort())
})

test('el mapa muestra un marcador por lugar y abre la burbuja con sus eventos', async ({
  page,
}) => {
  await page.goto('/')
  const markers = page.locator('.venue-marker')
  await expect(markers.first()).toBeVisible()
  expect(await markers.count()).toBeGreaterThanOrEqual(3)

  await openTeatroBolivar(page)
  const popup = page.locator('.leaflet-popup')
  await expect(popup).toContainText('Teatro Bolívar')
  await expect(popup.getByRole('link', { name: 'Ver lugar' })).toBeVisible()
})

test('desde la burbuja se llega al detalle del lugar', async ({ page }) => {
  await page.goto('/')
  await openTeatroBolivar(page)
  await page.getByRole('link', { name: 'Ver lugar' }).click()
  await expect(page.getByRole('heading', { name: 'Teatro Bolívar' })).toBeVisible()
  await expect(page).toHaveURL(/#\/venues\/teatro-bolivar$/)
})

test('la navegación inferior cambia entre secciones', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'Programa' }).click()
  await expect(page.getByRole('link', { name: 'Programa' })).toHaveAttribute('aria-current', 'page')
  await page.getByRole('link', { name: 'Lugares' }).click()
  await expect(page.getByRole('heading', { name: 'Lugares' })).toBeVisible()
  await page.getByRole('link', { name: 'Mapa' }).click()
  await expect(page.locator('.leaflet-container')).toBeVisible()
})
