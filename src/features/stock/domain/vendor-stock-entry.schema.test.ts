import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { vendorStockEntrySchema } from './stock.schema';

const ITEM = '11111111-1111-4111-8111-111111111111';
const PROVIDER = '22222222-2222-4222-8222-222222222222';
const first = (result: { success: boolean; error?: { issues: { message: string }[] } }): string | undefined => result.error?.issues[0]?.message;

describe('ingreso de stock del vendedor (US-72)', () => {
  it('acepta sólo producto y cantidad entera positiva hasta 100.000', () => {
    expect(vendorStockEntrySchema.parse({ menuItemId: ITEM, quantity: 1 })).toEqual({ menuItemId: ITEM, quantity: 1 });
    expect(vendorStockEntrySchema.parse({ menuItemId: ITEM, quantity: 100_000 })).toEqual({ menuItemId: ITEM, quantity: 100_000 });
  });

  it.each([
    { caso: 'cantidad 0', input: { menuItemId: ITEM, quantity: 0 }, message: 'La cantidad debe ser mayor a 0' },
    { caso: 'cantidad negativa', input: { menuItemId: ITEM, quantity: -3 }, message: 'La cantidad debe ser mayor a 0' },
    { caso: 'cantidad con decimales', input: { menuItemId: ITEM, quantity: 1.5 }, message: 'La cantidad tiene que ser un número entero' },
    { caso: 'cantidad mayor al tope', input: { menuItemId: ITEM, quantity: 100_001 }, message: 'La cantidad es demasiado grande' },
    { caso: 'sin gusto', input: { menuItemId: 'x', quantity: 2 }, message: 'Elegí un gusto o bebida' },
  ])('rechaza $caso con el mensaje exacto', ({ input, message }) => {
    expect(first(vendorStockEntrySchema.safeParse(input))).toBe(message);
  });

  it.each([
    { caso: 'unitCost', extra: { unitCost: 450 } },
    { caso: 'prices', extra: { prices: { price1: 1200 } } },
    { caso: 'providerId', extra: { providerId: PROVIDER } },
    { caso: 'minStock', extra: { minStock: 10 } },
  ])('rechaza campos reservados de admin ($caso)', ({ extra }) => {
    expect(vendorStockEntrySchema.safeParse({ menuItemId: ITEM, quantity: 2, ...extra }).success).toBe(false);
  });

  it('nunca lanza (fuzz)', () => {
    fc.assert(fc.property(fc.anything(), (input) => typeof vendorStockEntrySchema.safeParse(input).success === 'boolean'));
  });
});
