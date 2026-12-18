'use server';

import { type StockEntryInput, stockEntrySchema, type VendorStockEntryInput, vendorStockEntrySchema } from '@/features/stock/domain/stock.schema';
import { stockService } from '@/features/stock/services/stock.service';
import { type ActionResult, fail } from '@/lib/action-result';
import { verifyAuthOrAdmin } from '@/lib/auth/utils';
import { afterCatalogChange } from '@/lib/catalog-cache';
import { toActionFailure } from '@/lib/db-errors';

export type StockMovementResult = { menuItemId: string; stock: number; version: number };

export async function registerStockEntryAction(input: StockEntryInput | VendorStockEntryInput): Promise<ActionResult<StockMovementResult>> {
  try {
    const caller = await verifyAuthOrAdmin(false);
    const schema = caller.role === 'admin' ? stockEntrySchema : vendorStockEntrySchema;
    const parsed = schema.safeParse(input);
    if (!parsed.success) return fail('VALIDATION');
    const { item } = await stockService.registerEntry(caller, parsed.data);
    const stock = Number(item.stock);
    return afterCatalogChange({ success: true, message: `Stock ingresado: ${item.name} queda con ${stock.toLocaleString('es-AR')}`, data: { menuItemId: item.id, stock, version: item.version } });
  } catch (error) {
    return toActionFailure(error, 'el producto');
  }
}
