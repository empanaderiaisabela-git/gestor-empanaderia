import { PRICE_FIELDS, type PriceField, priceFieldsOf } from '@/features/menu/domain/menu-groups';
import type { MenuItemDef } from '@/features/menu/domain/menu-item.schema';
import { type HamPriceInput, hamPriceSchema } from '@/features/menu/domain/pizza-extra.schema';
import { categoryOf } from '@/features/stock/domain/stock-categories';
import { type PriceIncreaseInput, priceIncreaseSchema } from '@/features/stock/domain/stock-increase';
import { type StockEntryDef, type StockEntryInput, stockEntrySchema, type StockLossInput, stockLossSchema, type StockOverwriteInput, stockOverwriteSchema, type StockPricingInput, stockPricingSchema, type VendorStockEntryInput, vendorStockEntrySchema } from '@/features/stock/domain/stock.schema';

export type PriceTexts = Record<PriceField, string>;
export type EntryValues = PriceTexts & { category: string; menuItemId: string; quantity: string; unitCost: string; providerId: string; minStock: string };
export type PricingValues = PriceTexts & { unitCost: string; applyToGroup: boolean };
export type LossValues = { quantity: string; reason: string };
export type FormErrors = Partial<Record<string, string>>;
export type Parsed<T> = { ok: true; input: T } | { ok: false; errors: FormErrors };

type Issue = { path: PropertyKey[]; message: string };

const toNumber = (text: string): number => (text.trim() === '' ? Number.NaN : Number(text.replace(',', '.')));
export const NO_PRICES = { price1: '', price3: '', price6: '', price12: '' };
export const textOf = (value: number | null | undefined): string => (value === null || value === undefined ? '' : String(value));

function errorsOf(issues: readonly Issue[]): FormErrors {
  const errors: FormErrors = {};
  for (const { path, message } of issues) {
    const key = String((path[0] === 'prices' ? path[1] : path[0]) ?? 'form');
    errors[key] ??= message;
  }
  return errors;
}

function pricesOf(values: EntryValues): Record<string, number> | undefined {
  const filled = PRICE_FIELDS.filter((field) => values[field].trim() !== '');
  return filled.length === 0 ? undefined : Object.fromEntries(filled.map((field) => [field, toNumber(values[field])]));
}

type Optional = { unitCost?: number; providerId: string | null; prices?: Record<string, number>; minStock: number | null };

function optionalOf(values: EntryValues): Optional {
  const minStock = values.minStock.trim() === '' ? null : toNumber(values.minStock);
  return { unitCost: values.unitCost.trim() === '' ? undefined : toNumber(values.unitCost), providerId: values.providerId || null, prices: pricesOf(values), minStock };
}

export function parseEntry(values: EntryValues): Parsed<StockEntryInput> {
  const result = stockEntrySchema.safeParse({ menuItemId: values.menuItemId, quantity: toNumber(values.quantity), ...optionalOf(values) });
  return result.success ? { ok: true, input: result.data } : { ok: false, errors: errorsOf(result.error.issues) };
}

export function parseVendorEntry(values: EntryValues): Parsed<VendorStockEntryInput> {
  const result = vendorStockEntrySchema.safeParse({ menuItemId: values.menuItemId, quantity: toNumber(values.quantity) });
  return result.success ? { ok: true, input: result.data } : { ok: false, errors: errorsOf(result.error.issues) };
}

export type Overwritten = { item: MenuItemDef; entry: StockEntryDef | null };

export function parseOverwrite(values: EntryValues, { item, entry }: Overwritten): Parsed<StockOverwriteInput> {
  const target = { menuItemId: item.id, itemVersion: item.version, entry: entry && { id: entry.id, version: entry.version } };
  const result = stockOverwriteSchema.safeParse({ ...target, stock: toNumber(values.quantity), ...optionalOf(values) });
  return result.success ? { ok: true, input: result.data } : { ok: false, errors: errorsOf(result.error.issues) };
}

export function entryValuesOf({ item, entry }: Overwritten): EntryValues {
  const prices = { price1: textOf(item.price1), price3: textOf(item.price3), price6: textOf(item.price6), price12: textOf(item.price12) };
  const unitCost = item.isBase ? '' : textOf(entry ? entry.unitCost : item.unitCost);
  return { category: categoryOf(item), menuItemId: item.id, quantity: String(item.stock), unitCost, providerId: entry?.providerId ?? '', minStock: textOf(item.minStock), ...prices };
}

export function parseHamPrice(text: string, version: number): Parsed<HamPriceInput> {
  const result = hamPriceSchema.safeParse({ price: toNumber(text), version });
  return result.success ? { ok: true, input: result.data } : { ok: false, errors: errorsOf(result.error.issues) };
}

export type IncreaseTexts = { ids: string[]; cost: string; price: string };
const percentOf = (text: string): number | null => (text.trim() === '' ? null : toNumber(text));

export function parseIncrease({ ids, cost, price }: IncreaseTexts): Parsed<PriceIncreaseInput> {
  const result = priceIncreaseSchema.safeParse({ menuItemIds: ids, costPercent: percentOf(cost), pricePercent: percentOf(price) });
  return result.success ? { ok: true, input: result.data } : { ok: false, errors: errorsOf(result.error.issues) };
}

export function parseLoss(menuItemId: string, values: LossValues): Parsed<StockLossInput> {
  const result = stockLossSchema.safeParse({ menuItemId, quantity: toNumber(values.quantity), reason: values.reason });
  return result.success ? { ok: true, input: result.data } : { ok: false, errors: errorsOf(result.error.issues) };
}

export function pricingValuesOf(item: MenuItemDef | null): PricingValues {
  return { unitCost: textOf(item?.unitCost), price1: textOf(item?.price1), price3: textOf(item?.price3), price6: textOf(item?.price6), price12: textOf(item?.price12), applyToGroup: false };
}

export function parsePricing(item: MenuItemDef, values: PricingValues): Parsed<StockPricingInput> {
  const prices = Object.fromEntries(priceFieldsOf(item.group).map((field) => [field, toNumber(values[field])]));
  const result = stockPricingSchema.safeParse({ menuItemId: item.id, version: item.version, unitCost: toNumber(values.unitCost), prices, applyToGroup: values.applyToGroup });
  return result.success ? { ok: true, input: result.data } : { ok: false, errors: errorsOf(result.error.issues) };
}
