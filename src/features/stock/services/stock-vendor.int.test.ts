import { eq } from 'drizzle-orm';
import { afterAll, beforeEach, describe, expect, it } from 'vitest';
import { db } from '@/lib/db';
import { menuItems } from '@/lib/db/menu-schema';
import { auditLogs } from '@/lib/db/schema';
import { stockEntries } from '@/lib/db/stock-schema';
import { TEST_USER_IDS } from '@/test/as-user';
import { seedTestUser } from '@/test/seed-test-user';
import { truncateAll } from '@/test/truncate-all';
import { stockService } from './stock.service';

const VENDOR = { id: TEST_USER_IDS.vendedor };
const ADMIN = { id: TEST_USER_IDS.admin };
const DOZEN = { price1: '1200.00', price3: '3400.00', price6: '6500.00', price12: '12000.00' };

describe('ingreso de stock aditivo por vendedor en Postgres (US-72)', () => {
  let itemId: string;

  beforeEach(async () => {
    await truncateAll();
    await seedTestUser('admin');
    await seedTestUser('vendedor');
    const [item] = await db.insert(menuItems).values({ group: 'empanadas', name: 'Carne', unitCost: '450.00', minStock: 15, stock: '10', ...DOZEN }).returning({ id: menuItems.id });
    itemId = item.id;
  });

  afterAll(async () => {
    await db.$client.end();
  });

  it('conserva unitCost y minStock, persiste stock_entries con el vendedor y providerId null, y audita CREAR/STOCK_ENTRY', async () => {
    const { entry } = await stockService.registerEntry(VENDOR, { menuItemId: itemId, quantity: 6 });
    const [item] = await db.select().from(menuItems).where(eq(menuItems.id, itemId));
    expect(item).toMatchObject({ stock: '16.0', unitCost: '450.00', minStock: 15, version: 2 });

    const [saved] = await db.select().from(stockEntries).where(eq(stockEntries.id, entry.id));
    expect(saved).toMatchObject({ menuItemId: itemId, quantity: 6, unitCost: '450.00', providerId: null, userId: TEST_USER_IDS.vendedor });

    const [log] = await db.select().from(auditLogs).where(eq(auditLogs.entityId, entry.id));
    expect(log).toMatchObject({ userId: TEST_USER_IDS.vendedor, action: 'CREAR', entity: 'STOCK_ENTRY', detail: { name: 'Carne', quantity: 6, unitCost: 450, stockBefore: 10, stockAfter: 16 } });
  });

  it('soporta ingresos concurrentes del vendedor y admin sin pérdida de unidades', async () => {
    const vendorEntries = Array.from({ length: 3 }, () => stockService.registerEntry(VENDOR, { menuItemId: itemId, quantity: 4 }));
    const adminEntries = Array.from({ length: 2 }, () => stockService.registerEntry(ADMIN, { menuItemId: itemId, quantity: 5 }));
    await Promise.all([...vendorEntries, ...adminEntries]);
    const [item] = await db.select({ stock: menuItems.stock }).from(menuItems).where(eq(menuItems.id, itemId));
    expect(Number(item.stock)).toBe(32);
    expect(await db.select().from(stockEntries)).toHaveLength(5);
  });
});
