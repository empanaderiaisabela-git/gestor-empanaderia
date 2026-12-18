# Feature: stock (ingresos y mermas)

- **US relacionadas**: US-4 (Stock), US-17 (precios al ingresar), US-28 (todos los precios en Stock, "Costo y
  precio"), US-29 (prepizzas y panes de ciabatta) y US-72 (el vendedor ingresa stock, sólo aditivo). Sobre el catálogo de `menu` (US-3). Lo descuentan las ventas desde US-6.
- **Código**: `src/features/stock/` (domain, repository, services, actions, ui, testing). Las tablas están en
  `src/lib/db/stock-schema.ts` y la pantalla en `src/app/(main)/stock/`.

## Qué hace

Muestra el stock de cada gusto y bebida activos, agrupados por grupo, y permite:

- **Ingresar stock**: suma unidades a un gusto y carga el costo para el local (por unidad; en la pizza, por pizza
  entera), el precio de venta (US-17) y el proveedor. El costo actualiza el del gusto y alimenta la ganancia.
  Desde US-28 todos los gustos piden sus precios, también Empanadas (1, 3, 6 y 12) y Ciabattas (unidad).
- **Costo y precio** (US-28 CA-5): cambia el costo y los precios de un gusto de cualquier grupo, sin cantidad. Con la
  casilla "Aplicar este precio a todos los gustos de <Grupo>", copia **sólo los precios** (no el costo) a todos los
  demás gustos del grupo, también a los desactivados, en la misma transacción.
- **Registrar una pérdida** (la merma): descuenta stock con un motivo y guarda el costo del momento.
- **Ver el historial de ingresos** de cada gusto.
- **Prepizzas y panes de ciabatta** (US-29): Pizzas y Ciabattas no guardan stock por gusto. Guardan una **base** por
  grupo, "Prepizza" y "Pan de ciabatta" (`menu_items.is_base`), con su contador, "Ingresar stock" y "Registrar
  pérdida". En Stock, cada base es una **categoría** propia (BUG-23, `domain/stock-categories.ts`), con "—" en
  "Gusto / bebida". Los gustos de esos grupos quedan en las categorías Pizzas y Ciabattas, con "—" en Stock y sólo
  "Costo y precio"; el vendedor no los ve.

## Reglas de negocio

- La cantidad que entra es un entero de 0 o más (desde US-56 acepta 0, para corregir un ingreso cargado por error).
  Las mermas siguen siendo mayores a 0 y, desde US-29, enteras: ya no hay medias pizzas en stock.
- Una merma no puede superar el stock (`INSUFFICIENT_STOCK`).
- **Primer ingreso de un gusto (US-17, US-28)**: costo y precios de venta son obligatorios en todos los grupos
  (`MISSING_COST`, `MISSING_PRICE`). Los precios tienen que ser los de las presentaciones del grupo: los cuatro en
  Empanadas y Sándwich de miga, sólo el de unidad en el resto (`VALIDATION`). En los ingresos siguientes son opcionales:
  vacío conserva el valor actual, que se muestra como placeholder.
- **Costo y precio** pide siempre el costo y todos los precios del grupo, precargados con los actuales. Filtra por
  `id` y `version` del gusto que se abrió: si alguien lo cambió en el medio, `STALE_VERSION` y no se guarda nada.
  Cada gusto que recibe el precio sube su `version`.
- Sin costo nuevo, el ingreso conserva el costo actual del gusto y lo registra en el historial.
- **Bases (US-29)**: el ingreso de una base pide sólo la cantidad y el proveedor (opcional). Se registra con costo 0
  y la base sigue sin costo ni precios (con costo o precios, `VALIDATION`). La pérdida de una base baja el contador
  con costo 0, así no resta de la ganancia. "Costo y precio" de una base da `VALIDATION`.
- **Gustos de Pizzas y Ciabattas (US-29)**: no reciben ingresos ni pérdidas (`VALIDATION`); su costo y su precio se
  cargan con "Costo y precio" de su fila o desde "Ingresar stock": las categorías Pizzas y Ciabattas piden el gusto,
  el costo y el precio (precargados), sin cantidad ni proveedor, y guardan con `setStockPricingAction` (BUG-25).
  Prepizza y Pan de ciabatta toman la base sin pedir gusto (BUG-23). "Aplicar este precio a todos los gustos" no toca la base (`lockGroup` la excluye).
- **Stock mínimo (US-45)**: opcional, por gusto o base, entero de 1 a 100.000. Se carga en "Ingresar stock" en todo
  lo que se stockea por cantidad (no en Pizzas ni Ciabattas). El campo arranca con el mínimo actual; vacío es "sin
  mínimo" (P-5). El stock se ve amarillo cuando es **menor** al mínimo, rojo sin stock y verde en el resto (P-4),
  también para el vendedor.
- **Editar stock (US-70, antes US-46 y US-48)**: el lápiz "Editar stock", el primero de las acciones de la fila, y
  "Editar ingreso" del Historial abren el mismo formulario. El lápiz de la fila trae el último ingreso, y si el gusto
  no tiene ninguno abre igual, sin Proveedor (D-4). La categoría y el gusto se ven, pero no se cambian (D-5). El campo
  **"Stock" arranca con el stock de la grilla y lo pisa**: el gusto queda exactamente en el número escrito, sin restar
  ventas ni sumar ingresos (D-1, D-3). Al guardar:
  - El ingreso conserva su cantidad y su gusto; sólo cambian su costo y su proveedor (D-2).
  - El costo del ingreso pasa a ser el del gusto sólo si cambió y es su ingreso más reciente (P-6). Sin ingreso, el
    costo escrito es el del gusto.
  - Los precios de venta y el mínimo son del gusto: lo que se guarda queda como actual. Costo y precio se comparten con
    la familia de la bebida. Las ventas ya hechas no cambian.
  - Filtra por la `version` del gusto que se abrió (y la del ingreso): si hubo una venta u otro cambio en el medio,
    `STALE_VERSION` y no se guarda nada (D-6).
- **Jamón extra para pizza (US-47)**: es una categoría más de "Ingresar stock" que pide sólo el "Precio de venta",
  precargado con el actual, y guarda con "Guardar" (`setHamPriceAction`). No es un gusto: no aparece en la tabla de
  Stock, en los filtros ni en Alta de productos. Detalle en `docs/features/menu/README.md`.
- **Bebidas por familia (US-51)**: en Coca-Cola y Quilmes, "Ingresar stock" elige Bebida → Litros o mililitros →
  Sabor. Litros es el texto que se cargó en el alta ("500CC", "1.5L") y la familia es grupo + bebida + litros
  exactos. Una bebida cargada antes de US-49 se elige directo en Bebida. El primer sabor de una familia pide costo y
  precio (`MISSING_COST` y `MISSING_PRICE`); los demás los traen precargados, con el proveedor del último ingreso de
  la familia (P-4). Costo y precio son de la familia: un ingreso que los trae, "Costo y precio" (que dice "Se
  aplica a los N sabores", sin la casilla) o la edición de un ingreso los guardan en todos sus sabores
  (`services/stock-family.ts`, `lockFamily`). El stock y el mínimo son de cada sabor (P-3).
- **Registrar aumento (US-50)**: el botón "Registrar aumento", arriba de "Ingresar stock", abre Categoría (sin Prepizza ni
  Pan de ciabatta), sus productos activos tildados (en bebidas, una fila por familia) y los porcentajes de costo y de
  precio de venta. Al menos uno, de más de 0 a 500 (P-1). Sube costo y todos los precios de lo tildado al centavo,
  sin redondeo ($2.750 + 10 % = $3.025). Lo nulo queda nulo (P-2), y una bebida arrastra su familia
  (`services/stock-increase.ts`). Audita `ACTUALIZAR` / `MENU_ITEM` por producto, con antes y después.
- **Ingreso de stock por vendedor (US-72)**: el vendedor puede ingresar stock de forma estrictamente aditiva
  (`cantidad >= 1` y `<= 100.000`) sobre productos ya configurados (aunque su stock haya llegado a `0`) y sobre las
  bases (*Prepizza* y *Pan de ciabatta*), sólo con Categoría, Gusto/bebida y Cantidad que entra. No ve ni envía costo,
  precios, stock mínimo ni proveedor; los gustos sin costo o precio no se habilitan y el servidor responde
  `MISSING_COST` / `MISSING_PRICE`. Conserva el costo y el mínimo actuales, registra `stock_entries` con `userId` del
  vendedor y `providerId: null`, y audita `CREAR` / `STOCK_ENTRY`. Todas las demás acciones (mermas, lápiz, costo y
  precio, aumento, jamón extra e historial) siguen siendo exclusivas del admin.
- Cada movimiento sube la `version` del gusto: si alguien lo estaba editando en Alta de productos, recibe
  `STALE_VERSION` y la lista se vuelve a leer sola (US-38).

## Roles y permisos

| Acción | admin | vendedor | público (sin sesión) |
|---|---|---|---|
| Ver `/stock` | Sí | Categoría, gusto, stock, precio de venta y botón `+` "Ingresar stock" (en productos configurados y bases), sin costo ni acciones de admin (US-31, US-63, US-72) | No |
| Ingresar stock | Sí (`stockEntrySchema`: cantidad `>= 0`, costo, precios, mínimo y proveedor) | Sólo aditivo (`vendorStockEntrySchema`: producto + cantidad entera `>= 1` en productos ya configurados y bases, US-72) | No (`UNAUTHENTICATED`) |
| Costo y precio (y aplicarlo a todo el grupo) | Sí | No (`FORBIDDEN`) | No (`UNAUTHENTICATED`) |
| Registrar una merma | Sí | No (`FORBIDDEN`) | No |
| Ver el historial, con costo y proveedor | Sí | No (lista vacía) | No |

## Server Actions

| Action | Acceso | Entrada (schema) | Respuesta |
|---|---|---|---|
| `registerStockEntryAction(input)` | admin y vendedor | `stockEntrySchema` (admin) / `vendorStockEntrySchema` (vendedor) | `ActionResult<{ menuItemId, stock, version }>` |
| `registerStockLossAction(input)` | admin | `stockLossSchema` | `ActionResult<{ menuItemId, stock, version }>` |
| `setStockPricingAction(input)` | admin | `stockPricingSchema`: `{ menuItemId, version, unitCost, prices, applyToGroup }` (`strictObject`); los precios se validan contra el grupo con `priceIssues` | `ActionResult<MenuItemDef>` (validada con `menuItemRowSchema`) |
| `overwriteStockAction(input)` | admin | `stockOverwriteSchema`: `{ menuItemId, itemVersion, stock, unitCost?, prices?, providerId?, minStock?, entry: { id, version } \| null }` (`strictObject`) | `ActionResult<{ menuItemId, stock, version }>` |
| `fetchStockEntries(menuItemId)` | admin | id del gusto | `StockEntryDef[]` (los últimos 50, con `providerId` y `version`; vacío ante error) |

La grilla lee los gustos con `fetchMenuItems` del feature `menu`. La tabla (desde 1280 px) tiene anchos fijos en Categoría, Stock, Precio de venta y Acciones, y la categoría no se parte en dos renglones (BUG-28).

## Datos

- `stock_entries`: gusto (FK sin borrado en cascada), cantidad (`CHECK >= 0` desde la migración 0031, US-56), costo (`CHECK >= 0`), proveedor
  (nullable), usuario y `version` (migración `0024_editar-ingreso`, US-46). Desde US-70, editar sólo cambia su costo y
  su proveedor.
- `stock_losses`: gusto, cantidad (`numeric(10,1)`, `CHECK > 0` y en medias; desde US-29 Zod la pide entera), costo,
  motivo (`CHECK` no vacío) y usuario. Sólo inserción.
- Las bases son filas de `menu_items` con `is_base = true` (migración `0021_prepizzas-y-panes`, que las crea en 0 y
  deja en 0 el stock de los gustos de Pizzas y Ciabattas). El índice único parcial `menu_items_one_base_per_group`
  permite una por grupo, y el check `menu_items_base_check` exige que no tengan costo ni precios, que estén en Pizzas
  o Ciabattas y que su stock sea entero.
- El stock mínimo vive en `menu_items.min_stock` (`integer`, nullable, check `menu_items_min_stock_check`: nulo o de
  1 a 100.000; migración `0023_stock-minimo`, US-45).
- El stock vive en `menu_items.stock`. Un gusto con ingresos o mermas ya no se borra (`HAS_RELATIONS`).
- Auditoría: `CREAR` / `STOCK_ENTRY` y `PÉRDIDA` / `STOCK_LOSS`, con el stock de antes y de después. Editar el
  stock (US-70) audita `ACTUALIZAR` / `MENU_ITEM` con el nombre, `stockBefore`, `stockAfter` y, si hubo ingreso,
  `entry.before` y `entry.after` (cantidad, costo y proveedor). "Costo y
  precio" audita `ACTUALIZAR` / `MENU_ITEM` con el nombre, el costo, los precios y `appliedTo` (cuántos gustos
  recibieron el precio).
- Concurrencia: `SELECT … FOR UPDATE` sobre el gusto, en la misma transacción (ver `docs/architecture.md`). "Aplicar
  a todos" bloquea además los gustos del grupo, ordenados por id y sin la base (`lockGroup`). `lockBase(group)` bloquea
  la base de un grupo: la usan el cobro y la anulación (feature `order`).

## Errores

| Acción inválida | code | Mensaje | Test |
|---|---|---|---|
| Sin sesión | `UNAUTHENTICATED` | No autorizado (Token faltante) | `actions/stock-actions.contract.test.ts` |
| El vendedor registra una merma (US-16, US-72) | `FORBIDDEN` | Solo los administradores pueden realizar esta acción | `stock-actions.contract.test.ts`, `vendor-stock-entry.contract.test.ts` |
| Vendedor envía cantidad `0`, negativa, decimal, > 100.000, campos de admin (`unitCost`, `prices`, `providerId`, `minStock`) o gusto de Pizzas/Ciabattas (US-72) | `VALIDATION` | Los datos proporcionados no son válidos. | `domain/vendor-stock-entry.schema.test.ts`, `actions/vendor-stock-entry.contract.test.ts` |
| Cantidad negativa o con decimales; merma de 0 o con decimales (desde US-29); motivo vacío | `VALIDATION` | Los datos proporcionados no son válidos. | `stock-actions.contract.test.ts`, `domain/stock.schema.test.ts` |
| Stock mínimo de 0, con decimales o mayor a 100.000 (US-45) | `VALIDATION` | Los datos proporcionados no son válidos. | `actions/stock-min-stock.contract.test.ts`, `domain/stock.schema.test.ts` |
| Ingreso o pérdida de un gusto de Pizzas o Ciabattas (US-29) | `VALIDATION` | Los datos proporcionados no son válidos. | `stock-actions.contract.test.ts`, `services/stock-bases.test.ts` |
| Ingreso de una base con costo o precios (US-29) | `VALIDATION` | Los datos proporcionados no son válidos. | `services/stock-bases.test.ts` |
| "Costo y precio" de una base (US-29) | `VALIDATION` | Los datos proporcionados no son válidos. | `services/stock-bases.test.ts` |
| El gusto ya no existe | `NOT_FOUND` | El producto ya no existe. | `stock-actions.contract.test.ts` |
| Primer ingreso sin costo (US-17) | `MISSING_COST` | Falta el costo para el local. | `services/stock.service.pricing.test.ts` |
| Primer ingreso sin precio de venta (US-17) | `MISSING_PRICE` | Falta el precio de venta. | `services/stock.service.pricing.test.ts` |
| La merma supera el stock (también el de una base) | `INSUFFICIENT_STOCK` | No hay stock suficiente de <gusto o base>. | `stock-actions.contract.test.ts`, `stock.service.int.test.ts`, `stock-bases.test.ts` |
| El gusto cambió entre la lectura y la escritura | `STALE_VERSION` | Los datos en el servidor han cambiado… | `stock.service.test.ts` |
| El vendedor edita el stock (US-70) | `FORBIDDEN` | Solo los administradores pueden realizar esta acción | `actions/overwrite-stock.contract.test.ts` |
| Editar el stock sin versión, con stock negativo, con decimales o mayor a 100.000, o con campos de más | `VALIDATION` | Los datos proporcionados no son válidos. | `overwrite-stock.contract.test.ts`, `domain/stock-overwrite.schema.test.ts` |
| Un ingreso de otro gusto, proveedor sin ingreso, un gusto de Pizzas o Ciabattas, una base con costo | `VALIDATION` | Los datos proporcionados no son válidos. | `services/stock-overwrite.test.ts` |
| Editar con un ingreso que ya no existe | `NOT_FOUND` | El ingreso ya no existe. | `stock-overwrite.test.ts` |
| Hubo una venta u otro cambio en el gusto desde que se abrió, u otro editó el ingreso (D-6) | `STALE_VERSION` | Los datos en el servidor han cambiado… | `overwrite-stock.contract.test.ts`, `stock-overwrite.test.ts`, `stock.service.int.test.ts` |
| Costo y precio sin sesión | `UNAUTHENTICATED` | No autorizado (Token faltante) | `actions/stock-pricing.contract.test.ts` |
| El vendedor cambia costo o precio (US-28) | `FORBIDDEN` | Solo los administradores pueden realizar esta acción | `stock-pricing.contract.test.ts` |
| Costo y precio sin versión, con costo negativo, campos de más o precios que no son los del grupo | `VALIDATION` | Los datos proporcionados no son válidos. | `stock-pricing.contract.test.ts`, `services/stock-pricing.test.ts` |
| Costo y precio de un gusto que ya no existe | `NOT_FOUND` | El producto ya no existe. | `stock-pricing.contract.test.ts`, `stock-pricing.test.ts` |
| Costo y precio de un gusto que cambió desde que se abrió el formulario | `STALE_VERSION` | Los datos en el servidor han cambiado… | `stock-pricing.contract.test.ts`, `stock-pricing.test.ts`, `stock.service.int.test.ts` |

## Pantallas

`src/app/(main)/stock/page.tsx` → `StockPanel`:

- Barra con búsqueda por palabras: aparece la fila que tiene todas las palabras escritas en cualquier columna (sólo el admin busca en el costo; US-71), en cualquier
  orden y sin distinguir mayúsculas ni acentos ("empanada carne" encuentra "Empanada de carne"; ignora "$" y "." para que "12500" encuentre "$12.500"; `matchesAllWords`
  de `src/lib/utils.ts`, US-52), el desplegable "Ordenar Stock" (orden por categoría, stock creciente o decreciente, solo sin
  stock o quitar sin stock; US-34, `domain/stock-order.ts`), el filtro por categoría ("Filtrar Stock") e "Ingresar
  stock". Al ordenar, los gustos sin stock propio van al final y no cuentan como "sin stock" (D-16).
- Grilla con categoría, gusto, stock ("Sin stock" en rojo, amarillo bajo el mínimo con el título "Mínimo: N"; US-45), precio (los del gusto, uno por renglón, o "Sin precio";
  BUG-22) y costo ("Sin costo"). Las acciones de cada fila son el lápiz "Editar stock" (US-70), ingresar, pérdida, "Costo y precio" (ícono `Tags`) e
  historial. La base es su propia categoría, con "—" en gusto, precio y costo y sólo ingresar y pérdida; los gustos de
  Pizzas y Ciabattas muestran "—" en Stock y sólo "Costo y precio" (US-29).
- Modales: `StockEntryModal` (categoría, gusto, cantidad, costo, precios de venta, stock mínimo y proveedor; en Prepizza y Pan de
  ciabatta, sin gusto: sólo cantidad y proveedor; en Pizzas y Ciabattas, gusto, costo y precio, y guarda como "Costo y
  precio"), `StockLossModal`,
  `StockPricingModal` (costo, precios del grupo precargados y la casilla "Aplicar este precio a todos los gustos de
  <Grupo>"), `StockHistoryModal` (cargando, vacío y lista, con "Editar ingreso" en cada uno; también en Prepizza y
  Pan de ciabatta, P-8) y `StockEntryEditModal` ("Editar stock": la categoría y el gusto fijos, "Stock" con el de la
  grilla, costo, precios, mínimo y, si hay ingreso, proveedor; guarda con "Guardar", US-70).

## Tests

- Unit: `domain/stock.schema.test.ts` (con fuzz), `domain/vendor-stock-entry.schema.test.ts` (con fuzz, US-72), `domain/stock-categories.test.ts`, `services/stock.service.test.ts`, `services/stock-pricing.test.ts`,
  `services/stock-bases.test.ts` (US-29) y `ui/stock-forms.test.ts`.
- Contrato y fuzz: `actions/stock-actions.contract.test.ts`, `actions/vendor-stock-entry.contract.test.ts` (US-72) y `actions/stock-pricing.contract.test.ts`.
- Repositorio: `testing/stock-repository.behavior.ts`, contra el fake y contra Drizzle.
- Integración: `services/stock.service.int.test.ts` (5 ingresos y 2 mermas simultáneos; "aplicar a todos" en una
  transacción; ingreso y pérdida de una prepizza con costo 0), `services/stock-vendor.int.test.ts` (US-72), `src/lib/db/precios-por-gusto.migration.int.test.ts` (la
  migración copia el precio de grupo a cada gusto), `src/lib/db/prepizzas-y-panes.migration.int.test.ts` (US-29) y
  `src/lib/db/menu-schema.checks.int.test.ts` (los checks de las bases).
- Componente: `ui/*.test.tsx` (incluye `ui/stock-vendor.test.tsx`).
- E2E: `tests/stock.spec.ts`, `tests/stock-vendedor.spec.ts` (US-72), `tests/stock-editar.spec.ts` (US-70), `tests/stock-precios.spec.ts` (también el "aumento de la docena" con la casilla y la
  ciabatta con "Costo y precio") y `tests/prepizzas.spec.ts` (US-29).
