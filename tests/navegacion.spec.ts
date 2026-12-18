import { expect, type Page, test } from '@playwright/test';

async function loginComo(page: Page, usuario: string): Promise<void> {
  await page.goto('/login');
  await page.getByRole('textbox', { name: 'Usuario' }).fill(usuario);
  await page.getByRole('textbox', { name: 'Contraseña' }).fill(usuario);
  await page.getByRole('button', { name: 'Iniciar Sesión' }).click();
}

function menu(page: Page) {
  return page.getByRole('navigation', { name: 'Menú principal' });
}

test.describe('menú y navegación por rol (US-2)', () => {
  test.describe('vendedor', () => {
    test.use({ storageState: { cookies: [], origins: [] } });

    test('entra a Ventas/Pedidos, ve sólo su menú y no puede abrir secciones ajenas', async ({ page }) => {
      await loginComo(page, 'vendedor');
      await expect(page).toHaveURL(/\/ventas$/);
      await expect(menu(page).getByRole('link')).toHaveText(['Ventas/Pedidos', 'Stock', 'Clientes']);
      await page.goto('/usuarios');
      await expect(page).toHaveURL(/\/ventas$/);
      await page.goto('/');
      await expect(page).toHaveURL(/\/ventas$/);
    });

    test('entra a Stock con categoría, gusto, stock, precio de venta e Ingresar stock, sin costos, aumento ni acciones de admin (US-31, BUG-23, US-63, US-72)', async ({ page }) => {
      await loginComo(page, 'vendedor');
      await expect(page).toHaveURL(/\/ventas$/);
      await page.goto('/stock');
      await expect(page).toHaveURL(/\/stock$/);
      await page.getByLabel('Filtrar Stock').selectOption('prepizzas');
      await expect(page.getByRole('row').nth(1)).toContainText('Prepizza');
      await expect(page.getByRole('columnheader')).toHaveText(['Categoría', 'Gusto / bebida', 'Stock', 'Precio de venta', 'Acciones']);
      await expect(page.getByRole('button').filter({ hasText: 'Ingresar stock' })).toBeVisible();
      await expect(page.getByRole('row').nth(1).getByTitle('Ingresar stock')).toBeVisible();
      await expect(page.getByRole('button', { name: 'Registrar aumento' })).toHaveCount(0);
      await expect(page.getByTitle('Registrar pérdida')).toHaveCount(0);
      await expect(page.getByTitle('Editar stock')).toHaveCount(0);
      await expect(page.getByTitle('Costo y precio')).toHaveCount(0);
      await expect(page.getByTitle('Historial de ingresos')).toHaveCount(0);
      await page.getByLabel('Filtrar Stock').selectOption('todos');
      await page.getByPlaceholder('Buscar...', { exact: true }).filter({ visible: true }).fill('Humita');
      await expect(page.getByRole('row', { name: /Humita/ }).first()).toContainText(/1 unidad: \$/);
      await page.getByPlaceholder('Buscar...', { exact: true }).filter({ visible: true }).fill('Muzza');
      await expect(page.getByRole('cell', { name: 'Muzza', exact: true })).toHaveCount(0);
    });
  });

  test('el admin ve Estadísticas primero y el sidebar de escritorio mide 240 px', async ({ page }) => {
    await page.goto('/clientes');
    await expect(menu(page).getByRole('link').first()).toHaveText('Estadísticas');
    const ancho = await menu(page).evaluate((nav) => nav.closest('.no-print')?.getBoundingClientRect().width ?? 0);
    expect(ancho).toBe(240);
  });
});
