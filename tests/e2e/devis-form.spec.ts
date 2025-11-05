import { test, expect } from '@playwright/test';

test.describe('Devis Form', () => {
  test('should complete devis form successfully', async ({ page }) => {
    await page.goto('/devis');

    await expect(page.getByRole('heading', { name: /demandez votre devis/i })).toBeVisible();

    await page.getByRole('radio', { name: /bureaux/i }).click();
    await page.getByRole('button', { name: /suivant/i }).click();

    await page.getByLabel(/surface/i).fill('200');
    await page.getByRole('radio', { name: /hebdomadaire/i }).click();
    await page.getByRole('button', { name: /suivant/i }).click();

    await page.getByLabel(/adresse/i).fill('54 rue Senouque');
    await page.getByLabel(/ville/i).fill('Buc');
    await page.getByRole('button', { name: /suivant/i }).click();

    await page.getByLabel(/nom complet/i).fill('Test User');
    await page.getByLabel(/email/i).fill('test@example.com');
    await page.getByLabel(/téléphone/i).fill('0123456789');
    await page.getByRole('checkbox').check();
    
    await expect(page.getByRole('button', { name: /envoyer/i })).toBeVisible();
  });

  test('should show validation errors on empty submit', async ({ page }) => {
    await page.goto('/devis');

    await page.getByRole('button', { name: /suivant/i }).click();

    await expect(page.getByText(/veuillez sélectionner/i)).toBeVisible();
  });
});
