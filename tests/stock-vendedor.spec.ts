import { expect, type Page, test } from '@playwright/test';

async function loginComo(page: Page, usuario: string): Promise<void> {
  await page.goto('/login');
  await page.getByRole('textbox', { name: 'Usuario' }).fill(usuario);
  await page.getByRole('textbox', { name: 'Contraseña' }).fill(usuario);
  await page.getByRole('button', { name: 'Iniciar Sesión' }).click();
}

test.describe('ingreso de stock por vendedor (US-72)', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('el vendedor suma stock sin ver costos ni controles de admin, y el admin ve el ingreso en Historial con el costo intacto', async ({ page }) => {
    await loginComo(page, 'vendedor');
    await expect(page).toHaveURL(/\/ventas$/);
    await page.goto('/stock');
    await expect(page).toHaveURL(/\/stock$/);

    await expect(page.getByRole('columnheader')).toHaveText(['Categoría', 'Gusto / bebida', 'Stock', 'Precio de venta', 'Acciones']);
    await expect(page.getByRole('button', { name: 'Registrar aumento' })).toHaveCount(0);

    await page.getByPlaceholder('Buscar...', { exact: true }).filter({ visible: true }).fill('Bondiola mostaza y miel');
    const fila = page.getByRole('row', { name: /Bondiola mostaza y miel/ });
    await expect(fila.getByTitle('Registrar pérdida')).toHaveCount(0);
    await expect(fila.getByTitle('Editar stock')).toHaveCount(0);
    await expect(fila.getByTitle('Costo y precio')).toHaveCount(0);
    await expect(fila.getByTitle('Historial de ingresos')).toHaveCount(0);

    await fila.getByTitle('Ingresar stock').click();
    await expect(page.getByLabel(/Costo para el local/)).toHaveCount(0);
    await expect(page.getByLabel(/Precio de venta/)).toHaveCount(0);
    await expect(page.getByLabel(/Stock mínimo/)).toHaveCount(0);
    await expect(page.getByLabel(/Proveedor/)).toHaveCount(0);
    await page.getByLabel('Cantidad que entra').fill('7');
    await page.getByRole('button', { name: 'Ingresar', exact: true }).click();

    await expect(page.getByText('Stock ingresado: Bondiola mostaza y miel queda con 55')).toBeVisible();
    await expect(fila.getByText('55', { exact: true })).toBeVisible();

    await page.context().clearCookies();
    await loginComo(page, 'admin');
    await expect(page).toHaveURL(/\/$/);
    await page.goto('/stock');
    await page.getByPlaceholder('Buscar...', { exact: true }).filter({ visible: true }).fill('Bondiola mostaza y miel');
    await page.getByRole('row', { name: /Bondiola mostaza y miel/ }).getByTitle('Historial de ingresos').click();
    await expect(page.getByText('+7')).toBeVisible();
    await expect(page.getByText(/Costo para el local \$450 · Sin proveedor · vendedor/)).toBeVisible();
  });
});
