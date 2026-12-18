# Plan: Actualización 12 · US-72 — El vendedor puede ingresar stock (sólo aditivo)

- **Ítem del backlog**: `US-72` (y `T-31` de cierre), sección **Actualización 12 · Ingreso de stock por vendedor** en `BACKLOG.md`.
- **Autor**: Agente · **Fecha**: 2026-12-18 · **Estado**: Aprobado (dev, 2026-12-18)
- **Rama**: `feat/us-72-vendedor-ingresa-stock` desde `develop`.
- **Nivel de tests**: **3 (profundo)** — cambia permisos de mutación de stock, agrega validación Zod por rol y toca UI, contratos, integración y E2E. Cierra con `npm run verify` y E2E.
- **Migración de DB**: Ninguna.

## Objetivo

Permitir que el rol `vendedor` agregue stock en `/stock` de forma estrictamente aditiva (`cantidad >= 1`) sobre productos ya existentes y configurados en el sistema (aunque su stock haya llegado a `0`) y sobre bases (*Prepizza* y *Pan de ciabatta*), manteniendo confidenciales los costos para el local y bloqueando cualquier acción de resta, edición, cambio de precios o consulta de historial.

## Descubrimiento (respuestas del dev, 2026-12-18)

| # | Tema | Decisión |
|---|---|---|
| D-1 | Campos del vendedor | Sólo **Categoría**, **Gusto / bebida** (o Bebida → Litros → Sabor) y **Cantidad que entra**. Nunca ve ni envía costo, precios de venta, stock mínimo ni proveedor. |
| D-2 | Productos de primera vez | Un gusto sin costo o precio cargados por un admin no puede recibir stock del vendedor (no aparece habilitado en UI y el servidor responde `MISSING_COST` / `MISSING_PRICE`). Si ya está configurado, sí puede aunque su stock sea `0`. Las bases (*Prepizza*, *Pan de ciabatta*) sí admiten ingreso del vendedor. |
| D-3 | Cantidad válida | Vendedor: entero `>= 1` y `<= 100.000` (rechaza `0`, negativos y decimales). Admin mantiene `>= 0` (US-56). |
| D-4 | Puntos de entrada en UI | En `/stock` solamente, con el mismo flujo **"Ingresar stock"** del admin: botón superior **"Ingresar stock"** + botón **`+` ("Ingresar stock")** por fila habilitada (y en tarjeta mobile), sólo sobre categorías con stock propio (`STOCKED_CATEGORIES`, sin *Pizzas*, *Ciabattas* ni *Jamón extra*). |
| D-5 | Permisos y confidencialidad | El vendedor sigue sin ver *Costo para el local* (`fetchMenuItems` blanquea `unitCost: null`), ni botones de pérdida, lápiz, costo/precio, historial ni aumento. Todas las demás actions de stock siguen devolviendo `FORBIDDEN` (y `fetchStockEntries` devuelve `[]`). `registerStockEntryAction` no devuelve costos. |
| D-6 | Historial y Auditoría | Guarda en `stock_entries` con `userId` del vendedor, `unitCost` actual del gusto (`0` en bases) y `providerId: null`, y audita `CREAR` / `STOCK_ENTRY` con `stockBefore` y `stockAfter`. |
| D-7 | Concurrencia y catálogo | Transacción con `SELECT … FOR UPDATE` (`stockBefore + quantity`) y revalidación del catálogo (`afterCatalogChange`). |
| D-8 | Requerimiento y workspace | Pedido del cliente cargado directo en `BACKLOG.md` (sin `specs.md`). Cambio previo sin commitear en `menu-item-fields.tsx` descartado. |

## Cambios por capa

| Capa | Archivo | Cambio |
|---|---|---|
| domain | `src/features/stock/domain/stock.schema.ts` | Agregar `vendorStockEntrySchema` (`z.strictObject` con `menuItemId` y `quantity` entero `>= 1` y `<= 100.000`) y tipo `VendorStockEntryInput`. |
| domain | `src/features/stock/domain/stock-categories.ts` | Agregar `canVendorRestock(item, items)`: `true` para bases, ítems con `price1 !== null`, o bebidas que heredan precio de su familia (`familySourceOf`); `false` para Pizzas/Ciabattas y productos sin configurar. |
| actions | `src/features/stock/actions/register-stock-entry.ts` | Cambiar `verifyAuthOrAdmin(true)` a `verifyAuthOrAdmin(false)`; elegir `stockEntrySchema` para `admin` y `vendorStockEntrySchema` para `vendedor`. |
| service / repo | — | Sin cambios: `registerEntry` ya bloquea con `FOR UPDATE`, conserva `unitCost` y `minStock` si no vienen en `input`, inserta `stock_entries` con `userId` del caller y `providerId: null`, y audita `CREAR`/`STOCK_ENTRY`. |
| ui | `src/features/stock/ui/stock-forms.ts` | Agregar `parseVendorEntry(values)` validando con `vendorStockEntrySchema`. |
| ui | `src/features/stock/ui/stock-entry-fields.tsx` | Prop `vendorOnly?: boolean` que omite `<CostFields />` (sólo Categoría, Gusto/bebida y Cantidad que entra). |
| ui | `src/features/stock/ui/stock-entry-modal.tsx` | Prop `isAdmin?: boolean` (default `true`). Para vendedor: desactiva `useFamilyProvider`, filtra ítems con `canVendorRestock`, usa `STOCKED_CATEGORIES` sin `ham`, pasa `vendorOnly` y valida/envía con `parseVendorEntry`. |
| ui | `src/features/stock/ui/stock-columns.tsx` | Agregar `VendorStockButton` (sólo `+` "Ingresar stock") y `getVendorStockColumns(onEntry, canAdd)` sin columna de costo. |
| ui | `src/features/stock/ui/stock-panel.tsx` | Habilitar botón superior "Ingresar stock", columna Acciones con `+` y `<StockEntryModal isAdmin={isAdmin} />` para vendedor; montar modales de admin sólo cuando `isAdmin`. |
| ui | `src/features/stock/ui/use-stock-panel.ts` | Evitar `fetchProviders()` y `fetchHamPrice()` cuando `!isAdmin` (respetando el tope de 100 líneas). |

## Errores

| Acción inválida | `code` | Mensaje | Test |
|---|---|---|---|
| Sin sesión | `UNAUTHENTICATED` | No autorizado (Token faltante) | `stock-actions.contract.test.ts` |
| Vendedor envía cantidad `0`, negativa, decimal o > `100.000` | `VALIDATION` | Los datos proporcionados no son válidos. | `stock.schema.test.ts`, contrato |
| Vendedor envía campos de admin (`unitCost`, `prices`, `providerId`, `minStock`) | `VALIDATION` | Los datos proporcionados no son válidos. | `stock.schema.test.ts`, contrato |
| Vendedor intenta ingresar gusto de `pizzas` o `ciabattas` | `VALIDATION` | Los datos proporcionados no son válidos. | contrato |
| Vendedor intenta ingresar producto nuevo sin costo o precio | `MISSING_COST` / `MISSING_PRICE` | Falta el costo para el local. / Falta el precio de venta. | contrato |
| Producto inexistente | `NOT_FOUND` | El producto ya no existe. | contrato |
| Vendedor intenta pérdida, editar stock, costo/precio, aumento o jamón extra | `FORBIDDEN` | Solo los administradores pueden realizar esta acción | contratos existentes |
| Vendedor pide historial de ingresos | — (`[]`) | — | contrato |

## Tests (TDD, Nivel 3)

- **Unit (`domain`)**: `stock.schema.test.ts` (`vendorStockEntrySchema` + fuzz), `stock-categories.test.ts` (`canVendorRestock`).
- **Contrato y fuzz**: `stock-actions.contract.test.ts` (y archivo dedicado si supera 100 líneas): flujo completo de vendedor, confidencialidad de costos, rechazo de campos extra / `0` / negativos / productos sin configurar / pizzas-ciabattas, `FORBIDDEN` en pérdida, `[]` en historial, fuzz como `vendedor`.
- **Integración**: `stock.service.int.test.ts` (o archivo separado ≤ 100 líneas): persistencia en `stock_entries` con `userId` del vendedor, preservación de `unitCost` y `minStock`, concurrencia con ventas/ingresos paralelos.
- **Componente**: `stock-forms.test.ts`, `stock-columns.test.tsx`, `stock-panel.test.tsx` (o `stock-vendor.test.tsx`): vista de vendedor, modal acotado, validación `>= 1`, no invoca `fetchStockEntries`.
- **E2E**: actualizar `tests/navegacion.spec.ts` y agregar `tests/stock-vendedor.spec.ts` (vendedor suma stock, no ve costos ni acciones destructivas, admin ve el ingreso en Historial bajo `vendedor` con costo intacto).

## Verificación

1. `npm run lint && npm run typecheck`
2. `docker compose up -d --wait db-test`
3. `npm run verify` (cobertura ≥ 90/85, integración, mutación Stryker ≥ 70, build)
4. `npm run test:e2e -- navegacion stock stock-vendedor`
