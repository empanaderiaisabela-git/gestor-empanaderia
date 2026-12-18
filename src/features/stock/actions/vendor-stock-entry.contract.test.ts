import fc from 'fast-check';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { MESSAGES } from '@/config/messages';
import { asUser, TEST_USER_IDS } from '@/test/as-user';
import { fakeStock } from '../testing/fake-stock-unit-of-work';
import { stockItem } from '../testing/stock-item';
import { fetchStockEntries } from './fetch-stock-entries';
import { registerStockEntryAction } from './register-stock-entry';
import { registerStockLossAction } from './register-stock-loss';

vi.mock('@/features/stock/repository/stock-unit-of-work', async () => {
  const { fakeStock: fake } = await import('../testing/fake-stock-unit-of-work');
  return { drizzleStockUnitOfWork: fake };
});

const EMPANADA = stockItem({ id: '11111111-1111-4111-8111-111111111111', stock: '0.0', unitCost: '450.00', price1: '1200.00', price3: '3400.00', price6: '6500.00', price12: '12000.00' });
const PREPIZZA = stockItem({ id: '22222222-2222-4222-8222-222222222222', group: 'pizzas', name: 'Prepizza', unitCost: null, stock: '0.0', isBase: true });
const PIZZA = stockItem({ id: '33333333-3333-4333-8333-333333333333', group: 'pizzas', name: 'Muzza', price1: '11000.00' });
const CIABATTA = stockItem({ id: '44444444-4444-4444-8444-444444444444', group: 'ciabattas', name: 'Bondiola', price1: '6000.00' });
const SIN_COSTO = stockItem({ id: '55555555-5555-4555-8555-555555555555', group: 'coca_cola', name: 'Coca 500', unitCost: null, stock: '0.0' });
const SIN_PRECIO = stockItem({ id: '66666666-6666-4666-8666-666666666666', group: 'coca_cola', name: 'Sprite 500', unitCost: '1500.00', stock: '0.0' });
const PROVIDER = '77777777-7777-4777-8777-777777777777';

describe('ingreso de stock por vendedor (US-72)', () => {
  beforeEach(() => {
    fakeStock.reset();
    fakeStock.state.items.push({ ...EMPANADA }, { ...PREPIZZA }, { ...PIZZA }, { ...CIABATTA }, { ...SIN_COSTO }, { ...SIN_PRECIO });
    fakeStock.state.usernames.set(TEST_USER_IDS.admin, 'admin').set(TEST_USER_IDS.vendedor, 'vendedor');
  });

  it('suma stock en gusto configurado (incluso desde 0) y en base; admin ve el historial con costo intacto y sin exponerlo al vendedor', async () => {
    await asUser({ role: 'vendedor' });
    const entry = await registerStockEntryAction({ menuItemId: EMPANADA.id, quantity: 6 });
    expect(entry).toEqual({ success: true, message: 'Stock ingresado: Carne suave queda con 6', data: { menuItemId: EMPANADA.id, stock: 6, version: 2 } });
    expect(JSON.stringify(entry)).not.toContain('unitCost');
    expect(await registerStockEntryAction({ menuItemId: PREPIZZA.id, quantity: 4 })).toMatchObject({ success: true, data: { stock: 4, version: 2 } });

    await asUser({ role: 'admin' });
    expect(await fetchStockEntries(EMPANADA.id)).toMatchObject([{ quantity: 6, unitCost: 450, providerName: null, username: 'vendedor' }]);
  });

  it.each([
    { caso: 'cantidad 0', input: { menuItemId: EMPANADA.id, quantity: 0 } },
    { caso: 'cantidad negativa', input: { menuItemId: EMPANADA.id, quantity: -2 } },
    { caso: 'cantidad decimal', input: { menuItemId: EMPANADA.id, quantity: 1.5 } },
    { caso: 'cantidad > 100.000', input: { menuItemId: EMPANADA.id, quantity: 100_001 } },
    { caso: 'unitCost', input: { menuItemId: EMPANADA.id, quantity: 2, unitCost: 100 } },
    { caso: 'prices', input: { menuItemId: EMPANADA.id, quantity: 2, prices: { price1: 999 } } },
    { caso: 'providerId', input: { menuItemId: EMPANADA.id, quantity: 2, providerId: PROVIDER } },
    { caso: 'minStock', input: { menuItemId: EMPANADA.id, quantity: 2, minStock: 10 } },
    { caso: 'gusto de pizza', input: { menuItemId: PIZZA.id, quantity: 2 } },
    { caso: 'gusto de ciabatta', input: { menuItemId: CIABATTA.id, quantity: 2 } },
  ])('VALIDATION: rechaza $caso', async ({ input }) => {
    await asUser({ role: 'vendedor' });
    expect(await registerStockEntryAction(input)).toEqual({ success: false, code: 'VALIDATION', error: MESSAGES.ERROR.VALIDATION.INVALID_DATA });
  });

  it('MISSING_COST y MISSING_PRICE: rechaza productos sin configurar', async () => {
    await asUser({ role: 'vendedor' });
    expect(await registerStockEntryAction({ menuItemId: SIN_COSTO.id, quantity: 2 })).toEqual({ success: false, code: 'MISSING_COST', error: 'Falta el costo para el local.' });
    expect(await registerStockEntryAction({ menuItemId: SIN_PRECIO.id, quantity: 2 })).toEqual({ success: false, code: 'MISSING_PRICE', error: 'Falta el precio de venta.' });
  });

  it('sigue recibiendo FORBIDDEN en pérdida y [] en historial', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    await asUser({ role: 'vendedor' });
    expect(await registerStockLossAction({ menuItemId: EMPANADA.id, quantity: 1, reason: 'x' })).toMatchObject({ code: 'FORBIDDEN' });
    expect(await fetchStockEntries(EMPANADA.id)).toEqual([]);
  });

  it('fuzz como vendedor: nunca lanza ni devuelve un código fuera del catálogo', async () => {
    await asUser({ role: 'vendedor' });
    await fc.assert(
      fc.asyncProperty(fc.anything(), async (input) => {
        const result = await Reflect.apply(registerStockEntryAction, undefined, [input]);
        expect(result.success || ['VALIDATION', 'NOT_FOUND', 'MISSING_COST', 'MISSING_PRICE'].includes(result.code ?? '')).toBe(true);
      }),
      { numRuns: 100 }
    );
  });
});
