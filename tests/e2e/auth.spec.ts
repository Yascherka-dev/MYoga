import { test, expect } from '@playwright/test'

test.describe('Authentification', () => {
  test('affiche la page de connexion', async ({ page }) => {
    await page.goto('/connexion')
    await expect(page.getByRole('heading', { name: /bienvenue/i })).toBeVisible()
    await expect(page.getByLabel(/email/i)).toBeVisible()
    await expect(page.getByLabel(/mot de passe/i)).toBeVisible()
  })

  test('redirect /dashboard vers /connexion si non authentifié', async ({ page }) => {
    await page.goto('/dashboard')
    await expect(page).toHaveURL(/connexion/)
  })

  test('redirect /admin vers /connexion si non authentifié', async ({ page }) => {
    await page.goto('/admin')
    await expect(page).toHaveURL(/connexion/)
  })
})
