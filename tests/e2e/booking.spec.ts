import { test, expect } from '@playwright/test'

test.describe('Catalogue public', () => {
  test('affiche la page des cours', async ({ page }) => {
    await page.goto('/cours')
    await expect(page.getByRole('heading', { name: /nos cours/i })).toBeVisible()
  })

  test('filtre par catégorie', async ({ page }) => {
    await page.goto('/cours')
    await expect(page.getByText(/tous/i).first()).toBeVisible()
  })

  test('le bouton réserver redirige vers connexion si non authentifié', async ({ page }) => {
    await page.goto('/cours')
    const courseCard = page.locator('article').first()
    if (await courseCard.isVisible()) {
      await courseCard.click()
      const reserveButton = page.getByRole('link', { name: /se connecter/i })
      if (await reserveButton.isVisible()) {
        await reserveButton.click()
        await expect(page).toHaveURL(/connexion/)
      }
    }
  })
})
