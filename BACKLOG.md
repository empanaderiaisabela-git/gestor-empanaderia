# Backlog

> Estado vigente de todo el trabajo del proyecto. **Si no está acá, no se programa.**
>
> Cómo se usa: [`docs/workflow.md`](docs/workflow.md).

## Índice

- [Convenciones](#convenciones)
- [Sprint 0 · Base técnica](#sprint-0--base-técnica)
- [Sprint 1 · Vender con el modelo de la empanadería](#sprint-1--vender-con-el-modelo-de-la-empanadería)
- [Sprint 2 · Promociones, tarjetas, estadísticas y gastos](#sprint-2--promociones-tarjetas-estadísticas-y-gastos)
- [Sprint 3 · Aclaraciones del dev](#sprint-3--aclaraciones-del-dev)
- [Sprint 4 · Pedido del cliente tras la demo](#sprint-4--pedido-del-cliente-tras-la-demo)
- [Sprint 5 · Cierre de la primera entrega](#sprint-5--cierre-de-la-primera-entrega)
- [Sprint 6 · Revisión del cliente en producción](#sprint-6--revisión-del-cliente-en-producción)
- [Sin sprint asignado](#sin-sprint-asignado)
- [Actualización 1 · Envíos](#actualización-1--envíos)
- [Actualización 2 · Precio de venta en el Stock del vendedor](#actualización-2--precio-de-venta-en-el-stock-del-vendedor)
- [Actualización 3 · Comanda y gustos agrupados](#actualización-3--comanda-y-gustos-agrupados)
- [Actualización 4 · Comanda en negrita](#actualización-4--comanda-en-negrita)
- [Actualización 5 · Precios enteros en la comanda](#actualización-5--precios-enteros-en-la-comanda)
- [Actualización 6 · Comanda más limpia](#actualización-6--comanda-más-limpia)
- [Actualización 7 · Venta con pago pendiente](#actualización-7--venta-con-pago-pendiente)
- [Actualización 9 · El lápiz pisa el stock](#actualización-9--el-lápiz-pisa-el-stock)
- [Actualización 12 · Ingreso de stock por vendedor](#actualización-12--ingreso-de-stock-por-vendedor)

## Convenciones

### Tipos de ítem

| ID      | Qué es                                                                                   | Ejemplo                          |
| ------- | ---------------------------------------------------------------------------------------- | -------------------------------- |
| `US-N`  | **Historia de usuario**: algo que el cliente o el personal ven y usan                    | Vender por docena                |
| `T-N`   | **Habilitador técnico**: no aporta nada visible, pero hace falta para construir lo demás | Instalar Vitest                  |
| `BUG-N` | **Defecto**: algo que funciona mal                                                       | Una acción sin control de sesión |

### Estados

| Estado        | Significa                                                                                                 |
| ------------- | --------------------------------------------------------------------------------------------------------- |
| `Pendiente`   | Cargado, todavía no empezó                                                                                |
| `En progreso` | Alguien lo tomó: tiene dueño y fecha de inicio                                                            |
| `En revisión` | Terminado, verificado e integrado en `develop` con el OK del dev (merge squash local, sin PR); espera la revisión final del dev |
| `Hecho`       | El dev lo aprobó y los cambios ya están en `develop` (o en `main`, en el caso del arranque)               |

### Cuándo se puede tomar un ítem

Cuando cumple la Definition of Ready ([`docs/definition-of-done.md`](docs/definition-of-done.md)):

- Tiene historia y criterios de aceptación medibles, cada uno con su estimación.
- Sus dependencias están en `Hecho`.
- Tiene un plan aprobado en `docs/plans/<ID>-<slug>.md`.

### Cómo se registran los criterios de aceptación (CA)

- Cada CA ocupa **una sola línea**, separada de la siguiente por una línea en blanco.
- `[ ]` = pendiente; `[x]` = cumplido y verificado.
- **Completado**: fecha y hora de cierre en hora de Argentina (`AAAA-MM-DD HH:MM`). Mientras está pendiente dice
  `—`.
- **Horas reales**: el total del ítem, que el dev carga al cerrarlo.

### Cómo se estima

- La implementación la hace el agente y lleva minutos. **El cuello de botella es el dev**: leer el plan,
  inspeccionar el código, verificar, correr los tests y aprobar.
- La **estimación** de un CA es el tiempo total hasta cerrarlo:
  - la implementación del agente;
  - las esperas de comandos (instalar dependencias, CI, Stryker);
  - la revisión del dev.
- La lectura del plan del ítem se suma al primer CA.
- Formato: `20 min`, `1 h`, `1 h 30 min`.

### Plantilla de ítem

```markdown
### <ID> · <título>

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | Pendiente |
| Dueño        | —         |
| Inicio       | —         |
| Tamaño       | S / M / L |
| Depende de   | —         |
| Plan         | —         |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como <rol> quiero <qué>, de forma que <para qué>.
(En un BUG, en lugar de la historia: **Actual** y **Esperado**.)

**Criterios de aceptación**

- [ ] **CA-1** · <criterio medible> · Estimación: 20 min · Completado: —

- [ ] **CA-2** · <criterio medible> · Estimación: 10 min · Completado: —

**Preguntas abiertas**

- <dudas que el dev no puede responder sin el cliente>
```

`Merge` es el hash del commit del ítem en `develop`, y se carga al pasarlo a `Hecho`. No se abren PR: cada ítem se
integra con merge squash local, con el OK del dev (ver [`docs/git.md`](docs/git.md#flujo)).

------------------------------------------------------------------------------------------------------------------------

## Sprint 0 · Base técnica

------------------------------------------------------------------------------------------------------------------------

**Objetivo**: que el flujo completo (requerimiento → backlog → plan → TDD → tests → integración) se pueda ejecutar
de punta a punta.

**Plan del sprint**: [`docs/plans/sprint-0.md`](docs/plans/sprint-0.md) (orden, decisiones del dev y enfoque de cada
ítem). La tabla de abajo está en orden de ejecución.

**Regla del sprint**: no se implementa ninguna US hasta que el Sprint 0 esté `Hecho`. Las US sí se pueden ir
cargando en el Sprint 1 en paralelo.

### Resumen del Sprint 0

| #   | ID                                                                             | Título                                       | Estado      | Depende de         | Estimación      |
| --- | ------------------------------------------------------------------------------ | -------------------------------------------- | ----------- | ------------------ | --------------- |
| —   | [T-1](#t-1--backlog-specs-y-base-inicial-del-repo)                             | Backlog, specs y base inicial del repo       | Hecho       | —                  | 1 h 5 min       |
| —   | [BUG-4](#bug-4--npm-run-dev-se-cuelga-en-compiling-home)                       | `npm run dev` se cuelga en "Compiling /home" | Hecho       | —                  | 42 min          |
| 0   | [T-9](#t-9--flujo-sin-pr-y-backlog-al-día)                                     | Flujo sin PR y backlog al día                | En revisión | —                  | 25 min          |
| 1   | [T-2](#t-2--infraestructura-de-tests)                                          | Infraestructura de tests                     | En revisión | T-1                | 2 h 10 min      |
| 2   | [BUG-2](#bug-2--jwt_secret-con-valor-por-defecto-en-el-código)                 | `JWT_SECRET` con valor por defecto           | En revisión | T-2                | 25 min          |
| 3   | [T-8](#t-8--la-base-de-producción-se-elige-con-app_env)                        | La base de producción se elige con `APP_ENV` | En revisión | T-2                | 55 min          |
| 4   | [BUG-3](#bug-3--scripts-de-base-que-borran-todo-sin-protección)                | Scripts que borran todo sin protección       | En revisión | T-2, T-8           | 35 min          |
| 5   | [T-3](#t-3--gates-eslint-con-reglas-duras-hooks-y-ci)                          | Gates: ESLint con reglas duras, hooks y CI   | En revisión | T-2, T-8           | 3 h             |
| 6   | [BUG-5](#bug-5--consultas-en-paralelo-sobre-la-misma-conexión-en-el-dashboard) | Consultas en paralelo en el dashboard        | En revisión | T-2                | 30 min          |
| 7   | [BUG-6](#bug-6--datos-sensibles-en-los-logs-de-desarrollo-y-lecturas-de-más)   | Datos sensibles en logs y lecturas de más    | En revisión | T-2                | 35 min          |
| 8   | [BUG-9](#bug-9--errores-de-base-de-datos-mal-traducidos)                       | Errores de base de datos mal traducidos      | En revisión | T-2                | 40 min          |
| 9   | [T-4](#t-4--bases-de-la-arquitectura-objetivo)                                 | Bases de la arquitectura objetivo            | En revisión | T-3                | 2 h             |
| 10  | [BUG-1](#bug-1--acciones-de-fotos-de-producto-sin-control-de-sesión)           | Acciones de fotos sin control de sesión      | En revisión | T-4                | 45 min          |
| 11  | [BUG-7](#bug-7--el-password_hash-llega-al-navegador)                           | El `password_hash` llega al navegador        | En revisión | T-4                | 50 min          |
| 12  | [BUG-8](#bug-8--lecturas-de-productos-y-proveedores-sin-sesión)                | Lecturas de productos y proveedores sin sesión | En revisión | T-4                | 30 min          |
| 13  | [T-6](#t-6--e2e-sobre-db-test)                                                 | E2E sobre `db-test`                          | En revisión | T-4, T-8           | 1 h 25 min      |
| 14  | [T-5](#t-5--proveedores-como-feature-molde)                                    | Proveedores como feature molde               | En revisión | T-6                | 5 h             |
| 15  | [T-7](#t-7--cierre-del-sprint-0)                                               | Cierre del Sprint 0                          | En revisión | T-5, BUG-1 a BUG-9 | 1 h             |
|     |                                                                                | **Total del sprint**                         |             |                    | **22 h 32 min** |

### T-1 · Backlog, specs y base inicial del repo

| Campo        | Valor                                                              |
| ------------ | ------------------------------------------------------------------ |
| Estado       | Hecho                                                              |
| Dueño        | Ignacio Tomas                                                      |
| Inicio       | 2026-10-23                                                         |
| Tamaño       | S                                                                  |
| Depende de   | —                                                                  |
| Plan         | [`docs/plans/T-1-base-inicial.md`](docs/plans/T-1-base-inicial.md) |
| Merge        | `f6be135` (arranque directo en `main`, antes de existir `develop`) |
| Horas reales | — (lo carga el dev)                                                |

**Historia**: Como dev quiero un backlog, documentación coherente y el repo versionado con `main` y `develop`, de
forma que el flujo de `docs/workflow.md` se pueda seguir desde el primer ítem.

**Criterios de aceptación**

- [x] **CA-1** · `BACKLOG.md` existe con convenciones, Sprint 0 y Sprint 1 · Estimación: 15 min · Completado: 2026-10-23 21:50

- [x] **CA-2** · Ningún doc ni skill propia apunta a `docs/specs/`; todos usan `docs/requerimientos/specs.md` · Estimación: 5 min · Completado: 2026-10-23 21:49

- [x] **CA-3** · `coding-standards.md` y la skill `code-refactoring` respetan el tope estricto de 100 líneas · Estimación: 5 min · Completado: 2026-10-23 21:49

- [x] **CA-4** · `docs/workflow.md` describe la entrada de requerimientos (§0) · Estimación: 5 min · Completado: 2026-10-23 21:49

- [x] **CA-5** · Existe el índice de ADRs `docs/adr/README.md` · Estimación: 5 min · Completado: 2026-10-23 21:51

- [x] **CA-6** · `npm run skills:check` en verde · Estimación: 5 min · Completado: 2026-10-23 21:51

- [x] **CA-7** · Lo que se va a commitear no tiene secretos ni logs (sin el `JWT_SECRET` por defecto, `*.log` ignorados) · Estimación: 10 min · Completado: 2026-10-23 22:07

- [x] **CA-8** · `main` y `develop` existen en `origin` con el commit inicial, sin ningún `.env` · Estimación: 15 min · Completado: 2026-10-24 15:09

**Preguntas resueltas** (dev, 2026-10-23)

El repo de GitHub es **público**, así que:

- El `JWT_SECRET` por defecto se quita **antes** del primer commit, para que nunca se publique (ver BUG-2).
- `src/lib/contact/contact.config.ts` queda como está: por ahora sólo se despliega el gestor y el catálogo público
  queda en el código, sin publicar.
- `eslint-error.log` se borra y `*.log` pasa al `.gitignore`.
- El commit y el push esperan la revisión del dev.

**Avance de CA-8** (2026-10-24 15:08): el dev aprobó el commit inicial **sólo en su PC**. Se hizo `f6be135 chore:
base inicial del proyecto` en `main` y se creó `develop` localmente, que es la rama activa. Todavía no se subió nada
a GitHub, así que CA-8 sigue pendiente hasta el push de `main` y `develop`.

**CA-8 cumplido** (2026-10-24 15:09): a pedido del dev se subieron `main` y `develop` a GitHub. Las dos apuntan a
`f6be135` y `main` es la rama por defecto del repo.

**Cerrado por el dev** (2026-10-24 15:14): T-1 pasa a `Hecho`. Las horas reales quedan sin cargar.

### T-9 · Flujo sin PR y backlog al día

| Campo        | Valor                                                         |
| ------------ | ------------------------------------------------------------- |
| Estado       | En revisión                                                   |
| Dueño        | Ignacio Tomas                                                 |
| Inicio       | 2026-10-24                                                    |
| Tamaño       | S                                                             |
| Depende de   | —                                                             |
| Plan         | [`docs/plans/sprint-0.md`](docs/plans/sprint-0.md) (sección 0) |
| Merge        | —                                                             |
| Horas reales | —                                                             |

**Historia**: Como dev quiero que el flujo documentado refleje que no se usan pull requests y que el backlog tenga
todo el Sprint 0 ordenado, de forma que cada ítem se integre siempre igual y nada quede afuera del backlog.

**Criterios de aceptación**

- [x] **CA-1** · Ningún doc del flujo, skill propia ni regla pide abrir un PR; `docs/git.md` describe el merge squash local y el cierre de sprint con merge local y tag · Estimación: 15 min · Completado: 2026-10-24 15:55

- [x] **CA-2** · `BACKLOG.md` con el campo `Merge`, los ítems nuevos (T-8, BUG-7 a BUG-12), las dependencias y el orden de `docs/plans/sprint-0.md` · Estimación: 8 min · Completado: 2026-10-24 15:55

- [x] **CA-3** · `npm run skills:check` en verde después de `skills:sync` · Estimación: 2 min · Completado: 2026-10-24 15:55

**Decisiones del dev** (2026-10-24)

- **Sin PR, como regla general.** Rama por ítem y, con el OK del dev, `git merge --squash` a `develop`, push y
  borrado de la rama. El cierre de sprint es un merge local `develop → main` con el tag.
- Entran al Sprint 0 tres hallazgos de la exploración del código: BUG-7, BUG-8 y BUG-9. BUG-10, BUG-11 y BUG-12
  quedan en el Sprint 1.
- T-8 (la base de producción se elige con `APP_ENV`) va antes de T-3, y T-6 (E2E sobre `db-test`) antes de T-5.

### T-2 · Infraestructura de tests

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Ignacio Tomas |
| Inicio       | 2026-10-24 |
| Tamaño       | M         |
| Depende de   | T-1       |
| Plan         | [`docs/plans/T-2-infraestructura-de-tests.md`](docs/plans/T-2-infraestructura-de-tests.md) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como dev quiero poder correr tests unit, de contrato, fuzz e integración contra una base
descartable, de forma que cada ítem se pueda hacer con TDD.

**Criterios de aceptación**

- [x] **CA-1** · Vitest configurado según la guía oficial de Next.js (proyectos `unit` e `integration`, alias `@/`, `server-only` reemplazado por un módulo vacío) · Estimación: 40 min · Completado: 2026-10-24 16:15

- [x] **CA-2** · Servicio `db-test` en `docker-compose.yml` (postgres:15, puerto 5434, `tmpfs`) y `.env.test` · Estimación: 15 min · Completado: 2026-10-24 16:15

- [x] **CA-3** · El `globalSetup` de integración aborta si la URL no es la de `db-test`, y aplica las migraciones y `unaccent` · Estimación: 30 min · Completado: 2026-10-24 16:15

- [x] **CA-4** · `.env.example` (con `!.env.example` en `.gitignore`) y los scripts `typecheck`, `test`, `test:watch`, `test:coverage`, `test:int` y `test:e2e` · Estimación: 15 min · Completado: 2026-10-24 16:15

- [x] **CA-5** · Un test unit y uno de integración de prueba pasan; `npm run typecheck` en verde · Estimación: 15 min · Completado: 2026-10-24 16:15

- [x] **CA-6** · ADR "Vitest como runner de tests con Next.js" · Estimación: 15 min · Completado: 2026-10-24 16:15

**Notas**

- **Desvío de la guía de Next**: el alias `@/` usa `resolve.tsconfigPaths`, que es nativo en Vite 8, en lugar del
  plugin `vite-tsconfig-paths` (el propio Vite pide no usar el plugin). Va en el ADR 0001.
- **`@types/node` pasó de `^20` a `^22`**: Vitest 5 lo pide, y coincide con el Node del proyecto (22.15).
- **Evidencia de la guarda (CA-3)**: sin `.env.test`, con la URL del 5433, con `NODE_ENV=production` y con
  `db-test` apagada, `vitest --project integration` sale con código 1 y el mensaje en español. Con `.env.test` y
  `db-test` nueva, aplica las 6 migraciones y pasa.
- **Bug de Vite 8**: al imprimir un error del `globalSetup`, el mapeo del stack falla y oculta el mensaje. El setup
  relanza los errores con un stack plano (ver ADR 0001).
- La migración `0005_enable-unaccent` va a correr en producción en el próximo `db:migrate`. Es idempotente.

### T-8 · La base de producción se elige con `APP_ENV`

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Ignacio Tomas |
| Inicio       | 2026-10-24 |
| Tamaño       | S         |
| Depende de   | T-2       |
| Plan         | [`docs/plans/T-8-base-explicita.md`](docs/plans/T-8-base-explicita.md) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como dev quiero que la base de producción sólo se use cuando lo pido explícitamente, de forma que ni
`next build`, ni `next start`, ni un test o un script le peguen a Supabase por accidente.

Hoy `src/lib/db/index.ts` y `drizzle.config.ts` eligen la base por `NODE_ENV`. `next build` y `next start` corren con
`NODE_ENV=production`, así que cargan `.env.prod`. Además, `/home` se prerenderiza en el build y lee los productos,
así que un `npm run build` local consulta la base de producción, y en el CI no hay forma de apuntar a `db-test`.

**Criterios de aceptación**

- [x] **CA-1** · Una función pura resuelve la configuración: producción sólo con `APP_ENV=production` (`DATABASE_URL` y SSL); si no, `LOCAL_DATABASE_URL` obligatoria y sin SSL. Tests en tabla, incluido `NODE_ENV=production` sin `APP_ENV` → base local · Estimación: 20 min · Completado: 2026-10-24 16:24

- [x] **CA-2** · `src/lib/db/index.ts` y `drizzle.config.ts` la usan, y `npm run build` prerenderiza `/home` contra la base local, verificado · Estimación: 20 min · Completado: 2026-10-24 16:24

- [x] **CA-3** · `.env.example`, `docs/architecture.md` (Entornos), `docs/initial_prompt.md` y los comandos contra producción (`APP_ENV=production npm run …`) actualizados; ADR "La base se elige con `APP_ENV`, no con `NODE_ENV`" · Estimación: 15 min · Completado: 2026-10-24 16:24

**Notas**

- Quien despliegue la app (el hosting está a definir) tiene que definir `APP_ENV=production`.
- **Evidencia de CA-2**: `npm run build` con `DATABASE_URL` apuntando a una IP inalcanzable (203.0.113.1) terminó con
  código 0, prerenderizó `/home` (ISR de 30 s) y el log mostró las 2 consultas del catálogo por la configuración
  local. No hubo ningún intento de conexión al host falso. En esta PC no existe `.env.prod`.
- `APP_ENV` desconocido (`prod`, `PRODUCTION`…) es un error, para que una errata no elija una base sin querer.
- La guarda de los tests de integración (T-2) también rechaza `APP_ENV=production`.

### T-3 · Gates: ESLint con reglas duras, hooks y CI

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Ignacio Tomas |
| Inicio       | 2026-10-24 |
| Tamaño       | M         |
| Depende de   | T-2, T-8  |
| Plan         | [`docs/plans/T-3-gates.md`](docs/plans/T-3-gates.md) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como dev quiero que las reglas duras de `AGENTS.md` se hagan cumplir solas, de forma que el código
nuevo no pueda violarlas.

**Criterios de aceptación**

- [x] **CA-1** · ESLint rechaza las violaciones de las reglas duras (ver detalle) · Estimación: 45 min · Completado: 2026-10-24 16:41

- [x] **CA-2** · `eslint-legacy.json` lista los archivos heredados que hoy las violan; el CI rechaza un push que agregue entradas · Estimación: 30 min · Completado: 2026-10-24 16:41

- [x] **CA-3** · Corregido el error de `react-hooks/immutability` en `product-photos-manager.tsx`; `npm run lint` en verde · Estimación: 10 min · Completado: 2026-10-24 16:41

- [x] **CA-4** · lefthook: `pre-commit` (bloquea `.env`, lint, typecheck), `commit-msg` (commitlint), `pre-push` (`test:coverage`, `skills:check`) · Estimación: 20 min · Completado: 2026-10-24 16:41

- [x] **CA-5** · `.github/workflows/ci.yml` en cada push a `develop`/`main` · Estimación: 45 min · Completado: 2026-10-24 16:46

- [x] **CA-6** · Demostrado que se rechazan un mensaje de commit inválido, un `.env` staged y un archivo nuevo de 101 líneas · Estimación: 15 min · Completado: 2026-10-24 16:41

- [x] **CA-7** · ADR "Reglas estrictas en código nuevo con lista legacy que sólo se achica" · Estimación: 15 min · Completado: 2026-10-24 16:41

**Notas**

- **CA-1**: además de las reglas del detalle, `as` (salvo `as const`) y los tipos de retorno explícitos en lo
  exportado. La excepción a "cero comentarios" se marca con `Por qué:`. `src/test/eslint-rules.test.ts` verifica cada
  regla (22 casos).
- **CA-2**: 143 archivos heredados (142 de código y `globals.css`). `npm run lint:legacy -- <ref>` falla si la lista
  crece, tiene repetidos o apunta a archivos que ya no existen.
- **CA-6**, evidencia en esta rama, con los hooks instalados:
  - `git commit -m "cambio cualquiera"`: commitlint rechaza con `subject-empty` y `type-empty`.
  - `.env.demo` en el stage: "Commit bloqueado: no se commitean archivos .env reales".
  - `src/lib/demo-101.ts` de 101 líneas: `max-lines` "File has too many lines (101)".
- Los tests no tienen `max-lines-per-function` (los `describe` son estructura); el tope por archivo y `max-params`
  sí aplican.
- **CA-5**: la primera corrida del CI (run 40126729595, push de `036ee6c` a `develop`) terminó en verde en los 4 jobs
  (quality, unit, integración y build contra `db-test`). El primer push lo frenó el `pre-push`: la cobertura medía la
  config de ESLint, y se corrigió excluyendo `eslint/` y `scripts/` antes de publicar.

**Detalle**

- **Reglas de CA-1**:
  - Archivos de más de 100 líneas físicas.
  - Funciones de más de 40 líneas o con más de 3 parámetros.
  - `any` y `!`.
  - `sql` de Drizzle fuera de `schema.ts`.
  - Importaciones prohibidas entre capas.
  - Comentarios.
- **Lista legacy (CA-2)**: en esos archivos se apagan *sólo* las reglas nuevas.
- **CI (CA-5)**: lint, typecheck, cobertura, integración, build (contra `db-test`, gracias a T-8), `skills:check` y
  chequeo de la lista legacy. El job de E2E se suma en T-6 y el de mutación en T-5. La estimación incluye esperar
  las primeras corridas y corregir lo que falle.

### T-4 · Bases de la arquitectura objetivo

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Ignacio Tomas |
| Inicio       | 2026-10-24 |
| Tamaño       | M         |
| Depende de   | T-3       |
| Plan         | [`docs/plans/T-4-bases-arquitectura.md`](docs/plans/T-4-bases-arquitectura.md) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como dev quiero las piezas transversales de la arquitectura objetivo, de forma que cualquier feature
pueda migrarse o crearse siguiendo `docs/architecture.md`.

**Criterios de aceptación**

- [x] **CA-1** · `AppError(code)` y su catálogo en `src/lib/errors/`, con los mismos textos que `src/config/messages.ts`; el código heredado muestra los mismos mensajes · Estimación: 45 min · Completado: 2026-10-24 17:20

- [x] **CA-2** · El caso de error de `ActionResult` suma `code` y conserva `error` · Estimación: 15 min · Completado: 2026-10-24 17:20

- [x] **CA-3** · `withTransaction` en `src/lib/db/`, `import 'server-only'` en `src/lib/db/index.ts` y `formatDateTime` en `America/Argentina/Buenos_Aires` · Estimación: 30 min · Completado: 2026-10-24 17:20

- [x] **CA-4** · Helpers de test `asUser({ role })` y `truncateAll()`, con un test de `asUser` contra `verifyAuthOrAdmin` · Estimación: 30 min · Completado: 2026-10-24 17:20

**Notas**

- **CA-1**: códigos `VALIDATION`, `UNAUTHENTICATED`, `SESSION_EXPIRED`, `INACTIVE_USER`, `FORBIDDEN`, `NOT_FOUND`,
  `DUPLICATE`, `HAS_RELATIONS`, `RELATION_NOT_FOUND`, `STALE_VERSION` y `UNEXPECTED`, con los textos que ya veía el
  usuario (los de `MESSAGES` y los de `verifyAuthOrAdmin`/`verifyToken`, que ahora lanzan `AppError`).
  `src/lib/errors.ts` pasó a `src/lib/errors/legacy-errors.ts`, y `@/lib/errors` sigue resolviendo para los 12
  archivos que lo importan.
- **CA-2**: `code` es opcional en el tipo, para no romper el código heredado. `fail(code)` y
  `toActionFailure(error, entidad)` lo completan siempre, y el segundo nunca filtra el mensaje de un error desconocido.
- **CA-3**: con `server-only`, un script corrido con `tsx` sin la condición falla (verificado). Los scripts `db:*`, el
  paso de seed de `reset-full` y `test:e2e` corren con `--conditions=react-server`. `db:seed` contra `db-test` y
  `next build` funcionan.
- **CA-4**: `truncateAll()` se había adelantado en BUG-5. `asUser` usa un `next/headers` simulado (setup global) y
  un spy de `getUserById`. En unit, `@/lib/db` falla al usarse.
- **Para T-6**: el `webServer` de Playwright tiene que vaciar `NODE_OPTIONS`, porque la condición `react-server`
  aplicada a `next start` rompería el render.

### T-5 · Proveedores como feature molde

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Ignacio Tomas |
| Inicio       | 2026-10-24 |
| Tamaño       | L         |
| Depende de   | T-6       |
| Plan         | [T-5-proveedores-molde](docs/plans/T-5-proveedores-molde.md) |
| Merge        | `02996ca` (avance) y el squash del cierre |
| Horas reales | ≈ 4 h 30 min |

**Historia**: Como dev quiero una feature completa en la arquitectura objetivo y con todos los tipos de test, de
forma que sirva de molde para las demás y demuestre el flujo de punta a punta.

**Criterios de aceptación**

- [x] **CA-1** · `tests/proveedores.spec.ts` pasa antes y después, sobre `db-test` (T-6): no cambia el comportamiento visible · Estimación: 20 min · Completado: 2026-10-24 21:27

- [x] **CA-2** · `provider` tiene `domain`, `repository` (más fake), `services`, `actions` y `ui` según las reglas duras, y sale de `eslint-legacy.json` · Estimación: 2 h · Completado: 2026-10-24 18:55

- [x] **CA-3** · Una suite de comportamiento del repositorio corre contra el fake y contra Drizzle · Estimación: 30 min · Completado: 2026-10-24 18:55

- [x] **CA-4** · Un test de contrato por fila de la tabla de errores (`DUPLICATE`, `STALE_VERSION`, `HAS_RELATIONS`, permisos) · Estimación: 30 min · Completado: 2026-10-24 18:55

- [x] **CA-5** · Activar/desactivar un proveedor filtra por `version`, con su test · Estimación: 15 min · Completado: 2026-10-24 18:55

- [x] **CA-6** · Stryker configurado (`test:mutation`, `verify`); mutación ≥ 70 y cobertura ≥ 90/85 en `provider` · Estimación: 40 min · Completado: 2026-10-24 21:25

- [x] **CA-7** · `docs/features/provider/README.md` desde la plantilla · Estimación: 15 min · Completado: 2026-10-24 21:32

- [x] **CA-8** · Recorrió `start-task` → `finish-task` → merge squash local a `develop` con CI verde en el push · Estimación: 30 min · Completado: 2026-10-24 21:33

**Detalle**

- CA-2 es la revisión más pesada del sprint: unos 15 archivos nuevos o partidos. La estimación es casi toda lectura
  de código del dev.

**Avance (2026-10-24 18:55)**: integrado parcialmente en `develop` porque se cortó la sesión.

- **Hecho**:
  - `provider` quedó con domain (`strictObject`), repository (interfaz, Drizzle y unidad de trabajo con auditoría),
    fake, service, una action por archivo y UI en `features/provider/ui`. Salió de `eslint-legacy.json` (139 → 132).
  - La suite de comportamiento corre contra el fake y contra Drizzle (CA-3).
  - Contratos por fila de la tabla de errores (`UNAUTHENTICATED`, `FORBIDDEN`, `VALIDATION`, `DUPLICATE`,
    `STALE_VERSION`, `HAS_RELATIONS`) y un fuzz (CA-4).
  - Activar/desactivar y borrar exigen `version` (CA-5).
  - 184 unit y 27 de integración en verde; lint y cobertura en verde.

**Cierre (2026-10-24 21:33)**:

- CA-1: `tests/proveedores.spec.ts` 24/24 en verde sobre `db-test` después del refactor.
- CA-6: `stryker.config.mjs` (con `vitest.mutation.config.mts`, sólo los tests de `provider` y `src/lib/errors`),
  `test:mutation`, `verify` y un job `mutation` en el CI. Score **97,46** (115 muertos, 3 sobrevivientes en
  `providerRowSchema`); cobertura 97,75 % de líneas.
- CA-7: `docs/features/provider/README.md`.
- Proyecto `component` de Vitest (jsdom) con su primer test, `provider-form-fields.test.tsx`. `test` y
  `test:coverage` corren `unit` y `component`: 186 tests.
- El commit `02996ca` del avance quedó con el título de T-6 (mensaje vacío por error); lo aclara `35868e0`.

### BUG-1 · Acciones de fotos de producto sin control de sesión

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Ignacio Tomas |
| Inicio       | 2026-10-24 |
| Tamaño       | S         |
| Depende de   | T-4       |
| Plan         | [`docs/plans/BUG-1-fotos-sesion.md`](docs/plans/BUG-1-fotos-sesion.md) |
| Merge        | —         |
| Horas reales | —         |

**Actual**: `upload-product-photo.ts`, `delete-product-photo.ts` y `get-product-photos.ts` (en
`src/features/product/actions/`) no verifican sesión ni rol. Cualquiera puede invocarlas con un POST.

**Esperado**: `admin` y `vendedor` pueden subir, borrar y listar fotos; sin sesión válida se recibe
`UNAUTHENTICATED`.

**Criterios de aceptación**

- [x] **CA-1** · Un test `regression BUG-1` por acción, que falla antes del fix · Estimación: 20 min · Completado: 2026-10-24 17:30

- [x] **CA-2** · Las tres acciones verifican sesión y permiten `admin` y `vendedor` · Estimación: 15 min · Completado: 2026-10-24 17:30

- [x] **CA-3** · El `vendedor` ve el botón de fotos en la tabla y en la tarjeta de productos, con su test · Estimación: 10 min · Completado: 2026-10-24 17:30

**Preguntas resueltas** (dev, 2026-10-24)

- Subir, borrar y listar fotos: `admin` y `vendedor`. Por eso se le muestra el botón al vendedor (hoy sólo lo ve el
  admin).

**Notas**

- **CA-1**: `product-photos.contract.test.ts`. Antes del fix, subir una foto sin sesión **llamaba a Cloudinary**, y
  las otras dos llegaban a la base. Ahora las tres devuelven `{ code: 'UNAUTHENTICATED' }`.
- **CA-2**: `product-photos.contract.int.test.ts`: admin y vendedor suben, listan y borran contra `db-test`, con
  Cloudinary reemplazado por un fake. El cambio en las acciones es mínimo y siguen en la lista legacy; la validación
  y la auditoría de las fotos son BUG-11.
- **CA-3**: `canManagePhotos(role)` en `product/domain/product-permissions.ts` y render a HTML de la tabla y del menú
  de la tarjeta. Con la condición vieja, el test del vendedor falla.
- La cobertura excluye ahora los archivos de `eslint-legacy.json` y los helpers de test: el umbral es para el código
  nuevo (`docs/testing.md`).

### BUG-2 · `JWT_SECRET` con valor por defecto en el código

| Campo        | Valor                            |
| ------------ | -------------------------------- |
| Estado       | En revisión                      |
| Dueño        | Ignacio Tomas                    |
| Inicio       | 2026-10-23                       |
| Tamaño       | S                                |
| Depende de   | T-2 (para el test)               |
| Plan         | — (fix adelantado dentro de T-1) |
| Merge        | —                                |
| Horas reales | —                                |

**Actual** (antes del fix): `src/lib/auth/jwt.ts` usaba un secreto escrito en el código si faltaba la variable de
entorno.

**Esperado**: sin `JWT_SECRET` no se pueden firmar ni verificar sesiones, y `.env.example` documenta la variable.

**Criterios de aceptación**

- [x] **CA-1** · El secreto ya no está en el código y la variable es obligatoria · Estimación: 10 min · Completado: 2026-10-23 22:06

- [x] **CA-2** · Test `regression BUG-2`: sin la variable, firmar y verificar falla con un error claro (requiere T-2) · Estimación: 10 min · Completado: 2026-10-24 16:18

- [x] **CA-3** · `JWT_SECRET` documentada en `.env.example` (se crea en T-2) · Estimación: 5 min · Completado: 2026-10-24 16:15

**Notas**

- CA-1 se adelantó para que el secreto nunca llegara al repo público. Es una **excepción a TDD aprobada por el
  dev**: el test (CA-2) se escribe en cuanto exista Vitest.
- `getSecretKey()` lee la variable al usarla, para que `next build` no falle donde no esté definida.
- Verificado a mano con `tsx`: con la variable, firma y verificación funcionan; sin ella, falla con "Falta la
  variable de entorno JWT_SECRET.". `tsc` y ESLint en verde.
- Las credenciales de login no cambian: `admin`/`admin` y `vendedor`/`vendedor` viven en la base (seed), son
  temporales y se borran cuando estén las cuentas reales.
- **CA-2** (2026-10-24): `src/lib/auth/jwt.test.ts`. Como el fix ya estaba aplicado, el rojo se mostró simulando el
  código anterior (secreto por defecto): los dos tests `regression BUG-2` fallaron, y con el fix pasan.

### BUG-3 · Scripts de base que borran todo sin protección

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Ignacio Tomas |
| Inicio       | 2026-10-24 |
| Tamaño       | S         |
| Depende de   | T-2, T-8  |
| Plan         | [`docs/plans/BUG-3-guarda-scripts.md`](docs/plans/BUG-3-guarda-scripts.md) |
| Merge        | —         |
| Horas reales | —         |

**Actual**: `db:seed`, `db:reset-data` y `db:reset-full` borran todas las tablas, también con
`NODE_ENV=production` (Supabase).

**Esperado**: se niegan a correr si la configuración es de producción (`APP_ENV=production`, ver T-8) o si la URL no
es local o de test.

**Criterios de aceptación**

- [x] **CA-1** · Función de guarda con su test `regression BUG-3` · Estimación: 25 min · Completado: 2026-10-24 16:27

- [x] **CA-2** · Los tres scripts usan la guarda antes de borrar · Estimación: 10 min · Completado: 2026-10-24 16:27

**Notas**

- La guarda (`src/lib/db/scripts/assert-safe-to-wipe.ts`) valida la URL que resuelve `database-config.ts` (T-8):
  bloquea `APP_ENV=production`, una URL inválida y cualquier host que no sea `localhost`/`127.0.0.1`.
- **Evidencia**: con `APP_ENV=production` y con un host remoto falso, `db:seed`, `db:reset-data` y `db:reset-full`
  salen con código 1 y el mensaje "Script destructivo bloqueado…"; `reset-full` no llega al paso 1. `db:seed` contra
  `db-test` funciona (2 usuarios, 5 productos).
- `reset-full` lee el `.env` en una copia del entorno, así sus pasos se comportan igual que antes.
- `wipe-db.ts` (sin script npm), el `db:generate` de `reset-full` y `db:seed-users` quedan para BUG-10.

### BUG-4 · `npm run dev` se cuelga en "Compiling /home"

| Campo        | Valor                                          |
| ------------ | ---------------------------------------------- |
| Estado       | Hecho                                          |
| Dueño        | Ignacio Tomas                                  |
| Inicio       | 2026-10-24                                     |
| Tamaño       | S                                              |
| Depende de   | —                                              |
| Plan         | — (aprobado en la sesión; causa y pasos abajo) |
| Merge        | `f6be135`                                      |
| Horas reales | —                                              |

**Actual**: `npm run dev` arranca, pero se queda en `○ Compiling /home ...` y localhost nunca responde. Hay un
`package-lock.json` vacío en `C:\Users\hermi\` y Next 16 toma el lockfile de más arriba como raíz del workspace,
así que Turbopack trabaja sobre toda la carpeta de usuario (`AppData`, `OneDrive`…). El log lo avisa: *"Next.js
inferred your workspace root, but it may not be correct"*.

**Esperado**: la raíz es siempre la carpeta del proyecto, `/home` compila y localhost responde. Además, la base
local y `.env.local` quedan listos para loguearse.

**Criterios de aceptación**

- [x] **CA-1** · `next.config.ts` fija `turbopack.root` en la carpeta del proyecto y desaparece el aviso de lockfiles · Estimación: 5 min · Completado: 2026-10-24 13:10

- [x] **CA-2** · Lockfile vacío de `C:\Users\hermi` borrado y caché `.next` limpia · Estimación: 2 min · Completado: 2026-10-24 13:09

- [x] **CA-3** · `npm run dev` compila `/home` y responde 200 · Estimación: 10 min · Completado: 2026-10-24 13:10

- [x] **CA-4** · Base local lista (compose, migraciones, `unaccent`, seed) y `.env.local` creado; el login `admin`/`admin` funciona · Estimación: 15 min · Completado: 2026-10-24 14:28

- [x] **CA-5** · El `npm run dev` del dev sirve `/login` (200) y permite loguearse; las verificaciones del agente no dejan la caché de Turbopack corrupta · Estimación: 10 min · Completado: 2026-10-24 14:28

**Reabierto (2026-10-24 14:1x)**: el servidor que levantó el dev respondía **404** en `/login`. El archivo de la ruta estaba intacto y `/home` funcionaba. La causa probable es la caché persistente de Turbopack (`.next/dev/cache/turbopack`, activada por defecto en Next 16): el agente detuvo sus servidores de verificación con `taskkill /F`, la caché quedó a medio escribir y el servidor del dev la reutilizó. CA-4 había quedado verificado sólo en el servidor del agente, así que vuelve a pendiente.

**Notas**

- **Choque de puertos con otro proyecto.** ArgenStockTestApp (`C:\Users\hermi\OneDrive\Escritorio\ArgenStockTestApp`) tiene sus contenedores con `restart=always`: Docker los levanta solos al abrirse y ocupan el 5432. Por decisión del dev, **este proyecto pasó al 5433**, que es lo que ya decía el README:
  - `docker-compose.yml` publica `127.0.0.1:5433:5432`. También se restringió a `127.0.0.1`, porque antes quedaba expuesto a toda la red local con la contraseña `password`.
  - El valor por defecto de `src/lib/db/index.ts` pasó a 5433. Si hubiera seguido en 5432, un script corrido sin `.env.local` le pegaría a la base del otro proyecto.
  - `.env.local` usa 5433.
- **Verificado:**
  - `/home` responde 200: 42 s el primer compilado y ~0,5 s después.
  - El aviso de lockfiles desapareció.
  - Login real con Chromium (Playwright): `admin` entra a `/`, `vendedor` a `/productos`, y la cookie `session` es `httpOnly`.
  - `tsc` y ESLint en verde.
- **Reapertura:**
  - Se detuvo el servidor del dev y se borró `.next` completo.
  - Con un servidor nuevo, arrancado desde PowerShell igual que el del dev, `/login` dio 200 y el login real con
    Chromium funcionó para `admin` y `vendedor` (2026-10-24 14:18).
  - Al terminar se detuvo el servidor de verificación y se volvió a borrar `.next`.
  - **Confirmado por el dev** (2026-10-24 14:28, log de su `npm run dev`): `GET /login 200`, `loginAction` con
    `admin` y `GET / 200` con el dashboard cargado.
- **Cerrado por el dev** (2026-10-24 15:14): BUG-4 pasa a `Hecho`. Los cambios ya están en `main` y `develop`
  (`f6be135`).
- **Para que no se repita:** quedó anotado en `docs/initial_prompt.md` (sección 10) que un agente que levanta
  `npm run dev` para verificar debe borrar `.next` al terminar, y verificar en el servidor del dev.
- **Pendiente del dev:**
  - `.env.local` no tiene `CLOUDINARY_URL`, así que las fotos de producto no van a funcionar hasta agregarla.
  - El primer compilado de cada página tarda entre 9 y 18 s. Si molesta, la causa probable es OneDrive (ver `docs/architecture.md` → Entornos).

### BUG-5 · Consultas en paralelo sobre la misma conexión en el dashboard

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Ignacio Tomas |
| Inicio       | 2026-10-24 |
| Tamaño       | S         |
| Depende de   | T-2       |
| Plan         | [`docs/plans/BUG-5-dashboard-secuencial.md`](docs/plans/BUG-5-dashboard-secuencial.md) |
| Merge        | —         |
| Horas reales | —         |

**Actual**: `fetchDashboardStats` (`src/features/stats/actions/stats.actions.ts`) abre una transacción y lanza tres consultas con `Promise.all` sobre la misma conexión. `pg` avisa: *"Calling client.query() when the client is already executing a query is deprecated and will be removed in pg@9.0"*. Con `pg` 9 va a fallar.

**Esperado**: el dashboard muestra los mismos números, sin el aviso y sin consultas simultáneas sobre una misma conexión.

**Criterios de aceptación**

- [x] **CA-1** · Test `regression BUG-5` (integración) que reproduce el aviso antes del fix · Estimación: 15 min · Completado: 2026-10-24 16:53

- [x] **CA-2** · El dashboard muestra los mismos totales y el aviso de `pg` no aparece · Estimación: 15 min · Completado: 2026-10-24 16:53

**Notas**

- **CA-1**: `stats.repository.int.test.ts` espía `process.emitWarning`. Con las consultas en paralelo (como antes)
  el test falló, y con las consultas secuenciales pasa.
- **CA-2**: los totales salen de un cálculo puro (`compute-dashboard-stats.ts`) que replica la fórmula original, con
  el mismo orden de suma. Están verificados con tests unit y con un test de integración sobre datos sembrados. La
  respuesta de la action tiene la misma forma que antes.
- Las consultas corren en una transacción `repeatable read` de sólo lectura (antes, `read committed` no garantizaba
  una foto consistente) y traen sólo las columnas que se usan. Del vendedor sólo viene `username`, lo que adelanta
  parte de BUG-6.
- `stats` es el primer feature con capas `services` y `repository`, y tiene su `docs/features/stats/README.md`.
  `stats.actions.ts` salió de `eslint-legacy.json` (143 → 142).
- `truncateAll()` (previsto en T-4 CA-4) se adelantó acá en `src/test/truncate-all.ts`, con la guarda de `db-test`.

### BUG-6 · Datos sensibles en los logs de desarrollo y lecturas de más

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Ignacio Tomas |
| Inicio       | 2026-10-24 |
| Tamaño       | S         |
| Depende de   | T-2       |
| Plan         | [`docs/plans/BUG-6-datos-sensibles.md`](docs/plans/BUG-6-datos-sensibles.md) |
| Merge        | —         |
| Horas reales | —         |

**Actual**:
- En desarrollo, Next 16 imprime los argumentos de cada Server Action: la contraseña del login sale en texto plano en la terminal (`loginAction({"password":"admin",...})`).
- La consulta del dashboard trae el `password_hash` de los vendedores (`with: { vendor: true }`). No llega al navegador, pero se lee sin necesidad.

**Esperado**: ninguna contraseña aparece en los logs, y fuera de `auth` ninguna consulta lee `password_hash`.

**Criterios de aceptación**

- [x] **CA-1** · Loguearse en desarrollo no imprime la contraseña en la terminal · Estimación: 15 min · Completado: 2026-10-24 17:01

- [x] **CA-2** · Test que garantiza que las lecturas fuera de `auth` no traen `password_hash` · Estimación: 20 min · Completado: 2026-10-24 17:01

**Notas**

- Next 16 tiene la opción `logging.serverFunctions` (por defecto `true`) en `next.config.ts`. Apagarla o redactar los argumentos se decide en el plan del ítem.
- El logger de Drizzle (`logger: !isProd` en `src/lib/db/index.ts`) también imprime los parámetros de las consultas en desarrollo: revisarlo en el mismo plan.
- **Decisión**: se apagó `logging.serverFunctions`, porque Next no permite redactar los argumentos, y Drizzle pasó a
  un logger que imprime el SQL sin parámetros (`src/lib/db/query-logger.ts`).
- **Evidencia de CA-1** con un `next dev` real en el puerto 3100 y un login con una contraseña única:
  - Antes del fix, el log mostraba `ƒ loginAction({"password":"clave-unica-BUG6-7319","username":"admin"})`.
  - Después, el `POST /login` aparece sin los argumentos y la contraseña no figura en el log (0 apariciones).
- **CA-2**: `src/test/password-hash-reads.int.test.ts` cubre `getUserById` (lo usa `verifyAuthOrAdmin`),
  `getSaleById`, la foto del dashboard y el listado de usuarios. Antes del fix, `getUserById` y `getSaleById` fallaban.
  Los chequeos de duplicado de `createUser` y `updateUser` ahora piden sólo las columnas que usan.
- **Hallazgo**: un `next dev` levantado después del `npm run build` de T-8 daba 404 en `/login` hasta borrar `.next`.
  Quedó anotado en `docs/initial_prompt.md` y lo tiene en cuenta T-6.

### BUG-7 · El `password_hash` llega al navegador

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Ignacio Tomas |
| Inicio       | 2026-10-24 |
| Tamaño       | S         |
| Depende de   | T-4       |
| Plan         | [`docs/plans/BUG-7-password-hash.md`](docs/plans/BUG-7-password-hash.md) |
| Merge        | —         |
| Horas reales | —         |

**Actual**: `createUserAction` y `updateUserAction` (`src/features/user/actions/user.actions.ts:79` y `:110`)
devuelven la fila de `.returning()` con un cast `as UserDef`, sin parsear, así que el `password_hash` viaja al
navegador en la respuesta. Además, `verifyAuthOrAdmin` devuelve la fila completa del usuario, hash incluido.

**Esperado**: ninguna respuesta al cliente, ni el usuario que devuelve `verifyAuthOrAdmin`, lleva el
`password_hash`.

**Criterios de aceptación**

- [x] **CA-1** · Test `regression BUG-7` de contrato: la `data` de crear y de editar un usuario no tiene `passwordHash` · Estimación: 20 min · Completado: 2026-10-24 17:34

- [x] **CA-2** · Las actions de usuario parsean la respuesta con `userRowSchema`, y los `.returning()` de `user.repository` listan las columnas · Estimación: 15 min · Completado: 2026-10-24 17:34

- [x] **CA-3** · `verifyAuthOrAdmin` devuelve un tipo sin `passwordHash`, con su test de tipos · Estimación: 15 min · Completado: 2026-10-24 17:34

**Notas**

- **CA-1**: `user-password-hash.contract.int.test.ts`, con `asUser` admin contra `db-test`. Cubre crear, reactivar y
  editar, y que editar no toca el hash guardado. Antes del fix fallaban los 3.
- **CA-2**: los cinco `.returning()` de `user.repository` usan `PUBLIC_USER_COLUMNS`, y las actions parsean con
  `userRowSchema`.
- **CA-3**: `verifyAuthOrAdmin(): Promise<UserDef>` y `userRowSchema.parse`. El test de tipos (`expectTypeOf`) lo
  controla `npm run typecheck`: antes del fix el tipo era `any` y `tsc` fallaba. Además, una regresión unit verifica
  que el hash no sale aunque el repositorio lo traiga.

### BUG-8 · Lecturas de productos y proveedores sin sesión

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Ignacio Tomas |
| Inicio       | 2026-10-24 |
| Tamaño       | S         |
| Depende de   | T-4       |
| Plan         | [`docs/plans/BUG-8-lecturas-sin-sesion.md`](docs/plans/BUG-8-lecturas-sin-sesion.md) |
| Merge        | —         |
| Horas reales | —         |

**Actual**: `fetchProducts` y `fetchSelectorData` (`src/features/product/actions/product.actions.ts`) no verifican
sesión. Cualquiera puede llamarlas con un POST y leer los precios de compra, el proveedor de cada producto y el
teléfono y el mail de los proveedores.

**Esperado**: las dos exigen una sesión válida (`admin` o `vendedor`, que son quienes usan `/productos`).

**Criterios de aceptación**

- [x] **CA-1** · Test `regression BUG-8` de contrato: sin sesión, ninguna de las dos devuelve datos · Estimación: 20 min · Completado: 2026-10-24 17:38

- [x] **CA-2** · Las dos acciones verifican la sesión · Estimación: 10 min · Completado: 2026-10-24 17:38

**Notas**

- **CA-1**: `product-reads.contract.test.ts` espía los repositorios con datos reales. Antes del fix, sin sesión,
  devolvían los productos (con precio de compra) y los proveedores (con teléfono y mail). Ahora devuelven listas
  vacías sin llamar al repositorio, y con sesión de vendedor siguen devolviendo los datos.
- **CA-2**: `verifyAuthOrAdmin(false)` al empezar las dos acciones. `product.actions.ts` sigue en la lista legacy.

**Preguntas respondidas** (2026-10-25)

- El vendedor no ve los costos ni el contacto de los proveedores (dev, T-15).

### BUG-9 · Errores de base de datos mal traducidos

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Ignacio Tomas |
| Inicio       | 2026-10-24 |
| Tamaño       | S         |
| Depende de   | T-2       |
| Plan         | [`docs/plans/BUG-9-errores-de-base.md`](docs/plans/BUG-9-errores-de-base.md) |
| Merge        | —         |
| Horas reales | —         |

**Actual**: Drizzle 0.45 envuelve cada error de Postgres en un `DrizzleQueryError` cuyo mensaje empieza con
`Failed query:` y que guarda el error original en `.cause`. `handleDatabaseError` (`src/lib/db-errors.ts`) sólo mira
`error.code` y `error.originalError?.code`, así que un 23505 (unicidad) o un 23503 (clave foránea) caen en la rama
`failed query` y el usuario ve el mensaje de **concurrencia**.

**Esperado**: cada error real de la base muestra su mensaje (duplicado, entidad relacionada inexistente, registros
relacionados).

**Criterios de aceptación**

- [x] **CA-1** · Test `regression BUG-9` de integración contra `db-test`: duplicado → `UNIQUE_VIOLATION`, referencia inexistente → `RELATION_NOT_FOUND`, borrado de un registro referenciado → `FOREIGN_KEY_VIOLATION` · Estimación: 20 min · Completado: 2026-10-24 17:07

- [x] **CA-2** · `handleDatabaseError` lee el código y el detalle de `error.cause` · Estimación: 10 min · Completado: 2026-10-24 17:07

- [x] **CA-3** · Revisado el escenario C de `tests/concurrencia.spec.ts`, que hoy espera el texto de concurrencia; queda confirmado en T-6, sobre `db-test` · Estimación: 10 min · Completado: 2026-10-24 17:07

**Notas**

- **CA-1**: `src/lib/db-errors.int.test.ts`, con errores reales de Drizzle. Antes del fix fallaban los 3 casos.
- **CA-2**: `handleDatabaseError` lee código, detalle y mensaje en el error, en `originalError` y en `cause`, y
  distingue los dos 23503 por el `detail`. Un fuzz (`fast-check`) demostró que la versión anterior **lanzaba** con
  entradas como `null`; la nueva nunca lanza. Salió de `eslint-legacy.json` (142 → 141).
- **CA-3**: el escenario C (crear un producto cuyo proveedor se acaba de borrar) recibía el texto de concurrencia
  **por culpa de este bug**: `createProductAction` no verifica la versión del proveedor, así que lo que falla es la
  clave foránea. Ahora el mensaje correcto es "Una de las entidades relacionadas ya no existe. Por favor, sincroniza
  los datos.", y el spec se actualizó para esperarlo. La corrida del E2E queda para T-6, sobre `db-test`.
- `src/config/` quedó fuera de la cobertura (textos), como ya decía `testing.md`.

### T-6 · E2E sobre `db-test`

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Ignacio Tomas |
| Inicio       | 2026-10-24 |
| Tamaño       | M         |
| Depende de   | T-4, T-8  |
| Plan         | [`docs/plans/T-6-e2e-db-test.md`](docs/plans/T-6-e2e-db-test.md) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como dev quiero que el E2E corra contra una base descartable, de forma que nunca toque los datos de
desarrollo.

**Criterios de aceptación**

- [x] **CA-1** · Playwright levanta la app con `.env.test` (`webServer`) y carga un seed mínimo · Estimación: 40 min · Completado: 2026-10-24 18:30

- [x] **CA-2** · 0 reintentos en local y 1 en CI; Chromium por defecto y los tres navegadores en el CI de `main` · Estimación: 10 min · Completado: 2026-10-24 18:30

- [x] **CA-3** · `tests/readme.md` corregido: no menciona scripts inexistentes · Estimación: 5 min · Completado: 2026-10-24 18:30

- [x] **CA-4** · `npm run test:e2e` en verde, con su job en el CI, y la base de desarrollo igual antes y después · Estimación: 30 min · Completado: 2026-10-24 18:30

**Notas de cierre**

- **CA-4**: 79 de 79 tests en verde en Chromium (6 min). Los conteos por tabla de la base de desarrollo quedaron
  iguales antes y después de 5 corridas completas.
- **Decisión**: primero se probó con `next dev`, pero en esta PC fallaban por tiempo 3 a 7 tests distintos en cada
  corrida. Se pasó a `next build` + `next start` (puerto 3100, carpeta `.next-e2e`), que es estable. El spec de
  landing ahora espera la revalidación de ISR (30 s) del catálogo.
- `playwright.config.ts` y `scripts/e2e-prepare.ts` abortan si la URL no es la de `db-test`. `tests/db.setup.ts`
  se borró, y `playwright.config.ts` salió de la lista legacy (141 → 139).
- **Escenario B de concurrencia**: con la suite en paralelo, a veces el aviso de éxito de la venta (que dura 4,5 s) no
  se llegaba a ver, aunque la venta sí se registraba. Ahora espera la venta en la lista. El aviso de éxito lo cubre
  `ventas.spec.ts`.
- **Escenario C**: confirma en el navegador el mensaje correcto de BUG-9.
- `ProductosPage.alternarVisibilidadLanding` espera la condición en vez de `waitForTimeout(500)`.

**Notas**

- Va **antes que T-5** (decisión del dev, 2026-10-24): así el E2E de proveedores de T-5 corre sobre `db-test` y no
  ensucia la base de desarrollo.

### T-7 · Cierre del Sprint 0

| Campo        | Valor              |
| ------------ | ------------------ |
| Estado       | En revisión        |
| Dueño        | Ignacio Tomas      |
| Inicio       | 2026-10-24         |
| Tamaño       | S                  |
| Depende de   | T-5, BUG-1 a BUG-9 |
| Plan         | —                  |
| Merge        | squash en `develop`, `chore(release): sprint 0` en `main`, tag `sprint-0` |
| Horas reales | ≈ 40 min           |

**Historia**: Como dev quiero la documentación al día con lo construido, de forma que el próximo agente arranque
con un contexto verdadero.

**Criterios de aceptación**

- [x] **CA-1** · `README.md` describe el setup real: puertos, `.env`, scripts y tests · Estimación: 20 min · Completado: 2026-10-24 21:40

- [x] **CA-2** · `docs/architecture.md` y `docs/testing.md` sin marcas "(a crear)" para lo que ya existe · Estimación: 10 min · Completado: 2026-10-24 21:40

- [x] **CA-3** · `docs/initial_prompt.md` actualizado · Estimación: 10 min · Completado: 2026-10-24 21:40

- [x] **CA-4** · `npm run verify` en verde sobre `develop`; merge local `develop → main` ("chore(release): sprint 0") con el tag `sprint-0` · Estimación: 20 min · Completado: 2026-10-24 21:40

------------------------------------------------------------------------------------------------------------------------

## Sprint 1 · Vender con el modelo de la empanadería

------------------------------------------------------------------------------------------------------------------------

**Objetivo**: que el local venda con su catálogo real (gustos y bebidas, presentaciones fijas y precio por gusto),
con stock por gusto, el POS del wireframe, 4 medios de pago y la marca Empanadería Isabela, sin restos del modelo de
la casa de celulares.

**Plan del sprint**: [`docs/plans/sprint-1.md`](docs/plans/sprint-1.md). Tiene las decisiones del dev, el orden, el
enfoque de cada ítem, la trazabilidad con [`specs.md`](docs/requerimientos/specs.md) y las preguntas para el
cliente. La tabla de abajo está en orden de ejecución.

**Regla del sprint**: el modelo nuevo se construye en tablas nuevas, en paralelo al heredado. Cada pantalla vieja se
retira cuando la reemplaza su ítem, y T-12 borra el resto. `main` recibe el sprint recién en T-13.

### Resumen del Sprint 1

| #   | ID                                                                              | Título                                                         | Estado      | Depende de | Estimación      |
| --- | ------------------------------------------------------------------------------- | -------------------------------------------------------------- | ----------- | ---------- | --------------- |
| 0   | [T-10](#t-10--backlog-de-los-sprints-1-y-2-desde-specsmd)                       | Backlog de los Sprints 1 y 2 desde `specs.md`                  | En revisión | —          | 30 min          |
| 1   | [BUG-12](#bug-12--el-vendedor-puede-pedir-las-estadísticas-del-dashboard)       | El vendedor puede pedir las estadísticas                       | En revisión | T-4        | 25 min          |
| 2   | [BUG-10](#bug-10--scripts-destructivos-que-quedaron-fuera-de-bug-3)             | Scripts destructivos que quedaron fuera de BUG-3               | En revisión | BUG-3      | 40 min          |
| 3   | [T-11](#t-11--el-catálogo-público-se-regenera-sólo-cuando-cambia)               | El catálogo público se regenera sólo cuando cambia             | En revisión | —          | 1 h 5 min       |
| 4   | [US-1](#us-1--la-app-con-la-marca-empanadería-isabela)                          | La app con la marca Empanadería Isabela                        | En revisión | —          | 1 h 50 min      |
| 5   | [US-2](#us-2--menú-por-rol-y-sidebar-más-angosto)                               | Menú por rol y sidebar más angosto                             | En revisión | —          | 1 h 15 min      |
| 6   | [US-3](#us-3--alta-de-productos-gustos-y-bebidas-con-precio-por-presentación)   | Alta de productos: gustos y bebidas con precio por presentación | En revisión | US-2       | 4 h 45 min      |
| 7   | [US-4](#us-4--stock-grilla-ingresar-stock-y-mermas)                             | Stock: grilla, ingresar stock y mermas                         | En revisión | US-3       | 3 h 30 min      |
| 8   | [US-5](#us-5--ventas-tablero-por-comida-y-pedido-actual)                        | Ventas: tablero por comida y pedido actual                     | En revisión | US-4       | 4 h 40 min      |
| 9   | [US-6](#us-6--ventas-cobrar-con-4-medios-de-pago-y-precios-del-servidor)        | Ventas: cobrar con 4 medios de pago y precios del servidor     | En revisión | US-5       | 3 h 50 min      |
| 10  | [US-7](#us-7--ventas-historial-comprobante-y-anulación)                         | Ventas: historial, comprobante y anulación                     | En revisión | US-6       | 2 h 30 min      |
| 11  | [US-15](#us-15--ventas-colores-y-emojis-de-cada-grupo)                          | Ventas: colores y emojis de cada grupo                         | En revisión | US-5       | 1 h             |
| 12  | [T-12](#t-12--retirar-el-modelo-heredado-de-la-casa-de-celulares)               | Retirar el modelo heredado de la casa de celulares             | En revisión | US-7, T-11 | 3 h 30 min      |
| 13  | [T-13](#t-13--cierre-del-sprint-1)                                              | Cierre del Sprint 1                                            | En revisión | todos      | 1 h             |
|     |                                                                                 | **Total del sprint**                                           |             |            | **30 h 30 min** |

### Decisiones del dev para los Sprints 1 y 2 (2026-10-25)

Respuestas a las preguntas de descubrimiento sobre `specs.md`. El detalle y el porqué están en
[`docs/plans/sprint-1.md`](docs/plans/sprint-1.md#decisiones-del-dev-2026-10-25).

| Tema | Decisión |
| --- | --- |
| Grupos | **Fijos en el código**: Empanadas, Pizzas, Sanguches (de miga), Ciabattas, Coca-Cola y Pepsi. Desaparece Categorías |
| Presentaciones | **Fijas**: Empanadas y Sanguches 1, 3, 6 y 12 u; Pizzas de 1 o 2 sabores (siempre entera); Ciabattas y bebidas, por unidad |
| Precio | Empanadas y Ciabattas: **un precio por presentación para todo el grupo**. Sanguches, Pizzas y bebidas: **por gusto** ("Aclaración de precios" de `specs.md`). La pizza de 2 sabores cuesta lo que el sabor más caro |
| Surtidas | Dentro de la misma presentación, con "Agregar uno" y "Completar" (AGREGADO de `specs.md`). En Sanguches se cobra la parte proporcional del precio de cada gusto (confirmado por el dev, 2026-10-25). Una línea incompleta no se puede cobrar |
| Stock | Por gusto. La pizza mitad y mitad descuenta ½ de cada gusto, y su costo es ½ del costo de cada uno |
| Inicio del vendedor | Ventas/Pedidos |
| Push | Después de cada ítem integrado a `develop`; el merge a `main` espera el OK del dev |
| Comprador | Nombre libre y opcional; vacío se muestra "Sin nombre". La venta deja de exigir un cliente de Clientes |
| Turno | En hora de Argentina, **mañana de 7:00 a 16:59 y tarde de 17:00 a 6:59**. El local abre de 11 a 16 y de 19 a 1; el margen cubre lo que se cargue fuera de horario (cliente, 2026-10-25) |
| Ingresar stock | Cantidad, costo unitario (actualiza el costo del gusto) y proveedor opcional, con historial |
| Mermas y descuentos | Se mantienen los dos; las mermas siguen restando de la ganancia |
| Auditoría | **El vendedor no tiene Auditoría** (el dev corrige la lista de `specs.md`) |
| Pedidos | "Ventas/Pedidos" es el nombre del botón de Ventas, no un concepto nuevo |
| Ventas/Pedidos | Muestra el historial de ventas con toda la información de la grilla. **"Nuevo pedido"** abre el tablero del wireframe y reemplaza a "Nueva Venta" ("Consideraciones del primer sprint" de `specs.md`) |
| Colores y emojis | Cada grupo con su color en el tablero y en el KPI de dinero por comida: Empanadas naranja 🥟, Pizzas amarillo suave 🍕, Ciabattas marrón claro 🥖, Sanguches verde suave 🥪, Coca-Cola rojo 🥤 y Pepsi azul 🥤. Emojis Unicode, no la librería de íconos |
| Base de producción | Ya hay una base real en Supabase. La conecta el dev con su clave en `.env.prod` (`DATABASE_URL`, con SSL); el agente nunca la lee ni corre nada contra ella |
| Gastos | Anotador aislado de facturas: número **único**, título, monto y **fecha de la factura**, sin foto (cliente, 2026-10-25). No afecta Estadísticas |
| Tarjetas | Recargo % por plan de cuotas (1, 3, 6 y 12). **El recargo cuenta como ganancia** y el débito no pide tarjeta (cliente, 2026-10-25) |
| Promos | Se arman con grupo + presentación + cantidad; los gustos se eligen al vender. El precio se escribe a mano, **sin precio de referencia ni vigencia**: el admin la desactiva. Ganancia = precio de la promo − costo para el local de lo que se usó (cliente, 2026-10-25) |
| Día de Estadísticas | La **jornada del local**: de 7:00 a 6:59 del día siguiente, en hora de Argentina. Una venta de la 0:30 cuenta para la jornada que empezó a las 7 (dev, 2026-10-25) |
| KPI de Estadísticas | Dinero por grupo, un cuadro aparte **"Promos"**, ganancia en limpio, ventas registradas y **lo facturado por cada uno de los 4 medios de pago**. Se quitan los KPI heredados que el cliente no nombró (cliente y dev, 2026-10-25) |
| Vendedor y costos | Carga stock (cliente). No ve ni carga costos ni proveedores (dev, 2026-10-25) |
| Contacto del catálogo | Sin WhatsApp ni Instagram por ahora: la web no se va a usar pronto (cliente, 2026-10-25) |
| ISR | Revalidación a demanda: el catálogo se regenera sólo cuando cambia |
| Datos de producción | Sólo demo: el modelo viejo se puede borrar (se conservan los usuarios) |
| Costo y precio | Campos, columnas y títulos dicen siempre **"Costo para el local"** (lo que le cuesta al local hacerlo o comprarlo) y **"Precio de venta"** (lo que paga el cliente), nunca "costo" o "precio" a secas. La pizza va por pizza entera. El costo es por gusto en todos los grupos (BUG-13) |
| Marca | Empanadería Isabela, con [`logo-empanaderia.jpeg`](docs/wireframes-ventas-gestor/logo-empanaderia.jpeg) |

### T-10 · Backlog de los Sprints 1 y 2 desde `specs.md`

| Campo        | Valor                                              |
| ------------ | -------------------------------------------------- |
| Estado       | En revisión |
| Dueño        | Ignacio Tomas                                      |
| Inicio       | 2026-10-25                                         |
| Tamaño       | S                                                  |
| Depende de   | —                                                  |
| Plan         | [`docs/plans/sprint-1.md`](docs/plans/sprint-1.md) |
| Merge        | —                                                  |
| Horas reales | —                                                  |

**Historia**: Como dev quiero los pedidos del cliente convertidos en ítems formales, de forma que cada uno se pueda
planificar e implementar sin volver a interpretar `specs.md`.

**Criterios de aceptación**

- [x] **CA-1** · `BACKLOG.md` con los Sprints 1 y 2: cada ítem con historia, CA medibles con estimación, dependencias y preguntas abiertas · Estimación: 15 min · Completado: 2026-10-25 02:44

- [x] **CA-2** · `docs/plans/sprint-1.md` y `docs/plans/sprint-2.md` con las decisiones del dev, el orden, la trazabilidad specs → ítem y las preguntas para el cliente · Estimación: 10 min · Completado: 2026-10-25 02:44

- [x] **CA-3** · `specs.md` y `docs/wireframes-ventas-gestor/` versionados; `docs/initial_prompt.md` §3 y §4 al día · Estimación: 5 min · Completado: 2026-10-25 02:44

**Notas**

- Descubrimiento hecho con el dev el 2026-10-25, sobre `specs.md`, los dos wireframes y el logo.
- **Hallazgos del código** que pasaron a los ítems:
  - `createSale` guarda los precios, costos, totales y pagos que manda el navegador, sin recalcularlos: va en US-6
    CA-2.
  - "Ingresar Stock" crea un producto nuevo (un lote) y el producto no tiene nombre propio: lo reemplazan US-3 y
    US-4.
  - El stock no tiene `CHECK` en la base y puede quedar negativo: va en US-3 CA-1.
  - Estadísticas arranca con todo el historial y arma el día con la hora del servidor: va en US-12 CA-1.
- BUG-11 pasó al Sprint 2: las fotos son del catálogo público, que hoy no es prioridad.

**Actualización** (2026-10-25): el dev sumó a `specs.md` el AGREGADO de surtidas, la regla de Sanguches y Ciabatta,
los gustos del local y la aclaración de precios. Se incorporaron a US-3 (precios del grupo para Empanadas y
Ciabattas, CA-7 nuevo y seed real), US-5 ("Agregar uno" / "Completar", precio proporcional, línea incompleta) y
US-6 (recalcula el proporcional y rechaza líneas incompletas; costo de la mitad y mitad ½ + ½). El Sprint 1 pasa de
28 h 30 min a 29 h 30 min.

### BUG-12 · El vendedor puede pedir las estadísticas del dashboard

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Ignacio Tomas |
| Inicio       | 2026-10-25 |
| Tamaño       | S         |
| Depende de   | T-4       |
| Plan         | —         |
| Merge        | —         |
| Horas reales | —         |

**Actual**: `fetchDashboardStats` usa `verifyAuthOrAdmin(false)`. `proxy.ts` no deja entrar al vendedor a `/`, pero
la action se puede invocar igual y devuelve ingresos, costos y ganancia. Además, en caso de error devuelve `message`
en vez del campo `error` de `ActionResult`.

**Esperado**: sólo el admin puede pedir las estadísticas, y el error tiene la forma de `ActionResult`.

**Criterios de aceptación**

- [x] **CA-1** · Test de contrato `regression BUG-12`: el vendedor recibe `FORBIDDEN` y el admin recibe los datos · Estimación: 15 min · Completado: 2026-10-25 02:55

- [x] **CA-2** · El error de `fetchDashboardStats` tiene la forma de `ActionResult` · Estimación: 10 min · Completado: 2026-10-25 02:55

**Preguntas resueltas** (`specs.md`, 2026-10-25)

- El vendedor no tiene Estadísticas: sólo el admin ve ingresos, costos y ganancia.

**Notas**

- **CA-1**: `src/features/stats/actions/stats.contract.test.ts`. Antes del fix, el vendedor recibía las estadísticas
  (el test falló); ahora recibe `FORBIDDEN` sin que se lea la base. Sin sesión, `UNAUTHENTICATED`.
- **CA-2**: `fetchDashboardStats` devuelve `ActionResult<DashboardStats>` y arma el error con `toActionFailure`. Un
  error inesperado da `UNEXPECTED` con el mensaje del catálogo, en vez del `message` suelto de antes.
- La pantalla no cambia: ya leía `success` y `data`. `DashboardStatsResult` se borró.

### BUG-10 · Scripts destructivos que quedaron fuera de BUG-3

| Campo        | Valor           |
| ------------ | --------------- |
| Estado       | En revisión |
| Dueño        | Ignacio Tomas |
| Inicio       | 2026-10-25 |
| Tamaño       | S               |
| Depende de   | BUG-3           |
| Plan         | —               |
| Merge        | —               |
| Horas reales | —               |

**Actual**:
- `src/lib/db/scripts/wipe-db.ts` hace `DROP SCHEMA public CASCADE` sin verificar la URL. Lee sólo `.env` y no
  tiene script npm.
- `db:reset-full` corre `db:generate` en el medio, y puede crear migraciones nuevas en el repo.
- `db:seed-users` pisa la contraseña y el rol de los usuarios que ya existen: contra producción, resetea al admin
  real a `admin`/`admin`.

**Esperado**: `wipe-db` usa la guarda de BUG-3, `reset-full` no genera migraciones y `seed-users` no pisa usuarios
existentes.

**Criterios de aceptación**

- [x] **CA-1** · `wipe-db.ts` usa la guarda de BUG-3, con su test `regression BUG-10` · Estimación: 15 min · Completado: 2026-10-25 03:03

- [x] **CA-2** · `db:reset-full` no ejecuta `db:generate` · Estimación: 5 min · Completado: 2026-10-25 03:03

- [x] **CA-3** · `db:seed-users` sólo crea los usuarios que faltan, con su test · Estimación: 20 min · Completado: 2026-10-25 03:03

**Preguntas abiertas**

- ¿`db:seed-users` tiene que poder correr contra producción para crear la primera cuenta real?

**Notas**

- **CA-1**: `wipe-db.ts` carga el mismo archivo de entorno que la app (`envFileFor`; antes leía un `.env` que no
  existe) y pide la URL a `wipeTargetUrl`, que pasa por la guarda de BUG-3. Tests `regression BUG-10` en
  `wipe-target.test.ts`. Evidencia: con `APP_ENV=production` y con un host remoto falso sale con código 1 y
  "Script destructivo bloqueado…", sin conectarse. Sigue en la lista legacy (usa `pg` y SQL de esquema).
- **CA-2**: los pasos de `reset-full` viven en `reset-steps.ts` (borrar → migrar → datos), con su test.
  Evidencia: `npx dotenv -e .env.test -- npm run db:reset-full` corrió los 3 pasos contra `db-test` y no creó
  migraciones.
- **CA-3**: `usersToCreate` (`seed-missing-users.ts`) devuelve sólo los usuarios iniciales que faltan, con tests y
  un fuzz. `seed-users.ts` se reescribió con las reglas duras y salió de `eslint-legacy.json` (132 → 131).
  Evidencia contra `db-test`: la primera corrida creó `admin` y `vendedor`; después se le cambió el rol al `admin`
  y la segunda corrida no lo tocó ("no se modificó ninguno").
- **Pregunta abierta, sin cambios**: `db:seed-users` no tiene guarda de producción, porque no borra ni pisa nada.
  Si se corre contra producción y falta `admin`, lo crea con la contraseña `admin`: el dev decide si eso se quiere.

### T-11 · El catálogo público se regenera sólo cuando cambia

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Ignacio Tomas |
| Inicio       | 2026-10-25 |
| Tamaño       | S         |
| Depende de   | —         |
| Plan         | —         |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como dueño quiero que el catálogo público no se regenere cada 30 segundos, de forma que no se gasten
ISR Writes de Vercel cuando no cambió nada.

**Criterios de aceptación**

- [x] **CA-1** · `/home` no exporta `revalidate`; las lecturas del catálogo se cachean con una etiqueta, sin vencimiento por tiempo · Estimación: 20 min · Completado: 2026-10-25 11:09

- [x] **CA-2** · Toda mutación que cambia lo que muestra el catálogo (alta, edición, borrado, visibilidad, fotos, venta y anulación) invalida la etiqueta con un único helper; un test unit verifica que cada action lo llama · Estimación: 20 min · Completado: 2026-10-25 11:09

- [x] **CA-3** · `next build` lista `/home` sin "Revalidate 30s"; `tests/landing.spec.ts` deja de esperar 30 s y ve el cambio al instante · Estimación: 15 min · Completado: 2026-10-25 11:09

- [x] **CA-4** · `docs/architecture.md` (Vista general y Catálogo público) y ADR "Revalidación a demanda del catálogo" · Estimación: 10 min · Completado: 2026-10-25 11:09

**Notas**

- El mecanismo (etiqueta con `revalidateTag`/`updateTag`, `unstable_cache` o `'use cache'`) se decide en el plan
  del ítem con la skill `next-cache-components`.
- El arreglo llega a producción en el cierre del sprint (T-13). Si el dev lo quiere antes, se integra como
  `hotfix/` desde `main` ([`docs/git.md`](docs/git.md)).
- T-12 conecta la invalidación con Alta de productos y Stock, cuando el catálogo pase al modelo nuevo.

**Cierre** (2026-10-25)

- **Decisión del plan** ([ADR 0004](docs/adr/0004-revalidacion-a-demanda-del-catalogo.md)): en vez de etiqueta +
  `unstable_cache`, `revalidatePath('/home')`. Hay una sola página cacheada, así que no hace falta envolver las
  lecturas. CA-1 y CA-2 se cumplen con la ruta en lugar de la etiqueta.
- **CA-1**: `/home` sin `revalidate`. Next la prerenderiza en el build y no vence por tiempo. `/product/[id]` ya era
  dinámica.
- **CA-2**:
  - `src/lib/catalog-cache.ts` (`revalidateCatalog` y `afterCatalogChange`) tiene su test unit.
  - Las actions heredadas usan la base directo, así que la verificación es de integración:
    `src/test/catalog-revalidation-*.int.test.ts` cubre las 13 mutaciones (productos, visibilidad, merma, fotos,
    categorías, venta y anulación). También verifica que una mutación rechazada no invalida.
  - Antes del cambio, los 4 tests fallaron.
  - `src/test/setup/next-cache.setup.ts` simula `next/cache` en unit, integración y mutación, como ya se hacía con
    `next/headers`.
- **CA-3**: `next build` lista `/home` como `○` sin columna de revalidación (antes, `30s 1y`).
  - `landing.spec.ts` se reescribió: el producto nace oculto, se muestra y se oculta desde Productos, y el catálogo
    lo refleja en menos de 10 s (antes se esperaban hasta 90 s).
  - Un producto insertado directo en la base no aparece en el catálogo hasta la próxima mutación.
  - Evidencia: `npm run test:e2e -- tests/landing.spec.ts` contra `db-test`, 3 de 3 en verde (2,3 min, con el
    setup de login).
- **CA-4**: ADR 0004, `docs/architecture.md` (Vista general y Catálogo público) y `tests/readme.md`.

### US-1 · La app con la marca Empanadería Isabela

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Ignacio Tomas |
| Inicio       | 2026-10-25 |
| Tamaño       | M         |
| Depende de   | —         |
| Plan         | —         |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como dueño quiero que el sistema muestre la marca de mi empanadería, de forma que no queden nombres ni
textos de la casa de celulares.

**Criterios de aceptación**

- [x] **CA-1** · El logo ([`logo-empanaderia.jpeg`](docs/wireframes-ventas-gestor/logo-empanaderia.jpeg)) aparece en el sidebar, el login, el ícono de la pestaña y el comprobante; la metadata dice "Empanadería Isabela", con la descripción en español · Estimación: 30 min · Completado: 2026-10-25 11:38

- [x] **CA-2** · La paleta de la marca (negro, ámbar y crema) queda como tokens en `globals.css` y reemplaza a los `indigo-*` del panel y del login, en claro y oscuro, sin violaciones de contraste de axe en el login y el panel · Estimación: 45 min · Completado: 2026-10-25 11:38

- [x] **CA-3** · El catálogo público queda sin textos de Apple, accesorios ni garantía, y `contact.config.ts` sin el teléfono ni el Instagram del cliente anterior · Estimación: 20 min · Completado: 2026-10-25 11:38

- [x] **CA-4** · Tests de componente del sidebar y del login, con el nombre y el logo · Estimación: 15 min · Completado: 2026-10-25 11:38

**Detalle**

- Hoy dicen "ArgenStock": `app/layout.tsx`, `(main)/layout.tsx`, `home/page.tsx`, `message-generator.ts` y
  `sales-print-view.tsx`. Los textos de Apple están en `home/page.tsx`, `product/[id]/page.tsx`,
  `product-info.tsx`, `home/components/product-card.tsx` y `catalog-grid.tsx`.
- Los textos de "equipo", "modelo" y "lote" de Productos, Categorías y el POS no se tocan acá: esas pantallas las
  reemplazan US-3 a US-7 y T-12. El test que garantiza cero referencias es T-12 CA-5.

**Preguntas respondidas** (cliente, 2026-10-25)

- El WhatsApp y el Instagram no hacen falta por ahora, porque la web no se va a usar pronto. Los botones de
  contacto del catálogo siguen sin datos.

**Notas**

- El repo es público: el nombre y el logo del cliente quedan publicados.

**Cierre** (2026-10-25)

- **CA-1**:
  - `BrandLogo` (`src/components/brand/`) con el nombre de `src/config/brand.ts`, en el sidebar, el login y el
    catálogo.
  - El comprobante dice "EMPANADERÍA ISABELA".
  - El ícono de la pestaña es `src/app/icon.png` (más `apple-icon.png`) y el logo,
    `public/brand/logo-isabela.png` (256 px), generados del jpeg con `sharp`. Se borraron los `icon.svg` viejos.
  - La metadata raíz y la del catálogo están en español y con la marca.
  - El logo va en PNG porque `proxy.ts` sólo deja pasar sin sesión `.png`, `.svg` y similares, no `.webp`.
- **CA-2**: tokens `brand-50…950` (ámbar del logo), `ink` y `cream` en `globals.css`.
  - Los `indigo-*` de los 45 archivos de `src/` pasaron a `brand-*`, con un reemplazo mecánico; los colores de
    impresión también.
  - El catálogo y el login usan fondo `cream`.
  - **Desvío**: no hay axe en el repo y no se sumó una dependencia. `src/test/brand-contrast.test.ts` aplica la
    fórmula de contraste WCAG a los 7 pares que usa la UI (botones, menú activo y textos en claro y en oscuro),
    todos ≥ 4,5:1.
- **CA-3**:
  - El catálogo y la ficha de producto quedan sin Apple, accesorios ni garantía. También se cambiaron los
    placeholders de celulares de Proveedores, Categorías, Productos y Mermas.
  - `contact.config.ts` queda sin el teléfono ni el Instagram del cliente anterior, y los botones de contacto no se
    muestran sin datos (`contact.config.test.ts`).
  - Siguen los datos de demo del seed viejo: los reemplaza US-3 y la guarda de texto llega con T-12 CA-5.
- **CA-4**: tests de componente de `BrandLogo`, del login (`login-page.test.tsx`) y del layout del panel
  (`main-layout.test.tsx`).
- **E2E**: los Page Objects buscaban los campos por los placeholders viejos; se actualizaron. `npm run test:e2e` en verde (79 tests).

### US-2 · Menú por rol y sidebar más angosto

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Ignacio Tomas |
| Inicio       | 2026-10-25 |
| Tamaño       | S         |
| Depende de   | —         |
| Plan         | —         |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como admin o vendedor quiero ver sólo las secciones de mi rol, en el orden del local y con un menú más
angosto, de forma que el área de trabajo sea más grande.

**Criterios de aceptación**

- [x] **CA-1** · El menú y `proxy.ts` salen de una sola lista (ruta, nombre y roles); un test unit verifica que el vendedor ve exactamente Ventas/Pedidos, Stock y Clientes, y el admin, en orden, Estadísticas, Gastos, Stock, Ventas/Pedidos, Promociones, Clientes, Proveedores, Alta de productos, Tarjetas, Usuarios y Auditoría (las que existan) · Estimación: 30 min · Completado: 2026-10-25 11:55

- [x] **CA-2** · "Dashboard" pasa a llamarse "Estadísticas" en el menú y en el título de la página · Estimación: 10 min · Completado: 2026-10-25 11:55

- [x] **CA-3** · El sidebar de escritorio mide 240 px (antes, 320 px), sin textos cortados · Estimación: 15 min · Completado: 2026-10-25 11:55

- [x] **CA-4** · Después del login, el admin va a Estadísticas y el vendedor a Ventas/Pedidos; un vendedor que entra por URL a una sección ajena va a Ventas/Pedidos; el E2E de navegación por rol se actualiza · Estimación: 20 min · Completado: 2026-10-25 11:55

**Detalle**

- Cada sección nueva entra al menú y a `proxy.ts` con su ítem (Gastos en US-14, Stock en US-4, etc.). Productos y
  Categorías siguen en el menú hasta que los retiran US-4 y T-12.
- Hoy el vendedor entra a Productos, Ventas y Clientes, y aterriza en Productos.

**Decisiones del dev** (2026-10-25)

- El vendedor **no** tiene Auditoría, aunque la lista de `specs.md` la incluya: el dev la corrigió.
- El vendedor aterriza en Ventas/Pedidos (dev, 2026-10-25).

**Cierre** (2026-10-25)

- **CA-1**:
  - `src/config/navigation.ts` tiene las secciones y el **orden por rol**: el admin ve Stock antes que Ventas/Pedidos y
    el vendedor al revés, como en `specs.md`. Expone `navigationFor`, `homeFor` y `canVisit`.
  - La usan el sidebar (`sidebar-nav.tsx`, extraído del layout heredado) y `proxy.ts`. `proxy.ts` se reescribió con
    las reglas duras y salió de `eslint-legacy.json` (131 → 130).
  - Tests: `navigation.test.ts` (orden por rol y rutas permitidas), `sidebar-nav.test.tsx` y `proxy.test.ts`, que
    arma pedidos reales con la cookie de sesión.
  - Productos y Categorías siguen en el menú hasta US-4 y T-12.
- **CA-2**: "Dashboard" → "Estadísticas" en el menú y en el título de la pantalla. "Ventas" → "Ventas/Pedidos".
- **CA-3**: sidebar de escritorio `xl:w-[240px]` (antes `xl:w-80`, 320 px en rem: con la fuente base de 17 px, `w-60` daba 255 px) y drawer mobile de 240 px. Se borró el
  selector de impresión viejo (`.lg:w-80`) de `globals.css`. El E2E mide 240 px.
- **CA-4**:
  - El login lleva a `homeFor(rol)`: el admin a Estadísticas y el vendedor a Ventas/Pedidos, igual que `proxy.ts`
    con sesión en `/login`.
  - El vendedor que pide `/`, `/usuarios` o `/logs` va a `/ventas`.
  - E2E nuevo `tests/navegacion.spec.ts`.
- Los íconos de lucide de celulares (`MonitorSmartphone`) se reemplazaron.
- **E2E**: `npm run test:e2e` en verde (81 tests, con `navegacion.spec.ts`).

### US-3 · Alta de productos: gustos y bebidas con precio por presentación

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Ignacio Tomas |
| Inicio       | 2026-10-25 |
| Tamaño       | L         |
| Depende de   | US-2      |
| Plan         | —         |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como admin quiero dar de alta los gustos de cada comida y las bebidas de Coca-Cola y Pepsi, con su
costo y su precio para cada presentación, de forma que el POS y las estadísticas trabajen con lo que vende el local.

**Criterios de aceptación**

- [x] **CA-1** · Schema nuevo, en paralelo al heredado: gusto o bebida con grupo, nombre, costo unitario, stock (admite medias), activo y `version`, más sus precios por presentación sólo en Sanguches, Pizzas y bebidas; Postgres garantiza `unique(grupo, nombre)`, precio > 0, costo ≥ 0, stock ≥ 0 y los precios que corresponden a cada grupo (tests de tipos e integración) · Estimación: 1 h · Completado: 2026-10-25 12:30

- [x] **CA-2** · El admin crea un gusto o bebida; nombre vacío o de más de 60 caracteres, un precio faltante, de más o ≤ 0 según el grupo → `VALIDATION`; nombre repetido en el grupo → `DUPLICATE`; un test de contrato por fila · Estimación: 45 min · Completado: 2026-10-25 12:30

- [x] **CA-3** · Edita nombre, costo y precios con `version` (`STALE_VERSION`), desactiva y reactiva; borrar uno con ventas → `HAS_RELATIONS` · Estimación: 45 min · Completado: 2026-10-25 12:30

- [x] **CA-4** · El vendedor recibe `FORBIDDEN` y sin sesión `UNAUTHENTICATED`; `/alta-de-productos` es sólo del admin (menú y `proxy.ts`) · Estimación: 20 min · Completado: 2026-10-25 12:30

- [x] **CA-5** · Pantalla agrupada por grupo, con búsqueda y estados de carga, vacío y error, con tests de componente · Estimación: 45 min · Completado: 2026-10-25 12:30

- [x] **CA-6** · Auditoría de cada alta, edición y baja; `docs/features/<f>/README.md` con la tabla de errores; ADR "Grupos y presentaciones fijos, precio del grupo o por gusto"; seed con los gustos reales de `specs.md` y bebidas de demo; mutación ≥ 70 · Estimación: 25 min · Completado: 2026-10-25 12:30

- [x] **CA-7** · El admin edita los precios del grupo de Empanadas (1, 3, 6 y 12 u) y de Ciabattas (unidad), con `version` y auditoría; mientras un grupo no tiene precio cargado, sus gustos no se pueden vender · Estimación: 45 min · Completado: 2026-10-25 12:30

**Detalle**

| Grupo | Presentaciones | Precio | Stock |
| --- | --- | --- | --- |
| Empanadas | 1, 3, 6 y 12 u | Del grupo: todos los gustos igual | Unidades |
| Sanguches (de miga) | 1, 3, 6 y 12 u | Por gusto (Primavera ≠ Jamón y queso) | Unidades |
| Pizzas | Entera (se vende de 1 o 2 sabores) | Por gusto | Pizzas; admite medias |
| Ciabattas | Unidad | Del grupo: todos los gustos igual | Unidades |
| Coca-Cola | Unidad (cada bebida: Coca-Cola 1,5 L, Sprite 500 ml…) | Por bebida | Unidades |
| Pepsi | Unidad | Por bebida | Unidades |

- Los grupos y las presentaciones son fijos en el código: cada grupo tiene reglas propias en el POS.
- Nombres de tablas, feature y ruta: propuestas que se confirman en el plan del ítem. Se copia el molde de
  `provider`.
- El costo del gusto lo actualiza "Ingresar stock" (US-4); acá se carga el inicial.
- Las fotos y la visibilidad en el catálogo público pasan al modelo nuevo en T-12.

**Cierre** (2026-10-25)

- **Modelo** ([ADR 0005](docs/adr/0005-grupos-fijos-y-precio-del-grupo-o-por-gusto.md),
  [README del feature](docs/features/menu/README.md)):
  - Feature nuevo `src/features/menu/`, con el molde de `provider`.
  - Grupos y presentaciones fijos en `domain/menu-groups.ts`.
  - Empanadas y Ciabattas usan el precio del grupo (`menu_group_prices`); Sanguches, Pizzas y bebidas, el precio
    por gusto (columnas de `menu_items`).
- **CA-1**:
  - Migración `0006_menu-items` con `menu_items` y `menu_group_prices`, en `src/lib/db/menu-schema.ts`.
  - `CHECK` de costo ≥ 0, stock ≥ 0 y en medias (sólo Pizzas con medias), y de los precios que corresponden a cada
    grupo, más `unique(menu_group, name)`.
  - Las reglas se probaron contra `db-test` con el seed y con la suite de comportamiento del repositorio, que corre
    contra el fake y contra Drizzle.
  - `menu-schema.ts` puede usar `sql` sólo para los `check()` (`eslint/layers.mjs`) y quedó fuera de la cobertura,
    como `schema.ts`.
- **CA-2 y CA-3**: un test de contrato por fila de la tabla de errores (`UNAUTHENTICATED`, `FORBIDDEN`, `VALIDATION`,
  `DUPLICATE`, `STALE_VERSION`, `NOT_FOUND` y `HAS_RELATIONS`), más un fuzz.
  - El caso de borrar con movimientos contra Drizzle queda salteado hasta que US-4 cree la primera tabla que
    referencia a `menu_items`. Contra el fake sí corre.
- **CA-4**: `/alta-de-productos` sólo para el admin, en el menú (después de Proveedores) y en `proxy.ts`.
- **CA-5**: pantalla con las tarjetas de precios de Empanadas y Ciabattas, búsqueda, filtro por grupo, "Ver
  inactivos", tabla y tarjetas.
  - Carga con esqueleto y mensaje de grupo vacío.
  - El formulario muestra sólo los precios del grupo elegido.
  - Tests de componente del panel, los campos, la tarjeta de precios, la grilla y el hook.
- **CA-6**:
  - Auditoría con `entity` `MENU_ITEM` y `MENU_GROUP_PRICES`.
  - Seed (`db:seed`) con los gustos de `specs.md`: 15 de empanadas, 6 pizzas, 2 sanguches y 4 ciabattas, más 8
    bebidas de demo.
  - Mutación: 93,51 en total y 91,76 en `menu`.
- **CA-7**: precios del grupo con `version` (0 = primera carga). Sin precio, la tarjeta avisa "Sin precio:
  todavía no se puede vender".
- `formatMoney` (`src/lib/format-money.ts`) muestra los importes en formato argentino.
- `invalidateAllCaches` suma el store del menú, con su test.
- **Costos**: `fetchMenuItems` le manda el costo en `null` al vendedor (contrato `regression`: el vendedor no recibe
  el costo). Así queda hasta que el cliente responda si el vendedor ve costos (pregunta 2).
- **E2E**: `npm run test:e2e` en verde (81 tests); la prueba de humo abre `/alta-de-productos` con el seed nuevo.

### US-4 · Stock: grilla, ingresar stock y mermas

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Ignacio Tomas |
| Inicio       | 2026-10-25 |
| Tamaño       | L         |
| Depende de   | US-3      |
| Plan         | —         |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como admin o vendedor quiero ver el stock de cada gusto y bebida y registrar lo que entra, de forma que
el POS sólo ofrezca lo que hay.

**Criterios de aceptación**

- [x] **CA-1** · `/stock` muestra la grilla de los gustos y bebidas activos, agrupados por grupo, con stock y precio de venta; costo y proveedor sólo los ve el admin; estados de carga, vacío y error · Estimación: 45 min · Completado: 2026-10-25 12:58

- [x] **CA-2** · "Ingresar stock" pide gusto, cantidad (entera > 0), costo unitario (≥ 0, actualiza el costo del gusto) y proveedor opcional; suma de forma atómica sin pisar una venta simultánea (test de integración) y queda en un historial de sólo inserción · Estimación: 1 h · Completado: 2026-10-25 12:58

- [x] **CA-3** · Historial de ingresos por gusto: fecha en hora de Argentina, cantidad, costo, proveedor y usuario · Estimación: 30 min · Completado: 2026-10-25 12:58

- [x] **CA-4** · Registrar una merma (sólo admin) pide cantidad ≤ stock y motivo, descuenta el stock y guarda el costo unitario del momento · Estimación: 30 min · Completado: 2026-10-25 12:58

- [x] **CA-5** · Errores por fila con su test de contrato: cantidad ≤ 0 → `VALIDATION`; gusto inexistente → `NOT_FOUND`; merma mayor que el stock → `INSUFFICIENT_STOCK` (código nuevo del catálogo) · Estimación: 30 min · Completado: 2026-10-25 12:58

- [x] **CA-6** · "Stock" reemplaza a "Productos" en el menú de los dos roles; se retiran el panel viejo de `/productos` y su E2E; `docs/features/<f>/README.md` · Estimación: 15 min · Completado: 2026-10-25 12:58

**Detalle**

- Hoy "Ingresar Stock" crea un producto nuevo (un lote) con su proveedor y sus precios. Con el modelo nuevo suma
  unidades a un gusto existente.

**Preguntas respondidas** (2026-10-25)

- El vendedor ingresa stock (cliente) y no ve costos ni proveedores (dev). Queda como está.

**Cierre** (2026-10-25) · [README del feature](docs/features/stock/README.md)

- **CA-1**: `/stock` para los dos roles, con la grilla de gustos y bebidas activos.
  - Búsqueda y filtro por grupo; stock con "Sin stock" en rojo y precio. El costo, sólo para el admin.
  - El vendedor recibe el costo en `null` desde `fetchMenuItems` (ver US-3).
- **CA-2**: tabla `stock_entries` (migración `0007`), de sólo inserción.
  - El ingreso bloquea el gusto con `SELECT … FOR UPDATE` (sin `sql` plano), suma, actualiza el costo y sube la
    `version`, todo en la misma transacción que el historial y la auditoría.
  - `stock.service.int.test.ts`: 5 ingresos y 2 mermas simultáneos dejan exactamente 10 + 10 − 2.
- **CA-3**: historial de los últimos 50 ingresos por gusto, con fecha en hora de Argentina, cantidad, costo,
  proveedor y usuario. Para el vendedor van sin costo ni proveedor.
- **CA-4**: `stock_losses` guarda el costo del momento. Sólo las pizzas admiten media unidad.
- **CA-5**: código nuevo `INSUFFICIENT_STOCK` ("No hay stock suficiente de <gusto>."), además de `VALIDATION`,
  `NOT_FOUND`, `FORBIDDEN` y `UNAUTHENTICATED`, cada uno con su test de contrato.
- **CA-6**: "Stock" reemplaza a "Productos" en el menú de los dos roles; el vendedor ya no puede entrar a
  `/productos`. **Desvío**:
  - El panel viejo de `/productos` y sus E2E siguen, sólo por URL para el admin, y los borra T-12 (su CA-2 ya lo
    incluía).
  - Hasta T-12, el POS viejo vende los productos viejos y `landing.spec.ts` usa ese panel para mostrar y ocultar
    productos del catálogo.
- **Hallazgo corregido**: `db:seed` no borraba los movimientos de stock antes de los gustos y fallaba con stock
  cargado. `clearMenu` ahora los borra primero.
- Con `stock_entries` ya existe una referencia real a `menu_items`, así que el caso "no deja borrar con
  movimientos" de US-3 corre también contra Drizzle.
- El campo de formulario genérico pasó a `src/components/ui/form-field.tsx` y `priceSummary` al dominio de `menu`.
- Mutación 92,57 en total (96,10 en `stock`). `npm run test:e2e` en verde (83 tests, con `tests/stock.spec.ts`).

### US-5 · Ventas: tablero por comida y pedido actual

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Ignacio Tomas |
| Inicio       | 2026-10-25 |
| Tamaño       | L         |
| Depende de   | US-4      |
| Plan         | —         |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como vendedor quiero armar el pedido tocando una presentación y un gusto en el tablero de cada comida,
de forma que cargar una venta me lleve pocos clics.

**Criterios de aceptación**

- [x] **CA-1** · "Nueva venta" muestra el tablero del wireframe: una subdivisión por grupo (Empanadas, Pizzas, Sanguches, Ciabattas, Coca-Cola y Pepsi), cada una con su ícono, el contador "N en pedido" y un botón por presentación · Estimación: 1 h · Completado: 2026-10-25 13:18

- [x] **CA-2** · Empanadas y Sanguches: tocar 1, 3, 6 o 12 despliega los gustos, y cada uno tiene "Agregar uno" (+1 de ese gusto) y "Completar" (llena lo que falta); la línea se cobra al precio de la presentación (en Empanadas, el del grupo; en Sanguches, la parte proporcional del precio de cada gusto, redondeada a 2 decimales) · Estimación: 1 h · Completado: 2026-10-25 13:18

- [x] **CA-3** · Pizzas: "1 sabor" pide un gusto; "2 sabores" pide dos gustos distintos, cobra el más caro (mozzarella $10 + J&Q $5 = $10) y consume ½ de cada uno · Estimación: 45 min · Completado: 2026-10-25 13:18

- [x] **CA-4** · Ciabattas: se elige 1 sabor y suma 1 unidad, al precio del grupo; Coca-Cola y Pepsi despliegan con un clic las bebidas de esa marca con stock y suman 1 u · Estimación: 30 min · Completado: 2026-10-25 13:18

- [x] **CA-5** · "Pedido actual" muestra comida, cantidad, unidades e importe, con quitar línea, vaciar y total; una línea incompleta muestra "faltan N" y deshabilita Cobrar; no se ofrece un gusto sin stock suficiente, contando lo que ya está en el pedido · Estimación: 45 min · Completado: 2026-10-25 13:18

- [x] **CA-6** · Campo "Comprador" opcional, de hasta 60 caracteres; vacío se muestra "Sin nombre" · Estimación: 10 min · Completado: 2026-10-25 13:18

- [x] **CA-7** · Las reglas del pedido son funciones puras del `domain` con tests unit y fuzz (mitad y mitad = el más caro, unidades por presentación, stock disponible), más tests de componente del tablero · Estimación: 30 min · Completado: 2026-10-25 13:18

**Detalle**

- Wireframes: [`venta_vista_general.png`](docs/wireframes-ventas-gestor/venta_vista_general.png) y
  [`venta_vista_panel_desplegable_gustos.png`](docs/wireframes-ventas-gestor/venta_vista_panel_desplegable_gustos.png).
  Las presentaciones del wireframe se reemplazan por las decididas por el dev (Pizzas: 1 o 2 sabores; Sanguches: 1,
  3, 6 y 12 u). El botón "Combo + bebida" del wireframe no entra: lo cubren las promos (US-9).
- Regla del cliente: en una presentación de más de 1 unidad, el gusto elegido se aplica a toda la cantidad.
- Este ítem no cobra ni guarda nada: lo hace US-6. La subdivisión Promos llega con US-9.

**Decisiones del dev** (2026-10-25)

- Surtidas con "Agregar uno" y "Completar" (AGREGADO de `specs.md`): ½ docena → +1 carne, +1 carne y completar
  con pollo = 2 carne + 4 pollo.
- Precio proporcional de una surtida: Σ (unidades del gusto ÷ unidades de la presentación × precio de esa
  presentación del gusto). En Empanadas da siempre el precio del grupo.
- La pizza mitad y mitad cuesta ½ del costo de cada gusto (ejemplo: $2.000 + $1.500 = $3.500).

**Cierre** (2026-10-25) · [README del feature](docs/features/order/README.md)

- **CA-1**: `/ventas/nueva` muestra el tablero del wireframe.
  - Una subdivisión por grupo con ícono, "N en pedido" y un botón por presentación, con el precio del grupo o
    "desde $X".
  - Avisa si el grupo no tiene gustos o le falta el precio del grupo.
  - **Desvío**: en US-5 se entra desde "Tablero de ventas", en la lista de Ventas. "Nueva Venta" sigue abriendo el
    POS viejo hasta que US-6 lo reemplace, porque el cobro llega en US-6.
- **CA-2**: Empanadas y Sanguches con "Agregar uno" y "Completar" (AGREGADO de `specs.md`).
  - Las surtidas se arman dentro de la misma presentación.
  - Precio: el del grupo en Empanadas y el proporcional por gusto en Sanguches.
- **CA-3**: pizza de 1 sabor, o de 2 sabores distintos al precio del más caro, consumiendo ½ de cada uno.
- **CA-4**: Ciabattas y bebidas de Coca-Cola y Pepsi de a una unidad.
- **CA-5**:
  - El pedido actual muestra comida, cantidad, unidades, importe y total; se puede quitar una línea o vaciar.
  - Las líneas iguales se suman.
  - Una línea a medio armar muestra "faltan N" (o "falta el segundo sabor") y bloquea Cobrar.
  - La lista de gustos descuenta del stock lo que ya está en el pedido.
- **CA-6**: comprador opcional, de hasta 60 caracteres, con "Sin nombre" de placeholder.
- **CA-7**: reglas puras en `order/domain` con unit y fuzz, store con tests y componentes con tests.
  - E2E `tests/tablero-ventas.spec.ts`: ½ docena surtida ($6.500) + pizza Muzza/Napolitana ($12.000) = $18.500,
    con el seed real.
- Mutación 91,48 en total (89,49 en `order`).
- `npm run test:e2e` en verde (85 passed).

### US-6 · Ventas: cobrar con 4 medios de pago y precios del servidor

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Ignacio Tomas |
| Inicio       | 2026-10-25 |
| Tamaño       | L         |
| Depende de   | US-5      |
| Plan         | —         |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como vendedor quiero cobrar el pedido en efectivo, transferencia, débito o crédito, de forma que la
venta quede registrada con su comprador y descuente el stock.

**Criterios de aceptación**

- [x] **CA-1** · Medios de pago Efectivo, Transferencia, Débito y Crédito (enum y migración); se mantiene el máximo de 2 pagos con medios distintos · Estimación: 30 min · Completado: 2026-10-25 15:13

- [x] **CA-2** · El servidor recalcula precios (incluido el proporcional de las surtidas), costos y total desde la base: un valor adulterado desde el navegador se ignora (test de contrato); si los pagos no suman el total o hay una línea incompleta → `VALIDATION` · Estimación: 1 h · Completado: 2026-10-25 15:13

- [x] **CA-3** · La venta guarda vendedor, fecha y hora en UTC, comprador (o vacío), las líneas con lo cobrado y lo que consume de cada gusto con su costo congelado (mitad y mitad: ½ del costo de cada uno) · Estimación: 45 min · Completado: 2026-10-25 15:13

- [x] **CA-4** · Descuenta el stock de forma atómica; si un gusto no alcanza → `INSUFFICIENT_STOCK` con el nombre del gusto y no se registra nada (test de integración con dos ventas simultáneas) · Estimación: 45 min · Completado: 2026-10-25 15:13

- [x] **CA-5** · Se mantienen los descuentos actuales (porcentaje y monto) sobre el total · Estimación: 20 min · Completado: 2026-10-25 15:13

- [x] **CA-6** · Auditoría, `docs/features/<f>/README.md` y E2E del flujo crítico: armar el pedido, cobrar y ver el stock descontado · Estimación: 30 min · Completado: 2026-10-25 15:13

**Detalle**

- Hoy `createSale` guarda los precios, costos, totales y pagos que manda el navegador, y sólo la UI controla que los
  pagos sumen el total. CA-2 lo corrige para el POS nuevo.
- La venta deja de exigir un cliente de Clientes ("Mostrador"): el comprador es un nombre libre y opcional.
- En Crédito sólo se registra el medio. La tarjeta, las cuotas y el recargo llegan con US-11.

**Cierre** (2026-10-25) · [README del feature](docs/features/order/README.md)

- **CA-1**:
  - El enum `payment_type` suma `debito` y `credito` (migración `0008_sales-lines-and-payments`).
  - El modal de cobro ofrece Efectivo, Transferencia, Débito y Crédito, hasta 2 y distintos. Con dos medios, el
    segundo se lleva el resto.
- **CA-2**:
  - El navegador manda sólo el pedido, el comprador, el descuento y los pagos: `checkoutSchema` es `strictObject` y
    rechaza precios, costos o total.
  - El servidor recalcula los precios desde la base con las mismas funciones del tablero (`unitLinePrice`,
    `linePrice`, incluido el proporcional de las surtidas).
  - Pagos que no suman, una línea incompleta, un gusto de otro grupo o dado de baja, y un grupo sin precio →
    `VALIDATION`.
  - Tests de contrato en `checkout.contract.test.ts`, con fuzz.
- **CA-3**:
  - `sales` suma `buyer_name`; la venta ya no exige un cliente.
  - Tablas nuevas `sale_lines` (lo cobrado por línea y la descripción de sus gustos) y `sale_line_items` (lo que
    consume de cada gusto con el costo congelado; la mitad y mitad guarda 0,5 de cada uno).
- **CA-4**:
  - Se bloquean los gustos con `FOR UPDATE`, de a uno y ordenados por id.
  - Se controla todo el stock antes de descontar, y se guarda por `id` y `version`.
  - Si un gusto no alcanza → `INSUFFICIENT_STOCK` con su nombre, y no se registra nada.
  - Test de integración con dos cobros simultáneos de la última unidad: uno gana y el otro recibe el error.
- **CA-5**: primero el porcentaje y después el monto, en la pantalla y en el servidor (`applyDiscount`).
- **CA-6**:
  - Auditoría `CREAR` / `SALE`.
  - README del feature con la tabla de errores.
  - E2E `tests/cobro.spec.ts`: ½ docena surtida + pizza mitad y mitad ($20.500), cobro con efectivo y débito, y el
    stock descontado en `/stock` (46, 44, 3,5 y 3,5).
- **Desvío temporal, hasta US-7**: las ventas nuevas aparecen en el historial viejo de `/ventas` sin el detalle de
  las líneas, y anularlas desde ahí no repone el stock nuevo. US-7 reemplaza ese historial.
- Al terminar un cobro, o si falla, el tablero vuelve a leer precios y stock.

### US-7 · Ventas: historial, comprobante y anulación

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Ignacio Tomas |
| Inicio       | 2026-10-25 |
| Tamaño       | M         |
| Depende de   | US-6      |
| Plan         | —         |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como admin o vendedor quiero ver las ventas registradas e imprimir su comprobante, y como admin anular
una venta, de forma que los errores de carga se corrijan y el stock vuelva.

**Criterios de aceptación**

- [x] **CA-1** · Ventas/Pedidos muestra el historial con toda la información de la grilla actual (fecha y hora de Argentina, comprador o "Sin nombre", vendedor, medios de pago, descuento e importe), con filtro por fechas y búsqueda. El botón "Nueva Venta" del POS viejo se reemplaza por **"Nuevo pedido"**, que abre el tablero del wireframe · Estimación: 45 min · Completado: 2026-10-25 15:47

- [x] **CA-2** · Comprobante imprimible con la marca y las líneas del pedido (gustos y pizzas mitad y mitad) · Estimación: 30 min · Completado: 2026-10-25 15:47

- [x] **CA-3** · Anular (sólo admin) repone el stock exacto, también las medias pizzas, y una venta no se puede anular dos veces · Estimación: 45 min · Completado: 2026-10-25 15:47

- [x] **CA-4** · Contrato: el vendedor que anula → `FORBIDDEN`; una venta inexistente → `NOT_FOUND`; README y E2E de anulación actualizados · Estimación: 30 min · Completado: 2026-10-25 15:47

**Cierre** (2026-10-25) · [README del feature](docs/features/order/README.md)

- **CA-1**:
  - Ventas/Pedidos (`/ventas`) es el historial nuevo, con:
    - fecha y hora de Argentina;
    - comprador ("Sin nombre" si no hay) y vendedor;
    - el pedido, los medios de pago, el descuento y el total;
    - búsqueda por comprador o vendedor y filtro por días de Argentina.
  - "Nuevo pedido" abre el tablero y reemplaza a "Nueva Venta" y al link provisorio "Tablero de ventas".
  - Muestra sólo las ventas del modelo nuevo.
- **CA-2**: comprobante imprimible con:
  - la marca, comprador y vendedor;
  - cada línea con su presentación y sus gustos (también la mitad y mitad);
  - subtotal, descuentos, total y cada pago.
- **CA-3**: anular (sólo admin):
  - bloquea la venta y repone el stock exacto desde lo que guardó el cobro (la mitad y mitad devuelve ½ de cada gusto);
  - borra la venta y audita `ELIMINAR` / `SALE`.
  - Integración: dos anulaciones simultáneas → una anula y la otra recibe `NOT_FOUND`, sin reponer dos veces.
- **CA-4**:
  - Contrato: el vendedor que anula → `FORBIDDEN`; una venta inexistente → `NOT_FOUND`; un id inválido →
    `VALIDATION`; fuzz.
  - E2E `tests/historial-ventas.spec.ts`: "Nuevo pedido", cobro, la venta en la grilla, el comprobante y la
    anulación con el stock repuesto en `/stock`.
- Migración `0009_sale-lines-position`: las líneas guardan su orden para el comprobante.
- **Retiro del POS viejo**:
  - Se borraron el feature `sale` completo, `sales-panel.tsx`, la grilla y la tarjeta de ventas viejas, y el store de
    ventas.
  - También salieron los `TEST_IDS` de ventas, `ventas.spec.ts`, `VentasPage.ts`, el escenario B de
    `concurrencia.spec.ts` y `catalog-revalidation-sales.int.test.ts`.
  - `eslint-legacy.json` bajó de 130 a 116 archivos.
  - La regresión de BUG-6 (sin `password_hash`) ahora cubre el historial nuevo.

### US-15 · Ventas: colores y emojis de cada grupo

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Ignacio Tomas |
| Inicio       | 2026-10-25 |
| Tamaño       | S         |
| Depende de   | US-5      |
| Plan         | —         |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como vendedor quiero que cada grupo del tablero tenga su color y su emoji, de forma que lo encuentre de
un vistazo.

**Criterios de aceptación**

- [x] **CA-1** · Cada subdivisión del tablero se rellena con el color de su grupo, en un tono suave: Empanadas naranja, Pizzas amarillo suave, Ciabattas marrón claro (tostado), Sanguches verde suave, Coca-Cola rojo y Pepsi azul. Funciona en modo claro y oscuro, y el texto cumple contraste WCAG AA (test) · Estimación: 30 min · Completado: 2026-10-25 16:02

- [x] **CA-2** · El ícono de cada grupo pasa a un emoji Unicode, en lugar de la librería de íconos: 🥟 Empanadas, 🍕 Pizzas, 🥖 Ciabattas, 🥪 Sanguches, 🥤 Coca-Cola y 🥤 Pepsi · Estimación: 15 min · Completado: 2026-10-25 16:02

- [x] **CA-3** · Colores y emojis se definen en un solo lugar, para que el KPI de dinero por comida (US-12) use los mismos; tests de componente y E2E del tablero en verde · Estimación: 15 min · Completado: 2026-10-25 16:02

**Detalle**

- Pedido del dev en "Consideraciones del primer sprint" de `specs.md`, para el tablero de Ventas y para el KPI de
  dinero por comida de Estadísticas.

**Cierre** (2026-10-25) · [README del feature](docs/features/order/README.md)

- **CA-1**:
  - Cada subdivisión del tablero se rellena con el color de su grupo, con tokens suaves de modo claro y oscuro en
    `src/app/group-colors.css` (importado por `globals.css`).
  - `src/test/group-colors-contrast.test.ts` verifica contraste AA de los textos de la tarjeta (título, contador,
    precios y avisos) en los dos modos.
  - El E2E del tablero comprueba el color real que pinta el navegador.
- **CA-2**: los íconos de `lucide-react` pasan a emojis Unicode: 🥟 🍕 🥪 🥖 🥤 🥤.
- **CA-3**:
  - Colores y emojis viven en `src/config/group-theme.ts`, listo para el KPI de dinero por comida (US-12).
  - Los helpers de contraste se comparten en `src/test/contrast.ts`.

**Notas**

- 2026-10-27: US-20 vuelve a los íconos de lucide (pedido del dev en el Sprint 3).

### T-12 · Retirar el modelo heredado de la casa de celulares

| Campo        | Valor      |
| ------------ | ---------- |
| Estado       | En revisión |
| Dueño        | Ignacio Tomas |
| Inicio       | 2026-10-25 |
| Tamaño       | L          |
| Depende de   | US-7, T-11 |
| Plan         | —          |
| Merge        | —          |
| Horas reales | —          |

**Historia**: Como dev quiero borrar las tablas, pantallas y datos del modelo viejo, de forma que quede un solo
modelo y nada de código muerto.

**Criterios de aceptación**

- [x] **CA-1** · Una migración elimina `devices`, el `products` viejo y `sale_items`; las fotos (y las mermas, si quedaran) apuntan al modelo nuevo · Estimación: 45 min · Completado: 2026-10-25 16:53

- [x] **CA-2** · Se borran la pantalla Categorías, el feature `device`, el POS viejo y el panel viejo de productos; `eslint-legacy.json` se achica · Estimación: 45 min · Completado: 2026-10-25 16:53

- [x] **CA-3** · Las estadísticas actuales calculan con el modelo nuevo, con los mismos totales sobre datos sembrados · Estimación: 30 min · Completado: 2026-10-25 16:53

- [x] **CA-4** · El catálogo público muestra los gustos y bebidas visibles del modelo nuevo, y Alta de productos y Stock invalidan su caché (T-11) · Estimación: 45 min · Completado: 2026-10-25 16:53

- [x] **CA-5** · `db:seed`, el stress test y el seed del E2E sólo tienen datos de la empanadería; un test falla si aparecen "ArgenStock", "iPhone", "Apple", "accesorio", "celular" o "equipo" como texto en `src/` · Estimación: 30 min · Completado: 2026-10-25 16:53

- [x] **CA-6** · `npm run verify` y `npm run test:e2e` en verde · Estimación: 15 min · Completado: 2026-10-25 16:53

**Notas**

- Producción sólo tiene datos de demo (dev, 2026-10-25): el modelo viejo se borra sin migrar datos. Los usuarios se
  conservan.

**Cierre** (2026-10-25) · READMEs de [menu](docs/features/menu/README.md) y [stats](docs/features/stats/README.md)

- **CA-1**:
  - La migración `0010_drop-legacy-catalog` borra `devices`, `products`, `sale_items`, `product_losses` y
    `product_images`, y las ventas de demo del POS viejo, que no tienen líneas.
  - La migración `0011_menu-item-photos-and-visibility` suma `menu_items.is_visible` y `menu_item_images`, con borrado
    en cascada.
  - Las mermas ya vivían en `stock_losses` desde US-4.
- **CA-2**:
  - Se borraron los features `product` y `device`, `/productos`, `/categorias`, sus grillas y tarjetas, sus stores,
    Categorías del menú y el script `backfill-sale-item-cost`.
  - `eslint-legacy.json` bajó de 116 a 88 archivos.
  - Proveedores y Usuarios controlan sus relaciones contra los ingresos y mermas de stock.
  - Auditoría busca y nombra los gustos y deja de mostrar "equipos".
- **CA-3**:
  - Estadísticas lee `menu_items`, `sale_line_items` (costo congelado), `sale_payments` (los 4 medios) y
    `stock_losses`.
  - `seed-dashboard` se rehizo con el modelo nuevo y da los mismos totales: ingreso 500, ganancia 200, mermas 100,
    stock 10 y valor 1.000.
  - El dashboard muestra débito y crédito, y "unidades en stock" entre gustos y bebidas.
- **CA-4**:
  - El catálogo público (`/home`, `/product/[id]`) muestra los gustos activos y visibles, por grupo, con sus precios
    ("desde $X"), fotos y stock.
  - `fetchCatalog` y `fetchCatalogItem` son las únicas lecturas públicas.
  - En Alta de productos cada gusto tiene "Mostrar/Ocultar del catálogo" y "Fotos" (sólo admin).
  - Alta, precios del grupo, Stock, el cobro y la anulación revalidan el catálogo.
  - E2E `landing.spec.ts`: ocultar y mostrar un gusto desde Alta se refleja en `/home`.
- **CA-5**:
  - `db:seed` carga sólo datos de la empanadería: usuarios, proveedores, clientes y el menú visible.
  - `db:stress-test` genera 300 ventas de bebidas para probar el scroll de Ventas/Pedidos.
  - `src/test/no-legacy-words.test.ts` falla si el código de `src/` nombra "ArgenStock", "iPhone", "Apple" (salvo la
    fuente `Apple Color Emoji`), "accesorio", "celular" o "equipo".
- **CA-6**: `npm run verify` y `npm run test:e2e` en verde. Los E2E de productos y equipos se borraron. Proveedores,
  pruebas compuestas (un gusto vendido no se borra) y concurrencia (un proveedor borrado mientras otro carga stock)
  se rehicieron.
- **BUG-11 adelantado**: la subida nueva de fotos ya cumple sus 3 CA:
  - valida el gusto, el tipo y el tamaño antes de subir;
  - borra la imagen si falla el guardado;
  - audita subir y borrar.

  Falta que confirmes el tamaño y los formatos (hoy JPG, PNG o WEBP, hasta 5 MB).

### T-13 · Cierre del Sprint 1

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Ignacio Tomas |
| Inicio       | 2026-10-25 |
| Tamaño       | S         |
| Depende de   | todos     |
| Plan         | —         |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como dev quiero la documentación al día y el sprint integrado en `main`, de forma que el cliente vea
lo construido y el próximo agente arranque con un contexto verdadero.

**Criterios de aceptación**

- [x] **CA-1** · `README.md` (módulos y rutas), `docs/architecture.md` (Vista general y Datos) y `docs/initial_prompt.md` al día · Estimación: 30 min · Completado: 2026-10-25 19:25

- [x] **CA-2** · `npm run verify` en verde sobre `develop`; con el OK del dev, merge local `develop → main` ("chore(release): sprint 1") con el tag `sprint-1` · Estimación: 30 min · Completado: 2026-10-25 19:25

**Notas**

- Producción: ya hay una base real en Supabase ("Consideraciones del primer sprint" de `specs.md`). La app ya la
  soporta (`APP_ENV=production`, `DATABASE_URL` en `.env.prod`, con SSL). Cargar la clave y correr las migraciones
  contra esa base lo hace el dev; el agente nunca lee `.env.prod` ni corre nada con `APP_ENV=production`.

------------------------------------------------------------------------------------------------------------------------

**Cierre** (2026-10-25)

- **CA-1**:
  - `README.md`: módulos y rutas nuevas, roles y el stress test.
  - `docs/architecture.md`:
    - Vista general, Datos, Servidor, Concurrencia y Seguridad con el modelo de la empanadería;
    - Brechas actualizadas: 28 de 372 archivos de más de 100 líneas, y la lista legacy en 88.
  - `docs/initial_prompt.md`:
    - producto y funciones del Sprint 1;
    - origen sin el modelo viejo;
    - estado del repo, features del dominio y capas;
    - glosario del rubro.
- **CA-2**: `npm run verify` en verde sobre la rama de cierre. Con el OK del dev ("termina con la sprint",
  2026-10-25), merge `develop → main` con `chore(release): sprint 1`, tag `sprint-1` y push.
- Para la base real de Supabase (nota de arriba):
  - el dev carga `DATABASE_URL` en `.env.prod`;
  - el dev corre las migraciones 0006 a 0011 con su clave.

  Las migraciones 0010 y 0011 borran las tablas viejas y las ventas de demo del POS viejo.

## Sprint 2 · Promociones, tarjetas, estadísticas y gastos

------------------------------------------------------------------------------------------------------------------------

**Objetivo**: vender promociones y en cuotas con recargo, ver las estadísticas del día que pidió el cliente y anotar
los gastos.

**Plan del sprint**: [`docs/plans/sprint-2.md`](docs/plans/sprint-2.md), revisado en T-15 con las respuestas del
cliente (2026-10-25). El orden pone primero lo que cambia la venta (promos y tarjetas) y después las estadísticas que
la leen.

### Resumen del Sprint 2

| #   | ID                                                                               | Título                                                      | Estado    | Depende de  | Estimación      |
| --- | -------------------------------------------------------------------------------- | ----------------------------------------------------------- | --------- | ----------- | --------------- |
| 0   | [T-15](#t-15--respuestas-del-cliente-en-el-backlog-del-sprint-2)                 | Respuestas del cliente en el backlog del Sprint 2           | En revisión | T-13      | 30 min          |
| 1   | [US-8](#us-8--promociones-armar-promos-con-precio-de-rebaja)                     | Promociones: armar promos con precio de rebaja              | En revisión | T-13        | 2 h 20 min      |
| 2   | [US-9](#us-9--ventas-subdivisión-promos)                                         | Ventas: subdivisión Promos                                  | En revisión | US-8        | 3 h             |
| 3   | [US-10](#us-10--tarjetas-tarjetas-aceptadas-y-planes-de-cuotas-con-recargo)      | Tarjetas: tarjetas aceptadas y planes de cuotas con recargo | En revisión | T-13        | 2 h             |
| 4   | [US-11](#us-11--ventas-cobrar-con-crédito-en-cuotas)                             | Ventas: cobrar con crédito en cuotas                        | En revisión | US-10       | 2 h             |
| 5   | [US-12](#us-12--estadísticas-del-día-dinero-por-comida-ganancia-y-ventas)        | Estadísticas del día: dinero por comida, ganancia y ventas  | En revisión | US-9, US-11 | 3 h             |
| 6   | [US-13](#us-13--estadísticas-cuadros-de-vendedores-y-de-ventas)                  | Estadísticas: cuadros de vendedores y de ventas             | En revisión | US-12       | 2 h             |
| 7   | [US-14](#us-14--gastos-anotador-de-facturas)                                     | Gastos: anotador de facturas                                | En revisión | T-13        | 2 h             |
| 8   | [BUG-11](#bug-11--la-subida-de-fotos-no-valida-antes-de-subir)                   | La subida de fotos no valida antes de subir                 | En revisión | BUG-1       | 55 min          |
| 9   | [BUG-13](#bug-13--alta-y-stock-confunden-el-costo-con-el-precio-de-venta)          | Alta y Stock confunden el costo con el precio de venta      | En revisión | US-3, US-4 | 45 min          |
| 10  | [BUG-14](#bug-14--cualquier-error-de-la-base-se-muestra-como-datos-desactualizados) | Cualquier error de la base se muestra como "datos desactualizados" | En revisión | BUG-9 | 35 min          |
| 11  | [T-14](#t-14--cierre-del-sprint-2)                                               | Cierre del Sprint 2                                         | En revisión | todos       | 1 h             |
| 12  | [BUG-15](#bug-15--los-precios-del-grupo-borran-lo-que-se-está-escribiendo)       | Los precios del grupo borran lo que se está escribiendo     | En revisión | US-3        | 30 min          |
| 13  | [BUG-16](#bug-16--un-e2e-de-clientes-falla-a-veces-en-el-ci)                     | Un E2E de Clientes falla a veces en el CI                   | Pendiente | T-6         | 45 min          |
| 14  | [T-16](#t-16--skill-para-delegar-en-subagentes-según-el-costo)                   | Skill para delegar en subagentes según el costo             | En revisión | —         | 40 min          |
| 15  | [BUG-19](#bug-19--los-mensajes-dicen-ella-y-registradoa)                         | Los mensajes dicen "el/la" y "registrado/a"                 | En revisión | T-4       | 55 min          |
|     |                                                                                  | **Total del sprint**                                        |           |             | **22 h 55 min** |

### T-15 · Respuestas del cliente en el backlog del Sprint 2

| Campo        | Valor                                              |
| ------------ | -------------------------------------------------- |
| Estado       | En revisión                                        |
| Dueño        | Agente                                             |
| Inicio       | 2026-10-25                                         |
| Tamaño       | S                                                  |
| Depende de   | T-13                                               |
| Plan         | [`docs/plans/sprint-2.md`](docs/plans/sprint-2.md) |
| Merge        | —                                                  |
| Horas reales | —                                                  |

**Historia**: Como dev quiero las respuestas del cliente volcadas en los ítems del Sprint 2, de forma que ninguno se
programe con una regla vieja.

**Criterios de aceptación**

- [x] **CA-1** · Cada respuesta de `specs.md` (sección "preguntas que claude code me hizo") está en el ítem que afecta, en las decisiones del dev y en la trazabilidad de `docs/plans/sprint-2.md`; las preguntas respondidas se cierran · Estimación: 25 min · Completado: 2026-10-25 23:35

- [x] **CA-2** · `specs.md` queda commiteado tal como lo escribió el dev · Estimación: 5 min · Completado: 2026-10-25 23:35

### US-8 · Promociones: armar promos con precio de rebaja

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente |
| Inicio       | 2026-10-25 |
| Tamaño       | M         |
| Depende de   | T-13      |
| Plan         | [`docs/plans/US-8-promociones.md`](docs/plans/US-8-promociones.md) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como admin quiero armar promociones que combinen productos distintos con un precio rebajado, de forma
que el vendedor las ofrezca desde Ventas.

**Criterios de aceptación**

- [x] **CA-1** · Una promo tiene nombre único (hasta 60 caracteres) y uno o más componentes de grupo + presentación + cantidad (por ejemplo, 12 empanadas + 1 Coca-Cola); los gustos y la bebida se eligen al vender · Estimación: 45 min · Completado: 2026-10-26 00:17

- [x] **CA-2** · Al armarla se ve la lista de componentes y el admin escribe a mano el precio de venta de la promo (> 0); no se muestra precio de referencia · Estimación: 20 min · Completado: 2026-10-26 00:17

- [x] **CA-3** · Al guardarla queda activa y disponible en Ventas; se edita con `version` y se desactiva; no tiene vigencia: sigue activa hasta que el admin la desactiva · Estimación: 30 min · Completado: 2026-10-26 00:17

- [x] **CA-4** · Errores por fila con su test de contrato (sin componentes, precio ≤ 0, nombre duplicado, `STALE_VERSION`, vendedor → `FORBIDDEN`); "Promociones" en el menú sólo del admin; README · Estimación: 45 min · Completado: 2026-10-26 00:17

**Detalle**

- `specs.md`: "Finalmente, una vez agregada, esta va seleccionada". Se interpreta como que la promo guardada queda
  activa y disponible en Ventas; se confirma con el dev en `start-task`.

**Preguntas respondidas** (cliente, 2026-10-25)

- Precio de referencia: no hay; el precio de la promo se escribe a mano.
- Vigencia: no tiene; el admin la desactiva cuando quiere.

**Notas**

- Decisión provisoria D-1 (`docs/plans/sprint-2.md`): una promo se puede borrar sólo si nunca se vendió; si no, se desactiva.
- Cierre: `npm run verify` (682 tests, cobertura 96/89, mutación 88,9) y 65 E2E en verde. README en `docs/features/promotion/README.md`.

### US-9 · Ventas: subdivisión Promos

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente |
| Inicio       | 2026-10-26 |
| Tamaño       | M         |
| Depende de   | US-8      |
| Plan         | [`docs/plans/US-9-promos-en-ventas.md`](docs/plans/US-9-promos-en-ventas.md) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como vendedor quiero elegir una promo, completar sus gustos y sumarla al pedido, de forma que se cobre
el precio rebajado.

**Criterios de aceptación**

- [x] **CA-1** · La subdivisión Promos despliega con un clic las promos activas con su precio; elegir una pide los gustos o las bebidas de cada componente, sólo entre los que tienen stock · Estimación: 1 h · Completado: 2026-10-26 00:46

- [x] **CA-2** · La promo se suma al pedido como una línea con su precio, y se pueden agregar varias, iguales o distintas · Estimación: 30 min · Completado: 2026-10-26 00:46

- [x] **CA-3** · Al cobrar, el servidor valida la promo (activa, componentes completos) y recalcula su precio; descuenta el stock de cada componente con su costo congelado · Estimación: 1 h · Completado: 2026-10-26 00:46

- [x] **CA-4** · Errores con su test de contrato (promo inactiva, componentes incompletos, stock insuficiente) y E2E de una venta con promo · Estimación: 30 min · Completado: 2026-10-26 00:46

**Notas**

- Decisión provisoria D-2 (`docs/plans/sprint-2.md`): el descuento de la venta se aplica sobre el total, promos incluidas.
- Cierre: `npm run verify` (712 tests, cobertura 96/90, mutación 88,8) y 66 E2E en verde.

### US-10 · Tarjetas: tarjetas aceptadas y planes de cuotas con recargo

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente |
| Inicio       | 2026-10-26 |
| Tamaño       | M         |
| Depende de   | T-13      |
| Plan         | [`docs/plans/US-10-tarjetas.md`](docs/plans/US-10-tarjetas.md) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como admin quiero dar de alta las tarjetas que acepta el local con sus cuotas y el recargo de cada
plan, de forma que el vendedor cobre en cuotas con el importe correcto.

**Criterios de aceptación**

- [x] **CA-1** · Una tarjeta tiene nombre único (hasta 40 caracteres) y uno o más planes de 1, 3, 6 o 12 cuotas, cada uno con un recargo de 0 a 100 % con 2 decimales; las restricciones van en el schema · Estimación: 45 min · Completado: 2026-10-26 01:11

- [x] **CA-2** · Alta, edición con `version` y desactivación, con errores por fila y su test de contrato; "Tarjetas" en el menú sólo del admin · Estimación: 1 h · Completado: 2026-10-26 01:11

- [x] **CA-3** · Auditoría de cada cambio y README · Estimación: 15 min · Completado: 2026-10-26 01:11

**Notas**

- Cierre: `npm run verify` (768 tests, cobertura 96/89, mutación 89,2) y 68 E2E en verde. De paso, `menu-panel.test.tsx` espera hasta 10 s el guardado de precios del grupo: con la suite más grande pasaba los 5 s. README en `docs/features/card/README.md`.

### US-11 · Ventas: cobrar con crédito en cuotas

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente |
| Inicio       | 2026-10-26 |
| Tamaño       | M         |
| Depende de   | US-10     |
| Plan         | [`docs/plans/US-11-credito-en-cuotas.md`](docs/plans/US-11-credito-en-cuotas.md) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como vendedor quiero elegir la tarjeta y las cuotas al cobrar con crédito, de forma que se aplique el
recargo del plan.

**Criterios de aceptación**

- [x] **CA-1** · Al elegir Crédito se elige una tarjeta activa y uno de sus planes; el pago suma el recargo y el importe final se ve antes de confirmar; el Débito no pide tarjeta · Estimación: 45 min · Completado: 2026-10-26 01:44

- [x] **CA-2** · El servidor recalcula el recargo desde la tarjeta (ignora el del navegador) y guarda tarjeta, cuotas, porcentaje y monto del recargo · Estimación: 45 min · Completado: 2026-10-26 01:44

- [x] **CA-3** · Una tarjeta o un plan inexistente o inactivo da error con su test de contrato; el comprobante y el historial muestran la tarjeta y las cuotas · Estimación: 30 min · Completado: 2026-10-26 01:44

**Preguntas respondidas** (cliente, 2026-10-25)

- El recargo cuenta como ganancia en Estadísticas (US-12 CA-3).
- El Débito no pide tarjeta.

**Notas**

- Decisión provisoria D-3 (`docs/plans/sprint-2.md`): el total de la venta incluye el recargo de cuotas (lo que pagó el cliente).
- Cierre: `npm run verify` (784 tests, cobertura 96/89, mutación 89) y 69 E2E en verde. Hallazgo: en una base nueva todas las migraciones corren en una sola transacción, y Postgres no deja usar el valor `credito` del enum en la misma transacción en que se agregó (0008). El `CHECK` de 0015 compara `type::text`; se probó migrar desde cero, como pasará en Supabase.
- 2026-10-27: el dev respondió la decisión provisoria D-3: el recargo lo cobra la tarjeta y el total de la venta es el
  precio original. Se corrigió en BUG-20 (Sprint 3).

### US-12 · Estadísticas del día: dinero por comida, ganancia y ventas

| Campo        | Valor       |
| ------------ | ----------- |
| Estado       | En revisión |
| Dueño        | Agente |
| Inicio       | 2026-10-26 |
| Tamaño       | M           |
| Depende de   | US-9, US-11 |
| Plan         | [`docs/plans/US-12-estadisticas-del-dia.md`](docs/plans/US-12-estadisticas-del-dia.md) |
| Merge        | —           |
| Horas reales | —           |

**Historia**: Como admin quiero ver cuánto generó cada comida y bebida, la ganancia en limpio y la cantidad de ventas
del día, de forma que sepa cómo cerró la jornada.

**Criterios de aceptación**

- [x] **CA-1** · Estadísticas abre con la jornada de hoy y un calendario para elegir otra; la jornada va de 7:00 a 6:59 del día siguiente en `America/Argentina/Buenos_Aires` (una venta de la 0:30 cuenta para la jornada que empezó a las 7) · Estimación: 45 min · Completado: 2026-10-26 02:02

- [x] **CA-2** · KPI de dinero generado por Empanadas, Pizzas, Ciabattas, Sándwiches de miga, Coca-Cola y Pepsi, cada cuadro relleno con el color de su grupo (US-15), y un cuadro aparte "Promos" con lo facturado en promos · Estimación: 45 min · Completado: 2026-10-26 02:02

- [x] **CA-3** · KPI de ganancia en limpio = ventas (con el recargo de las cuotas) − costo para el local congelado de lo vendido (también lo que usó cada promo) − mermas (ejemplo del cliente: comprada a $10 y vendida a $30 → $20) · Estimación: 30 min · Completado: 2026-10-26 02:02

- [x] **CA-4** · KPI de ventas registradas; estados de carga, día sin ventas y error; tests sobre datos sembrados · Estimación: 30 min · Completado: 2026-10-26 02:02

- [x] **CA-5** · Lo facturado por Efectivo, Transferencia, Débito y Crédito, cada uno en su cuadro; se quitan los KPI heredados que el cliente no nombró (valor del stock, unidades, pérdidas y órdenes procesadas) · Estimación: 30 min · Completado: 2026-10-26 02:02

**Detalle**

- Los KPI dicen "Costo para el local" y "Precio de venta", nunca "costo" o "precio" a secas (BUG-13).
- Hoy Estadísticas (ex Dashboard) arranca con todo el historial y arma el día con la hora del servidor (brecha de
  fechas de `docs/architecture.md`). CA-1 lo corrige.

**Preguntas respondidas** (2026-10-25)

- Promos en los KPI por comida: van en el cuadro "Promos", y su ganancia es el precio de la promo menos el costo
  para el local de lo que se usó (cliente y dev).
- KPI que el cliente no nombró: se quitan. Lo facturado va por cada uno de los 4 medios de pago (cliente).
- El día es la jornada del local, de 7:00 a 6:59 (dev).

**Notas**

- Cierre: `npm run verify` (797 tests, cobertura 96/89, mutación 89,1) y 70 E2E en verde. La página de Estadísticas y su store salieron de `eslint-legacy.json` (78 archivos). README en `docs/features/stats/README.md`.

### US-13 · Estadísticas: cuadros de vendedores y de ventas

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente |
| Inicio       | 2026-10-26 |
| Tamaño       | M         |
| Depende de   | US-12     |
| Plan         | [`docs/plans/US-13-cuadros-de-estadisticas.md`](docs/plans/US-13-cuadros-de-estadisticas.md) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como admin quiero ver debajo de las estadísticas el rendimiento de cada vendedor por turno y la lista
de ventas del día, de forma que sepa quién vendió cuánto y cuándo.

**Criterios de aceptación**

- [x] **CA-1** · Cuadro de vendedores: vendedor, turno (mañana de 7:00 a 16:59 y tarde de 17:00 a 6:59, en hora de Argentina), número de ventas e importe · Estimación: 1 h · Completado: 2026-10-26 02:17

- [x] **CA-2** · Cuadro de ventas: comprador ("Sin nombre" si no hay), hora en Argentina e importe, ordenado por hora · Estimación: 45 min · Completado: 2026-10-26 02:17

- [x] **CA-3** · Tests unit de la regla del turno con valores frontera: 6:59 y 7:00, 16:59 y 17:00, y una venta después de medianoche (tarde de la jornada anterior) · Estimación: 15 min · Completado: 2026-10-26 02:17

**Preguntas respondidas** (cliente, 2026-10-25)

- Turno: el local abre de 11 a 16 y de 19 a 1. La mañana se cuenta desde las 7 y la tarde desde las 17, para cubrir
  lo que se cargue fuera de horario.

**Notas**

- Cierre: `npm run verify` (811 tests, cobertura 96/89, mutación 89,3) y 70 E2E en verde.

### US-14 · Gastos: anotador de facturas

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente |
| Inicio       | 2026-10-26 |
| Tamaño       | M         |
| Depende de   | T-13      |
| Plan         | [`docs/plans/US-14-gastos.md`](docs/plans/US-14-gastos.md) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como admin quiero anotar las facturas de gastos con su número, título, monto y fecha, de forma que
tenga un registro aparte de lo que se gasta.

**Criterios de aceptación**

- [x] **CA-1** · Alta de un gasto con número de factura único (texto de hasta 30 caracteres), título (hasta 100), monto (> 0, con 2 decimales) y fecha de la factura; la fecha de carga es automática; sin foto · Estimación: 45 min · Completado: 2026-10-26 02:34

- [x] **CA-2** · Lista ordenada por fecha de la factura con búsqueda; editar con `version` y borrar · Estimación: 45 min · Completado: 2026-10-26 02:34

- [x] **CA-3** · Un test demuestra que los gastos no cambian Estadísticas; sólo el admin (menú y `proxy.ts`); errores por fila con su test de contrato (también `DUPLICATE` por número repetido); auditoría y README · Estimación: 30 min · Completado: 2026-10-26 02:34

**Preguntas respondidas** (cliente, 2026-10-25)

- Sin foto. El número de factura es único. Lleva la fecha de la factura, además de la de carga.

**Notas**

- Cierre: `npm run verify` (854 tests, cobertura 96/89, mutación 89,3) y 72 E2E en verde. README en `docs/features/expense/README.md`.

### BUG-11 · La subida de fotos no valida antes de subir

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente |
| Inicio       | 2026-10-26 |
| Tamaño       | S         |
| Depende de   | BUG-1     |
| Plan         | [`docs/plans/BUG-11-validar-fotos.md`](docs/plans/BUG-11-validar-fotos.md) |
| Merge        | —         |
| Horas reales | —         |

**Actual**:
- `uploadProductPhoto` sube a Cloudinary antes de comprobar que el producto existe. Si después falla el insert, la
  imagen queda huérfana en Cloudinary.
- No limita el tamaño ni el tipo del archivo, y Cloudinary acepta también URLs.
- Subir y borrar fotos no quedan en la auditoría.

**Esperado**: se valida el producto, el tipo y el tamaño antes de subir; si falla el insert, se borra la imagen;
subir y borrar quedan auditados.

**Criterios de aceptación**

- [x] **CA-1** · Se rechazan un producto inexistente, un tipo no permitido y un archivo demasiado grande, sin llamar a Cloudinary (test de contrato con un fake) · Estimación: 25 min · Completado: 2026-10-26 03:00

- [x] **CA-2** · Si falla el insert, la imagen se borra de Cloudinary · Estimación: 15 min · Completado: 2026-10-26 03:00

- [x] **CA-3** · Subir y borrar una foto registran auditoría · Estimación: 15 min · Completado: 2026-10-26 03:00

**Preguntas abiertas**

- ¿Qué tamaño máximo y qué formatos se aceptan? **Respondida en forma provisoria por el agente** (D-5 de
  [`sprint-2.md`](docs/plans/sprint-2.md#d-5--formatos-y-tamaño-de-las-fotos-bug-11)): JPG, PNG o WEBP de hasta
  5 MB, lo vigente desde T-12. Espera la confirmación del dev.

**Notas**

- T-12 (2026-10-25) reescribió la subida de fotos sobre los gustos y ya cumple los tres CA: valida gusto, tipo y
  tamaño antes de llamar a Cloudinary, borra la imagen si falla el guardado y audita subir y borrar. Mientras no
  respondas la pregunta, acepta JPG, PNG o WEBP de hasta 5 MB. Al confirmar, este ítem se cierra sin código nuevo
  o con el ajuste de esos límites.
- Cierre (2026-10-26): sin cambios de código de producción. Se sumó `upload-menu-photo.contract.test.ts`, que
  prueba que un gusto inexistente, un GIF, una URL y una foto de más de 5 MB se rechazan **sin llamar** a
  Cloudinary (el contrato anterior no probaba el tamaño ni que Cloudinary quedara sin tocar). Se comprobó que el
  test falla si la subida pasa antes de validar. CA-2 y CA-3 ya estaban probados en `menu-photo.service.test.ts`.
- `npm run verify` (865 tests, cobertura 96/88,7, mutación 89,3) y 72 E2E en verde.

### BUG-13 · Alta y Stock confunden el costo con el precio de venta

| Campo        | Valor                                                                    |
| ------------ | ------------------------------------------------------------------------ |
| Estado       | En revisión                                                              |
| Dueño        | Agente                                                                   |
| Inicio       | 2026-10-25                                                               |
| Tamaño       | S                                                                        |
| Depende de   | US-3, US-4                                                               |
| Plan         | [`docs/plans/BUG-13-costo-y-precio-de-venta.md`](docs/plans/BUG-13-costo-y-precio-de-venta.md) |
| Merge        | —                                                                        |
| Horas reales | —                                                                        |

**Actual**:
- En el alta de una pizza, "Costo por unidad" y "Precio pizza entera" parecen el mismo dato, y "por unidad" se lee
  como "por porción". El dev: "el precio de la pizza es entera, no por porciones".
- En Empanadas y Ciabattas, el costo de cada gusto se confunde con un precio por gusto que contradice el precio del
  grupo.
- Las grillas dicen "Costo" y "Precio" a secas.

**Esperado**: el costo es siempre **"Costo para el local"** (lo que le cuesta al local hacerlo o comprarlo) y el
precio, **"Precio de venta"** (lo que paga el cliente), en campos, columnas y títulos. La pizza lleva el costo y el
precio de la pizza entera. Nada cambia en la base ni en los cálculos.

**Criterios de aceptación**

- [x] **CA-1** · Alta de productos: el costo dice "Costo para el local, por unidad" (en la pizza, "por pizza entera") con la aclaración "Lo que te cuesta hacerlo o comprarlo. No es el precio de venta."; los precios dicen "Precio de venta, <presentación>"; en Empanadas y Ciabattas avisa que el precio de venta se carga arriba, en "Precios de venta de <grupo>" · Estimación: 20 min · Completado: 2026-10-25 22:16

- [x] **CA-2** · Stock: el ingreso pide "Costo para el local" por unidad o por pizza entera según el gusto elegido, y el historial muestra "Costo para el local $X" · Estimación: 15 min · Completado: 2026-10-25 22:16

- [x] **CA-3** · Las grillas y tarjetas de Alta y de Stock dicen "Costo para el local" y "Precio de venta"; los gustos de Empanadas y Ciabattas muestran "Igual para todas las <grupo>" · Estimación: 10 min · Completado: 2026-10-25 22:16

**Notas**

- `npm run verify` y los 63 E2E en verde. De paso, `order-board.test.tsx` espera la lista de gustos en vez de buscarla al instante: fallaba con la PC cargada.
- Las Estadísticas (US-12) usan el mismo vocabulario al rehacer sus KPI.

### BUG-14 · Cualquier error de la base se muestra como "datos desactualizados"

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente |
| Inicio       | 2026-10-26 |
| Tamaño       | S         |
| Depende de   | BUG-9     |
| Plan         | [`docs/plans/BUG-14-errores-de-base.md`](docs/plans/BUG-14-errores-de-base.md) |
| Merge        | —         |
| Horas reales | —         |

**Actual**:
- Drizzle 0.45 envuelve todo error de la base en un mensaje que empieza con `Failed query:`.
- `databaseErrorCode` (`src/lib/db-errors.ts`) traduce ese texto a `STALE_VERSION`, así que un error sin código
  conocido (una tabla que no existe, la base caída, un `CHECK` que falla) se muestra como "Los datos en el servidor
  han cambiado. Por favor, sincroniza la lista e intenta nuevamente."
- Sincronizar no lo arregla, y el usuario no sabe qué pasa. El dev lo vio al guardar un precio con la base local sin
  migrar (2026-10-25).

**Esperado**: `STALE_VERSION` sale sólo de una versión vieja de verdad (`AppError('STALE_VERSION')` o el
`ConcurrencyError` heredado). Un error sin código conocido es `UNEXPECTED` ("Ocurrió un error inesperado…"), y el
detalle va al log del servidor, nunca al cliente.

**Criterios de aceptación**

- [x] **CA-1** · Un `Failed query` sin código conocido devuelve `UNEXPECTED` (tabla de `db-errors.test.ts`, con un 42P01 de tabla inexistente y un error de conexión) · Estimación: 20 min · Completado: 2026-10-26 02:48

- [x] **CA-2** · Una versión vieja sigue devolviendo `STALE_VERSION` en los services y en el código heredado (contratos de proveedores, menú y stock, y el `ConcurrencyError`) · Estimación: 15 min · Completado: 2026-10-26 02:48

**Notas**

- Revisar si un `CHECK` que falla (23514) o un `NOT NULL` (23502) deberían ser `VALIDATION`. Si se decide, va en
  este ítem.
- **Decisión provisoria del agente (D-4 de [`sprint-2.md`](docs/plans/sprint-2.md#d-4--un-dato-que-la-base-rechaza-bug-14))**:
  23502 (`NOT NULL`), 23514 (`CHECK`), 22P02 (formato), 22001 (texto largo) y 22003 (número fuera de rango) son
  `VALIDATION` ("Los datos proporcionados no son válidos."). Cualquier otro error de la base es `UNEXPECTED` y su
  detalle queda en el log del servidor, también en el código heredado (`handleDatabaseError`).
- Cierre: `npm run verify` (861 tests, cobertura 96/88,7, mutación 89,3) y 72 E2E en verde. `docs/architecture.md` describe la traducción nueva.

### T-14 · Cierre del Sprint 2

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente |
| Inicio       | 2026-10-26 |
| Tamaño       | S         |
| Depende de   | todos     |
| Plan         | [`docs/plans/sprint-2.md`](docs/plans/sprint-2.md) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como dev quiero la documentación al día y el sprint integrado en `main`, de forma que el cliente vea
lo construido y el próximo agente arranque con un contexto verdadero.

**Criterios de aceptación**

- [x] **CA-1** · `README.md`, `docs/architecture.md` y `docs/initial_prompt.md` al día · Estimación: 30 min · Completado: 2026-10-26 03:10

- [x] **CA-2** · `npm run verify` en verde sobre `develop`; con el OK del dev, merge local `develop → main` ("chore(release): sprint 2") con el tag `sprint-2` · Estimación: 30 min · Completado: 2026-10-26 03:10

**Notas**

- El OK del dev para cerrar en `main` llegó antes de la noche (2026-10-25): commit y push de cada ítem, y cierre del
  sprint con el tag `sprint-2` si todo estaba en verde.
- `npm run verify` sobre el estado final (865 tests, cobertura 96/88,7, mutación 89,3 y build) y 72 E2E en Chromium
  en verde. Firefox y WebKit corren en el CI de `main`.
- `docs/plans/sprint-2.md` cierra con el **resumen para principiantes**: qué hace ahora el local, las decisiones
  provisorias D-1 a D-5, lo que entró en cada commit y lo que le toca al dev (migrar su base local con
  `npm run db:migrate`, probar a mano, contestar D-1 a D-5 y migrar Supabase).
- Antes del merge a `main`, el CI de `develop` (d2ff408) falló por un test de componente intermitente de Alta de
  productos: el cierre espera a BUG-15. Al revisar el historial del CI apareció también BUG-16.

### BUG-15 · Los precios del grupo borran lo que se está escribiendo

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente |
| Inicio       | 2026-10-26 |
| Tamaño       | S         |
| Depende de   | US-3      |
| Plan         | [`docs/plans/BUG-15-precios-del-grupo.md`](docs/plans/BUG-15-precios-del-grupo.md) |
| Merge        | —         |
| Horas reales | —         |

**Actual**:
- Al montarse, cada tarjeta "Precios de venta de <grupo>" de Alta de productos copia los precios guardados a lo que
  muestra con un `useEffect`, y lo repite cada vez que la lista de precios se recarga, aunque no haya cambiado nada.
- Guardar los precios de un grupo recarga los de todos: si el admin estaba escribiendo los de Ciabattas sin guardar y
  guarda los de Empanadas, lo que escribió en Ciabattas se borra.
- El mismo efecto hace fallar a veces `menu-panel.test.tsx` en el CI: en una PC lenta la copia llega después de que
  el test escribió el primer precio y lo borra (falló en 6e802c6 y d2ff408 con los valores "", 2000, 3000 y 4000).

**Esperado**: la tarjeta toma los precios guardados sólo al armarse, y se vuelve a armar cuando cambia la versión
guardada de ese grupo. Recargar sin cambios no toca lo que se está escribiendo.

**Criterios de aceptación**

- [x] **CA-1** · Lo escrito en una tarjeta se conserva si los precios se recargan sin cambios, y la tarjeta muestra los precios nuevos cuando se guardan (tests de `group-price-card` y `menu-panel`) · Estimación: 20 min · Completado: 2026-10-26 06:17

- [x] **CA-2** · `menu-panel.test.tsx` ya no depende de la velocidad de la PC: sin efecto pendiente que pise lo escrito · Estimación: 10 min · Completado: 2026-10-26 06:17

**Notas**

- Apareció al cerrar el sprint: el CI de `develop` (d2ff408) falló por este test, y el merge a `main` esperó a este
  ítem. El dev había autorizado decidir dudas nuevas: el arreglo cambia sólo cómo se arma la tarjeta, no qué guarda.
- Los dos tests de regresión fallan con el código anterior (se comprobó sacando la `key` y con el `useEffect`), y el
  panel pasó 10 corridas seguidas.
- `npm run verify` (867 tests, cobertura 96/88,8, mutación 89,3) y 72 E2E en verde.

### BUG-16 · Un E2E de Clientes falla a veces en el CI

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | Pendiente |
| Dueño        | —         |
| Inicio       | —         |
| Tamaño       | S         |
| Depende de   | T-6       |
| Plan         | —         |
| Merge        | —         |
| Horas reales | —         |

**Actual**: `tests/clientes.spec.ts:176` ("Debería desactivar a un cliente, crear uno con DNI identico…") falló en
el CI de `develop` en c67ae43 y 3c28a35, en el intento y en el reintento: después de crear el cliente con el DNI del
desactivado, la búsqueda por DNI no lo encuentra en 15 s. En local nunca falló (todas las corridas de la noche del
2026-10-25 en verde).

**Esperado**: el E2E pasa siempre, o se corrige el defecto de Clientes que muestre.

**Criterios de aceptación**

- [ ] **CA-1** · Se encuentra la causa con el trace y el video de Playwright del CI (los artefactos piden credenciales de GitHub) · Estimación: 30 min · Completado: —

- [ ] **CA-2** · El test o el código de Clientes corregido, con 5 corridas seguidas del CI en verde · Estimación: 15 min · Completado: —

**Preguntas abiertas**

- ¿Podés bajar el artefacto `playwright-report` de una corrida fallida (c67ae43 o 3c28a35) y dejarlo en el repo local,
  sin commitearlo? Sin el trace, la causa no se puede ver.

**Notas**

- 2026-10-27: falló por primera vez en local, en la corrida completa del cierre del Sprint 3 (4 workers): la prueba
  se quedó esperando la grilla (`getByTestId('virtuoso-scroller')`) hasta los 60 s. Corrido solo, `clientes.spec.ts`
  pasó entero (16 casos). Queda en `test-results/` hasta la próxima corrida.

### T-16 · Skill para delegar en subagentes según el costo

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente |
| Inicio       | 2026-10-26 |
| Tamaño       | S         |
| Depende de   | —         |
| Plan         | [`docs/plans/T-16-delegate-task.md`](docs/plans/T-16-delegate-task.md) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como dev quiero que el agente reparta el trabajo entre subagentes baratos y caros según la dificultad,
de forma que las tareas simples no gasten como las difíciles.

**Criterios de aceptación**

- [x] **CA-1** · `delegate-task` con 3 niveles (Haiku/Sonnet/Opus, Opus como techo), cuándo no delegar, escalado único y verificación; la skill no nombra ningún otro modelo · Estimación: 20 min · Completado: 2026-10-26 15:06

- [x] **CA-2** · `skills:sync` y `skills:check` en verde; `AGENTS.md`, `docs/workflow.md` §8 y `docs/initial_prompt.md` la listan entre las skills propias · Estimación: 10 min · Completado: 2026-10-26 15:06

- [x] **CA-3** · Prueba real: una tarea de sólo lectura se delega con `Explore` + `haiku` + `low` y se informa en la tabla subtarea · nivel · resultado · Estimación: 10 min · Completado: 2026-10-26 15:06

**Decisiones del dev** (2026-10-26)

- Vive sólo en este proyecto y es una sola skill, sin agentes propios en `.claude/agents/`.
- Tres niveles: Haiku, Sonnet y Opus. Opus es el techo, también al escalar: los modelos por encima están
  prohibidos, fuera de todo presupuesto.
- Se activa con `/delegate-task` y también sola, cuando el trabajo se puede repartir.

**Notas**

- Prueba de CA-3: "archivos de `src/features` de más de 80 líneas, con un resumen de cada uno". La skill lo mandó a
  nivel 1 (`Explore` + `haiku` + `low`, 3 llamadas, ~24 s). La lista de 21 archivos coincidió con un `wc -l`
  propio; sólo el total que informó estaba mal (22) y se corrigió sin escalar.
- `skills:check`, lint y typecheck en verde. El resto de `npm run verify` en verde: 867 tests, cobertura
  96/88,76, mutación 89,31 y build. `test:int` no corrió: Docker estaba apagado y el dev decidió integrar sin él,
  porque el cambio es sólo texto.

**Ajustes (2026-10-27)**, aprobados por el dev después de revisar la skill:

- Entre Sonnet y Opus, si verificar cuesta, se va directo a `opus` con `effort: medium`: Opus cuesta sólo el doble.
- Los precios llevan la fecha y el aviso de que Haiku sube a 0,50/2,50 cuando un pedido pasa los 100K tokens.
- `Explore` sólo ubica código; leer y resumir archivos va con `general-purpose`.
- El pedido a un subagente que edita prohíbe también los comentarios `shortcut:` que pida un plugin.
- Un detalle chico (lint, una línea) se arregla directo; se escala sólo si el enfoque está mal.

### BUG-19 · Los mensajes dicen "el/la" y "registrado/a"

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente |
| Inicio       | 2026-10-26 |
| Tamaño       | S         |
| Depende de   | T-4       |
| Plan         | [`docs/plans/BUG-19-mensajes-con-articulo.md`](docs/plans/BUG-19-mensajes-con-articulo.md) |
| Merge        | —         |
| Horas reales | —         |

**Actual**: los mensajes del catálogo no concuerdan en género. Una venta que falla dice "Ocurrió un error inesperado
al procesar el/la venta.", lo que no existe dice "El/la tarjeta seleccionado ya no existe." y lo que sale bien dice
"Tarjeta registrado/a exitosamente".

**Esperado**: cada mensaje se lee como una frase normal: "Ocurrió un error inesperado al procesar la venta.", "La
tarjeta ya no existe.", "Se registró la tarjeta".

**Criterios de aceptación**

- [x] **CA-1** · Las plantillas de `src/config/messages.ts` no llevan "el/la" ni "/a": los avisos de éxito usan un verbo ("Se registró…", "Se actualizó…", "Se eliminó…", "Se activó…", "Se desactivó…", "Se reactivó…") y los errores reciben la entidad con su artículo (test de cada plantilla con una entidad femenina y una masculina) · Estimación: 20 min · Completado: 2026-10-26 23:47

- [x] **CA-2** · Todas las acciones y servicios pasan la entidad con su artículo y en minúscula ('la venta', 'el producto'…); las entidades del log de auditoría ('SALE', 'MENU_ITEM'…) no cambian · Estimación: 15 min · Completado: 2026-10-26 23:47

- [x] **CA-3** · Los tests unitarios, de contrato, de componente y E2E y las tablas de errores de `docs/features/` esperan los textos nuevos; `npm run verify` en verde · Estimación: 20 min · Completado: 2026-10-26 23:47

**Notas**

- Apareció al simular una venta en desarrollo. El error en sí no era de código: a la base de desarrollo le faltaban
  las migraciones 0012 a 0016 del Sprint 2, y cobrar escribía columnas que no existían. Se corrigió con
  `npm run db:migrate` (2026-10-26, con el OK del dev); este ítem arregla sólo el texto del mensaje.
- `npm run verify` en verde: 871 tests, cobertura 96/88,76, 83 de integración, mutación 89,31 y build. Los 6 E2E que
  cambiaron, en verde (12 casos).


## Sprint 3 · Aclaraciones del dev

------------------------------------------------------------------------------------------------------------------------

**Objetivo**: lo que el dev pidió al probar el Sprint 2. Alta de productos más simple, con el costo y el precio de venta
en Stock; Stock por categoría y sólo para el administrador; Estadísticas con la forma del panel de referencia e íconos
de lucide; quitar de a uno en el pedido; y tests según el tamaño del cambio.

**Plan del sprint**: [`docs/plans/sprint-3.md`](docs/plans/sprint-3.md). Tiene las decisiones del dev (2026-10-26), las
decisiones provisorias D-1 y D-2, el orden y la trazabilidad de cada línea de `specs.md` a su ítem. Los ítems 14 a 17
son los ajustes que pidió el dev al revisar el sprint (2026-10-27), con sus decisiones R-1 a R-5 en el mismo plan.
El 18 es un arreglo rápido que pidió después.

### Resumen del Sprint 3

| #   | ID                                                                     | Título                                                     | Estado      | Depende de | Estimación       |
| --- | ---------------------------------------------------------------------- | ---------------------------------------------------------- | ----------- | ---------- | ---------------- |
| 0   | [T-17](#t-17--backlog-del-sprint-3-desde-specsmd)                      | Backlog del Sprint 3 desde `specs.md`                      | En revisión | —          | 30 min           |
| 1   | [T-19](#t-19--tests-por-nivel-según-el-tamaño-del-cambio)              | Tests por nivel según el tamaño del cambio                 | En revisión | T-17       | 30 min           |
| 2   | [BUG-18](#bug-18--franja-vacía-arriba-de-cada-página)                  | Franja vacía arriba de cada página                         | En revisión | T-17       | 30 min           |
| 3   | [BUG-17](#bug-17--el-nombre-del-gusto-se-corta-en-alta-de-productos)   | El nombre del gusto se corta en Alta de productos          | En revisión | T-17       | 20 min           |
| 4   | [US-16](#us-16--stock-sólo-para-el-administrador)                      | Stock sólo para el administrador                           | En revisión | T-17       | 45 min           |
| 5   | [US-17](#us-17--alta-pide-grupo-y-nombre-costo-y-precio-en-ingresar-stock) | Alta pide grupo y nombre; costo y precio en Ingresar stock | En revisión | US-16      | 3 h              |
| 6   | [US-18](#us-18--ingresar-stock-primero-la-categoría-después-el-gusto)  | Ingresar stock: primero la categoría, después el gusto     | En revisión | US-17      | 45 min           |
| 7   | [US-19](#us-19--ventas-muestra-sólo-gustos-con-stock)                  | Ventas muestra sólo gustos con stock                       | En revisión | US-17      | 40 min           |
| 8   | [US-22](#us-22--ventas-quitar-de-a-uno-en-el-pedido)                   | Ventas: quitar de a uno en el pedido                       | En revisión | T-17       | 40 min           |
| 9   | [US-20](#us-20--íconos-de-lucide-por-grupo-en-ventas-y-estadísticas)   | Íconos de lucide por grupo en Ventas y Estadísticas        | En revisión | T-17       | 2 h              |
| 10  | [US-21](#us-21--estadísticas-como-el-panel-de-referencia)              | Estadísticas como el panel de referencia                   | En revisión | US-20      | 2 h              |
| 11  | [T-18](#t-18--cierre-del-sprint-3)                                     | Cierre del Sprint 3                                        | En revisión | todos      | 1 h              |
| 12  | [BUG-21](#bug-21--la-carga-inicial-de-datos-falla-si-quedaron-gastos)   | La carga inicial de datos falla si quedaron gastos         | En revisión | US-14      | 15 min           |
| 13  | [BUG-20](#bug-20--el-recargo-de-cuotas-se-cuenta-como-plata-del-local)   | El recargo de cuotas se cuenta como plata del local        | En revisión | US-11      | 1 h 30 min       |
| 14  | [T-20](#t-20--textos-y-estilos-de-la-revisión-del-sprint-3)              | Textos y estilos de la revisión del Sprint 3               | En revisión | T-18       | 30 min           |
| 15  | [US-25](#us-25--proveedor-sin-teléfono-ni-correo-obligatorios)           | Proveedor sin teléfono ni correo obligatorios              | En revisión | T-18       | 30 min           |
| 16  | [US-24](#us-24--ventas-el-pedido-en-un-carrito-desplegable)              | Ventas: el pedido en un carrito desplegable                | En revisión | T-18       | 1 h 30 min       |
| 17  | [US-23](#us-23--precios-de-empanadas-y-ciabattas-en-alta)                | Precios de Empanadas y Ciabattas en Alta                   | En revisión | US-17      | 1 h 30 min       |
| 18  | [BUG-22](#bug-22--los-precios-de-stock-se-leen-mal)                      | Los precios de Stock se leen mal                           | En revisión | US-23      | 15 min           |
|     |                                                                        | **Total del sprint**                                       |             |            | **18 h 40 min**  |

### T-17 · Backlog del Sprint 3 desde `specs.md`

| Campo        | Valor                                              |
| ------------ | -------------------------------------------------- |
| Estado       | En revisión                                        |
| Dueño        | Agente                                             |
| Inicio       | 2026-10-27                                         |
| Tamaño       | S                                                  |
| Depende de   | —                                                  |
| Plan         | [`docs/plans/sprint-3.md`](docs/plans/sprint-3.md) |
| Merge        | —                                                  |
| Horas reales | —                                                  |

**Historia**: Como dev quiero las aclaraciones del Sprint 3 cargadas como ítems, de forma que cada cambio tenga su
criterio, su estimación y su rama.

**Criterios de aceptación**

- [x] **CA-1** · `BACKLOG.md` con el Sprint 3: cada ítem con historia (o actual/esperado), CA medibles con estimación y dependencias; `docs/plans/sprint-3.md` con las decisiones del dev, las provisorias, el orden y la trazabilidad de `specs.md` · Estimación: 25 min · Completado: 2026-10-26 23:52

- [x] **CA-2** · `specs.md` y los 7 wireframes nuevos quedan commiteados tal como los dejó el dev · Estimación: 5 min · Completado: 2026-10-26 23:52

### T-19 · Tests por nivel según el tamaño del cambio

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-26 |
| Tamaño       | S         |
| Depende de   | T-17      |
| Plan         | [`docs/plans/sprint-3.md`](docs/plans/sprint-3.md#1--t-19-tests-por-nivel-según-el-tamaño-del-cambio-s-30-min) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como dev quiero que cada cambio se pruebe en proporción a su tamaño, de forma que un cartel no cueste
tiempo ni tokens como un cambio de base.

**Criterios de aceptación**

- [x] **CA-1** · `AGENTS.md`, `docs/testing.md`, `docs/definition-of-done.md`, `start-task` y `finish-task` definen 3 niveles (texto o estilo: lint, typecheck, tests relacionados y E2E del texto; lógica acotada: + `test:coverage` y `test:int` si tocó un repositorio; profundo: `npm run verify`) y el plan de cada ítem declara el suyo · Estimación: 20 min · Completado: 2026-10-27 00:02

- [x] **CA-2** · `npm run verify` completo queda obligatorio en el cierre de cada sprint, y `AGENTS.md` pide el diff más chico que resuelva el problema; `skills:check` en verde · Estimación: 10 min · Completado: 2026-10-27 00:02

**Notas**

- Pedido del dev al cerrar BUG-19: cambiar un cartel tocó 80 archivos y corrió el `verify` completo.
- Nivel 1 (sólo docs y skills): `skills:check` en verde y lint y typecheck en el hook del commit. El comando de
  tests relacionados se probó con `src/config/messages.ts`: corrió 343 tests de 50 archivos en lugar de los 871.

### BUG-18 · Franja vacía arriba de cada página

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-27 |
| Tamaño       | S         |
| Depende de   | T-17      |
| Plan         | [`docs/plans/sprint-3.md`](docs/plans/sprint-3.md#2--bug-18-franja-vacía-arriba-s-30-min) |
| Merge        | —         |
| Horas reales | —         |

**Actual**: arriba de cada página queda una franja vacía de 64 px (el header que sólo tiene el botón de tema) más un
padding doble. En Estadísticas obliga a scrollear para ver datos (`espacio-inecesario-estadisticas.png`).

**Esperado**: el contenido empieza arriba. El botón de tema sigue a mano y, en móvil, el botón del menú.

**Criterios de aceptación**

- [x] **CA-1** · Desde `xl`, el header no ocupa alto y el botón de tema queda arriba a la derecha; en móvil se ve como hoy · Estimación: 15 min · Completado: 2026-10-27 00:19

- [x] **CA-2** · Ninguna página suma su propio padding al del layout; capturas de Estadísticas, Stock y Ventas sin la franja; E2E de navegación en verde · Estimación: 15 min · Completado: 2026-10-27 00:19

**Notas**

- Desde `xl`, el header sale del flujo (`xl:absolute`) y el botón de tema queda en el margen de arriba a la derecha,
  sin pisar la tarjeta. Medido a 1440 px: la tarjeta de Estadísticas pasa de empezar a 96 px a empezar a 34 px. Por
  debajo de `xl` sigue igual, porque ahí el header lleva el botón del menú.
- Decisión provisoria D-3 (`docs/plans/sprint-3.md`): el margen interno de la tarjeta de cada página no se toca.
- Nivel 1: tests relacionados (`main-layout.test.tsx`) en verde, lint y typecheck en el hook del commit, y
  `navegacion.spec.ts` en verde (4 casos), después del arreglo de BUG-21.

### BUG-17 · El nombre del gusto se corta en Alta de productos

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-27 |
| Tamaño       | S         |
| Depende de   | T-17      |
| Plan         | [`docs/plans/sprint-3.md`](docs/plans/sprint-3.md#3--bug-17-nombre-cortado-en-alta-s-20-min) |
| Merge        | —         |
| Horas reales | —         |

**Actual**: la columna GRUPO ocupa mucho y GUSTO / BEBIDA corta el nombre en ~220 px: "RUCULA Y JAMON CRUDO" se ve
"RUCULA Y …" (`error-visual-1.png`).

**Esperado**: GRUPO angosta, pegada a GUSTO / BEBIDA, y el nombre se lee entero.

**Criterios de aceptación**

- [x] **CA-1** · A 1280 px de ancho, "RUCULA Y JAMON CRUDO" con su etiqueta "En catálogo" se lee entero; GRUPO tiene ancho fijo angosto · Estimación: 20 min · Completado: 2026-10-27 00:30

**Notas**

- GRUPO pasa a ancho fijo angosto (`w-32`), GUSTO / BEBIDA al 36 % y ACCIONES a `w-44`, para que sus 5 botones
  entren. El nombre ya no se corta en una línea: se parte en dos (`line-clamp-2`) y el nombre completo sigue en el
  `title`.
- Medido a 1280 px con la base de desarrollo: "RUCULA Y JAMON CRUDO" con "En catálogo" entra entero en dos líneas.
  Costo, precio y stock quedan más angostos; US-17 los saca de esta grilla (decisión provisoria D-4).
- Nivel 1: tests relacionados (2 archivos, 12 tests) en verde, y lint y typecheck en el hook del commit.

### US-16 · Stock sólo para el administrador

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-27 |
| Tamaño       | S         |
| Depende de   | T-17      |
| Plan         | [`docs/plans/sprint-3.md`](docs/plans/sprint-3.md#4--us-16-stock-sólo-para-el-administrador-s-45-min) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como dueño quiero que sólo el administrador entre a Stock, de forma que el costo y el precio los cargue
siempre quien los conoce.

**Criterios de aceptación**

- [x] **CA-1** · El menú del vendedor no muestra Stock y `/stock` lo redirige como cualquier página sin permiso (test de navegación y E2E) · Estimación: 15 min · Completado: 2026-10-27 00:53

- [x] **CA-2** · Ingresar stock, registrar merma y las lecturas de Stock devuelven `FORBIDDEN` al vendedor (tests de contrato) · Estimación: 20 min · Completado: 2026-10-27 00:53

- [x] **CA-3** · La UI de Stock ya no bifurca por rol y `docs/features/stock/README.md` lo dice · Estimación: 10 min · Completado: 2026-10-27 00:53

**Notas**

- El vendedor ya no tiene Stock en el menú (`src/config/navigation.ts`), y `proxy.ts` lo manda a Ventas/Pedidos
  si entra a `/stock`. `registerStockEntryAction` y `fetchStockEntries` exigen admin, igual que la merma.
- La UI de Stock dejó de bifurcar por rol: siempre muestra costo, proveedor, merma e historial completo. La limpieza
  de la UI la hizo un subagente (Sonnet) y se revisó el diff.
- Nivel 3: `npm run verify` en verde (867 tests, cobertura 95,96/88,54, 83 de integración, mutación 89,22 y build)
  y E2E de stock, navegación y concurrencia en verde (8 casos). El primer `verify` encontró `proxy.test.ts`
  esperando que el vendedor entrara a `/stock`; se corrigió.

### US-17 · Alta pide grupo y nombre; costo y precio en Ingresar stock

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-27 |
| Tamaño       | L         |
| Depende de   | US-16     |
| Plan         | — (plan propio: `docs/plans/US-17-precios-en-stock.md`) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como administrador quiero dar de alta un gusto sólo con su grupo y su nombre, y cargar el costo y el
precio de venta al ingresar stock, de forma que no cargue lo mismo dos veces.

**Criterios de aceptación**

- [x] **CA-1** · "Nuevo gusto o bebida" pide sólo grupo y nombre, y la edición sólo el nombre; salen de Alta las tarjetas de precios del grupo y las aclaraciones largas · Estimación: 30 min · Completado: 2026-10-27 01:21

- [x] **CA-2** · La base acepta un gusto sin costo ni precio (migración con los checks nuevos y test de integración); los datos actuales no cambian · Estimación: 40 min · Completado: 2026-10-27 01:21

- [x] **CA-3** · En el primer ingreso de un gusto, el costo y el precio de venta son obligatorios; después son opcionales y vacío deja el valor actual. En Empanadas y Ciabattas el precio es el del grupo (D-1). Stock, costo y precio se guardan juntos, con concurrencia optimista · Estimación: 1 h · Completado: 2026-10-27 01:21

- [x] **CA-4** · La grilla de Stock marca "Sin precio" o "Sin costo" y el catálogo público no muestra gustos sin precio · Estimación: 20 min · Completado: 2026-10-27 01:21

- [x] **CA-5** · E2E: alta de un gusto, primer ingreso con costo y precio, y venta · Estimación: 30 min · Completado: 2026-10-27 01:21

**Notas**

- Decisión provisoria D-1 (`docs/plans/sprint-3.md`): los precios de Empanadas y Ciabattas se cargan en Ingresar
  stock y editan el precio del grupo.
- Hecho con tres subagentes Sonnet (servidor; UI de Alta; UI de Stock) y revisado. Migración
  `0017_precios-en-stock` (costo nulo y precios nulos permitidos); `stock-entry-plan.ts` decide costo y precio del
  ingreso (`MISSING_COST`, `MISSING_PRICE`, precio del grupo para Empanadas y Ciabattas, D-1). Las tarjetas de
  precio del grupo y su acción de guardar salieron de Alta; la grilla de Alta muestra grupo, gusto, stock y
  acciones (D-4). El catálogo público sólo muestra gustos con precio.
- Nivel 3: `npm run verify` en verde (856 tests, 96 de integración, mutación 89,51 y build) y todos los E2E en
  verde: 72 en la corrida completa más `stock-precios.spec.ts` (alta → primer ingreso con costo y precio → precio en
  la grilla), que se corrigió dos veces (selector de "Grupo" y la grilla virtual de Alta).
- `npm run db:migrate` corrido en la base de desarrollo (autorizado por el dev).

### US-18 · Ingresar stock: primero la categoría, después el gusto

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-27 |
| Tamaño       | S         |
| Depende de   | US-17     |
| Plan         | [`docs/plans/sprint-3.md`](docs/plans/sprint-3.md#6--us-18-ingresar-stock-por-categoría-s-45-min) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como administrador quiero elegir primero la categoría y después el gusto, de forma que no tenga que
recorrer los gustos de todas las categorías (`error-form-stock.png`).

**Criterios de aceptación**

- [x] **CA-1** · "Ingresar stock" tiene un select "Categoría" y otro "Gusto o bebida" que muestra sólo los de esa categoría; sin categoría está deshabilitado y cambiarla limpia el gusto · Estimación: 30 min · Completado: 2026-10-27 03:46

- [x] **CA-2** · Tests de componente y E2E de Stock en verde con los dos selects · Estimación: 15 min · Completado: 2026-10-27 03:46

**Notas**

- "Ingresar stock" tiene dos selects: "Categoría" y "Gusto o bebida", que lista sólo los de esa categoría y está
  deshabilitado sin categoría; cambiar de categoría limpia el gusto. Al abrirlo desde una fila, viene con la
  categoría y el gusto de esa fila. La categoría vive sólo en el formulario: la acción sigue recibiendo el gusto.
- Nivel 1: lint, typecheck, tests relacionados (4 archivos, 18 tests, con `stock-entry-fields.test.tsx` nuevo) y E2E
  de Stock (`stock.spec.ts` y `stock-precios.spec.ts`, 5 casos) en verde. Verificado también en la app.

### US-19 · Ventas muestra sólo gustos con stock

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-27 |
| Tamaño       | S         |
| Depende de   | US-17     |
| Plan         | [`docs/plans/sprint-3.md`](docs/plans/sprint-3.md#7--us-19-ventas-sólo-con-stock-s-40-min) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como vendedor quiero ver en el tablero sólo los gustos que hay, de forma que no ofrezca algo que no
existe todavía.

**Criterios de aceptación**

- [x] **CA-1** · El tablero lista sólo gustos activos con stock mayor a 0; un gusto recién dado de alta o agotado no aparece · Estimación: 25 min · Completado: 2026-10-27 03:52

- [x] **CA-2** · Tests de componente y E2E del tablero en verde · Estimación: 15 min · Completado: 2026-10-27 03:52

**Notas**

- `boardModelOf` (`use-order-board.ts`) lista sólo gustos activos con stock mayor a 0, según el stock del
  servidor. Un gusto recién dado de alta o agotado no aparece en el tablero ni para elegir en las promos. El cobro
  ya rechazaba stock insuficiente.
- Nivel 2: lint, typecheck, `test:coverage` (860 tests) y E2E de tablero, cobro y promo (7 casos) en verde.

### US-22 · Ventas: quitar de a uno en el pedido

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-27 |
| Tamaño       | S         |
| Depende de   | T-17      |
| Plan         | [`docs/plans/sprint-3.md`](docs/plans/sprint-3.md#8--us-22-quitar-de-a-uno-en-el-pedido-s-40-min) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como vendedor quiero quitar de a una unidad en el pedido actual, de forma que si cargué 4 pizzas en vez
de 3 no tenga que borrar todo y empezar de nuevo.

**Criterios de aceptación**

- [x] **CA-1** · Cada línea del pedido tiene un "−" que resta una unidad y recalcula el total; con una sola unidad, quita la línea (D-2) · Estimación: 30 min · Completado: 2026-10-27 03:58

- [x] **CA-2** · Tests del store y del componente del pedido en verde · Estimación: 10 min · Completado: 2026-10-27 03:58

**Notas**

- Decisión provisoria D-2 (`docs/plans/sprint-3.md`): con una sola unidad, el "−" quita la línea.
- Cada línea del pedido tiene un botón "Quitar uno" (ícono −) junto al tacho. Resta una unidad y el importe se
  recalcula; con una sola unidad quita la línea (D-2). Las líneas de promo siguen con su tacho, sin cambios.
- Nivel 2: lint, typecheck, `test:coverage` (862 tests, con un test nuevo del store y uno de componente) y E2E de
  tablero y cobro (6 casos) en verde.

### US-20 · Íconos de lucide por grupo en Ventas y Estadísticas

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-27 |
| Tamaño       | M         |
| Depende de   | T-17      |
| Plan         | — (plan propio: `docs/plans/US-20-iconos-lucide.md`) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como dev quiero íconos de lucide en lugar de emojis en Ventas y Estadísticas, de forma que se vean
nativos.

**Criterios de aceptación**

- [x] **CA-1** · `lucide-react` actualizado; Pizzas usa `Pizza`, Sanguches `Sandwich`, Coca-Cola y Pepsi `CanSoda` y Promos `HandCoins`, definidos en un solo lugar · Estimación: 40 min · Completado: 2026-10-27 04:09

- [x] **CA-2** · Empanadas y Ciabattas usan íconos propios al estilo lucide, redibujados de los PNG del dev, con el color de su grupo · Estimación: 50 min · Completado: 2026-10-27 04:09

- [x] **CA-3** · No queda ningún emoji de grupo en la app; tests de componente, de contraste y E2E del tablero en verde · Estimación: 30 min · Completado: 2026-10-27 04:09

**Notas**

- Revierte US-15 CA-2, que había pasado de lucide a emojis a pedido del dev.
- `lucide-react` pasa a ^1.61.0 (trae `CanSoda`). `GROUP_THEME` lleva `icon` en lugar de `emoji`: Pizzas `Pizza`,
  Sanguches `Sandwich`, Coca-Cola y Pepsi `CanSoda`, Promos `HandCoins`. Empanadas y Ciabattas usan íconos propios
  (`src/components/icons/`, con `createLucideIcon`), redibujados de los PNG del dev: la empanada con su repulgue y
  la ciabatta alargada con tres cortes en el pan. Lo hizo un subagente (Sonnet); los dos íconos propios se
  redibujaron después de verlos en la app, porque la primera versión parecía una nube y una hamburguesa.
- Nivel 2: lint, typecheck, `test:coverage` (864 tests) y E2E de tablero, estadísticas y promo (7 casos) en verde,
  más los tests relacionados después de redibujar los íconos.

### US-21 · Estadísticas como el panel de referencia

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-27 |
| Tamaño       | M         |
| Depende de   | US-20     |
| Plan         | — (plan propio: `docs/plans/US-21-estadisticas-referencia.md`) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como dueño quiero Estadísticas con la forma del panel de referencia, de forma que vea lo importante de
un vistazo (`referencia-de-otro-sistema.png`).

**Criterios de aceptación**

- [x] **CA-1** · Sin la descripción de la jornada ni "Dinero generado por comida"; comidas arriba en filas de 4, 3 y 2 (Empanadas, Pizzas, Sanguches, Ciabattas · Coca-Cola, Pepsi, Promos · Ventas registradas, Ganancia); debajo, los medios de pago · Estimación: 40 min · Completado: 2026-10-27 04:18

- [x] **CA-2** · Comidas, Promos, Ventas registradas y Ganancia llevan borde de color y fondo neutro; "Ganancia" sin aclaración, borde verde e ícono de dinero; "Ventas registradas" borde azul e ícono de maletín; "Total facturado" ya no está · Estimación: 50 min · Completado: 2026-10-27 04:18

- [x] **CA-3** · Medios de pago con fondo de color (Transferencia amarillo, Crédito naranja, Efectivo verde, Débito azul), con contraste AA en claro y oscuro (test); tests de componente y E2E de Estadísticas en verde · Estimación: 30 min · Completado: 2026-10-27 04:18

**Notas**

- Hecho por un subagente (Sonnet) y revisado en la app a 1440 px: comidas arriba en filas de 4 y 3 (con Promos),
  Ventas registradas y Ganancia en la tercera, y los medios de pago abajo con fondo de color. Comidas, Promos,
  Ventas y Ganancia llevan borde de color, fondo neutro y el ícono en un cuadrito teñido. Salen la descripción de la
  jornada, "Dinero generado por comida", "Total facturado" y la aclaración de la ganancia.
- Colores nuevos en `src/app/group-colors.css` (acento por grupo) y `src/app/stat-colors.css`, en claro y oscuro,
  con test de contraste (`stat-colors-contrast.test.ts`: texto AA y bordes 3:1).
- Nivel 2: lint, typecheck, `test:coverage` (884 tests) y E2E de estadísticas y tablero en verde.

### T-18 · Cierre del Sprint 3

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-27 |
| Tamaño       | S         |
| Depende de   | todos     |
| Plan         | [`docs/plans/sprint-3.md`](docs/plans/sprint-3.md#11--t-18-cierre-del-sprint-3-s-1-h) |
| Merge        | `chore(release): sprint 3` en `main`, tag `sprint-3` |
| Horas reales | —         |

**Historia**: Como dev quiero el Sprint 3 verificado completo y en `main`, de forma que la demo muestre lo que se
probó.

**Criterios de aceptación**

- [x] **CA-1** · `npm run verify` completo y todos los E2E en verde sobre `develop` · Estimación: 30 min · Completado: 2026-10-27 04:29

- [x] **CA-2** · README, `docs/architecture.md` y `docs/initial_prompt.md` al día; merge local `develop → main` con el tag `sprint-3` · Estimación: 30 min · Completado: 2026-10-28 10:55

**Notas**

- CA-1: `npm run verify` en verde sobre la rama de T-18 (884 tests, cobertura 95,97/89,38, 96 de integración,
  mutación 89,51 y build) y todos los E2E en verde: 72 en la corrida completa y `concurrencia.spec.ts`, que fallaba
  porque seguía eligiendo el gusto sin la categoría (US-18) y se corrigió acá.
- CA-2: README, `docs/architecture.md` y `docs/initial_prompt.md` al día (lo hizo un subagente Sonnet y se
  revisó). Falta el merge local `develop → main` con el tag `sprint-3`, que el dev pidió dejar para su OK.
- Se corrigieron las horas de cierre de BUG-19, T-17, T-19, BUG-18 y BUG-21: se habían cargado en UTC.
- El resumen del sprint, en lenguaje simple, está al final de `docs/plans/sprint-3.md`.
- Cierre de nuevo tras los ajustes de la revisión (T-20, US-25, US-24 y US-23, 2026-10-27): `npm run verify` en verde
  sobre el código final (mutación 89,88 y build) y 65 E2E en verde. Uno de Clientes falló una vez y pasó al
  repetirlo (BUG-16). El cambio 5 de la revisión ("2 de 4" en la promo) se descartó: el dev vio que no es un bug.
- Antes del merge a `main` (2026-10-28) se repitió todo, porque BUG-22 entró después del último verify: `npm run
  verify` en verde (908 tests, cobertura 96,1/89,18, 96 de integración, mutación 90,08 y build) y los 65 E2E en verde.
- El dev dio el OK al cierre el 2026-10-28, al decidir que el pedido del cliente tras la demo va en un Sprint 4.

### BUG-21 · La carga inicial de datos falla si quedaron gastos

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-27 |
| Tamaño       | S         |
| Depende de   | US-14     |
| Plan         | —         |
| Merge        | —         |
| Horas reales | —         |

**Actual**: `npm run db:seed` borra los usuarios sin borrar antes los gastos, que los referencian. Si una corrida de E2E
(por ejemplo `gastos.spec.ts`) dejó gastos en `db-test`, la siguiente no arranca: "update or delete on table users
violates foreign key constraint expenses_user_id_users_id_fk".

**Esperado**: la carga inicial borra los gastos antes que los usuarios y los E2E corren una vez tras otra.

**Criterios de aceptación**

- [x] **CA-1** · `setup-initial-data.ts` borra `expenses` antes que `users`; `gastos.spec.ts` y después `navegacion.spec.ts` corren en verde dos veces seguidas · Estimación: 15 min · Completado: 2026-10-27 00:22

**Notas**

- Apareció al verificar BUG-18. En el CI no se ve porque cada corrida arranca con la base vacía.
- Nivel 2 (script de datos): la prueba es el E2E repetido. Primera corrida: 6 casos en verde; segunda, con los gastos
  de la primera ya en la base: 4 casos en verde.

### BUG-20 · El recargo de cuotas se cuenta como plata del local

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-27 |
| Tamaño       | M         |
| Depende de   | US-11     |
| Plan         | [`docs/plans/BUG-20-recargo-de-la-tarjeta.md`](docs/plans/BUG-20-recargo-de-la-tarjeta.md) |
| Merge        | —         |
| Horas reales | —         |

**Actual**: por la decisión provisoria D-3 del Sprint 2, un pedido de $10.000 pagado con $4.000 en efectivo y $6.000
con Visa en 3 cuotas al 10 % queda en $10.600, y el recargo suma a lo facturado, al crédito y a la ganancia.

**Esperado** (dev, 2026-10-27): el recargo lo cobra la emisora de la tarjeta. El local ve sólo el precio original: la
venta es de $10.000 y el pago con Visa, de $6.000.

**Criterios de aceptación**

- [x] **CA-1** · El cobro confirma y guarda el total sin el recargo, que queda guardado sólo como dato del pago (tests unit, de componente y de integración) · Estimación: 40 min · Completado: 2026-10-27 00:41

- [x] **CA-2** · Estadísticas: lo facturado, la ganancia, el dinero por comida y el crédito no suman el recargo (test unit) · Estimación: 20 min · Completado: 2026-10-27 00:41

- [x] **CA-3** · El comprobante y el historial muestran cada pago por su monto, sin el recargo; `docs/features/order` y `stats`, y la D-3 del Sprint 2, dicen la regla nueva; `npm run verify` y el E2E de crédito en verde · Estimación: 30 min · Completado: 2026-10-27 00:41

**Notas**

- `checkout.service.ts` guarda el total de los productos con descuento. El recargo sigue en el pago
  (`surcharge_pct`, `surcharge_amount`) como dato. La base no cambia y no se migran ventas (dev: no hay producción).
- Decisión provisoria D-5 (`docs/plans/sprint-3.md`): el cobro y el comprobante no muestran el recargo.
- Nivel 3: `npm run verify` en verde (870 tests, cobertura 95,97/88,64, 83 de integración, mutación 89,22 y build) y
  E2E de crédito, cobro y promo en verde (5 casos). La revisión con `/ponytail-review` sumó un test del comprobante
  con crédito.

### T-20 · Textos y estilos de la revisión del Sprint 3

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-27 |
| Tamaño       | S         |
| Depende de   | T-18      |
| Plan         | [`docs/plans/sprint-3.md`](docs/plans/sprint-3.md#ajustes-de-la-revisión-del-dev-2026-10-27) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como dev quiero los textos y anchos que marqué al revisar el sprint, de forma que Stock hable de
pérdidas, el pedido se lea entero en Ventas/Pedidos y Estadísticas diga qué muestra cada grupo de cuadros.

**Criterios de aceptación**

- [x] **CA-1** · Stock dice "Registrar pérdida" en el botón naranja, en el diálogo y en el mensaje, y "pérdidas" en la descripción (cambio 2, R-2) · Estimación: 10 min · Completado: 2026-10-27 11:31

- [x] **CA-2** · En Ventas/Pedidos las columnas cortas tienen ancho fijo y la columna Pedido usa el resto y muestra el pedido completo (cambio 4, R-4) · Estimación: 10 min · Completado: 2026-10-27 11:31

- [x] **CA-3** · Estadísticas se titula "Resumen de la actividad" y tiene los subtítulos "Venta por categoría" y "Cantidad de ventas y sus ganancias" (cambios 8 y 9) · Estimación: 10 min · Completado: 2026-10-27 11:31

**Notas**

- Cambio 4: a 1440 px la tabla mide 1077 px y las 8 columnas tenían 135 px cada una. Las celdas de esta tabla bajan
  el margen lateral a `px-3!`, y Pedido pasa de 87 px útiles a 185 px. Si el pedido no entra en una línea, sigue en
  la siguiente, sin cortarse.
- Nivel 1: lint, typecheck, `vitest related` (36 tests) y E2E de Estadísticas, Ventas/Pedidos y Stock (6 casos) en
  verde.

### US-25 · Proveedor sin teléfono ni correo obligatorios

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-27 |
| Tamaño       | S         |
| Depende de   | T-18      |
| Plan         | [`docs/plans/sprint-3.md`](docs/plans/sprint-3.md#ajustes-de-la-revisión-del-dev-2026-10-27) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como administrador quiero anotar un proveedor sin su teléfono ni su correo, de forma que pueda cargarlo
aunque todavía no tenga esos datos.

**Criterios de aceptación**

- [x] **CA-1** · El proveedor se guarda con teléfono y correo vacíos; un correo cargado sigue validándose (tests del schema y de contrato) · Estimación: 20 min · Completado: 2026-10-27 11:41

- [x] **CA-2** · El formulario dice "Teléfono" y "Correo electrónico"; E2E de Proveedores en verde · Estimación: 10 min · Completado: 2026-10-27 11:41

**Notas**

- `provider.schema.ts`: el teléfono deja de exigir `min(1)` y el correo acepta vacío o un correo válido (un `refine`
  con `z.email()`, para conservar los mensajes de siempre). La base ya tenía `default('')`: no hay migración.
- E2E: salen los casos que exigían teléfono o correo y entra "crear un proveedor sin teléfono ni correo".
- Nivel 2: lint, typecheck, `test:coverage` (885 tests, cobertura 95,97/89,4) y E2E de Proveedores (15 casos) en
  verde.

### US-24 · Ventas: el pedido en un carrito desplegable

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-27 |
| Tamaño       | M         |
| Depende de   | T-18      |
| Plan         | [`docs/plans/sprint-3.md`](docs/plans/sprint-3.md#ajustes-de-la-revisión-del-dev-2026-10-27) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como vendedor quiero el pedido actual en un panel que se abre desde la derecha, con un ticket que cuenta
lo que agregué, de forma que los grupos de comida ocupen la pantalla y el pedido esté a un toque.

**Criterios de aceptación**

- [x] **CA-1** · Un botón con el ícono de ticket abre el panel desde la derecha con el pedido actual; se cierra con la X, con Escape o tocando afuera (cambio 7, R-5) · Estimación: 50 min · Completado: 2026-10-27 11:49

- [x] **CA-2** · El globito del botón cuenta los productos: una docena suma 1, una promo suma 1; con 0 no se muestra · Estimación: 15 min · Completado: 2026-10-27 11:49

- [x] **CA-3** · El botón Cobrar es verde, con contraste AA (cambio 6) · Estimación: 5 min · Completado: 2026-10-27 11:49

- [x] **CA-4** · Tests de componente y los 7 E2E de Ventas en verde, abriendo el carrito · Estimación: 20 min · Completado: 2026-10-27 11:49

**Notas**

- `order-drawer.tsx`: el botón flotante con `Ticket` y el número, y el panel que entra desde la derecha. Va con
  transición de CSS (`translate-x` y `visibility`) en lugar de `framer-motion`: el panel cerrado queda `inert` y
  `aria-hidden`, así los tests y el lector de pantalla no lo ven. `CurrentOrder` no cambia.
- Decisión provisoria R-5 (`docs/plans/sprint-3.md`): el botón flota abajo a la derecha y Cobrar cierra el carrito.
- El tablero suma `pb-24` para que el botón no tape la última tarjeta.
- Nivel 2: lint, typecheck, tests de componente del carrito, el tablero y el cobro (21), `test:coverage` en el hook
  de pre-push y los 7 E2E de Ventas (11 casos) en verde, que ahora abren el carrito con "Ver pedido". En el
  navegador: a 1440 px el panel mide 612 px; en el celular, todo el ancho y sin scroll horizontal.

### US-23 · Precios de Empanadas y Ciabattas en Alta

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-27 |
| Tamaño       | M         |
| Depende de   | US-17     |
| Plan         | [`docs/plans/sprint-3.md`](docs/plans/sprint-3.md#ajustes-de-la-revisión-del-dev-2026-10-27) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como administrador quiero cargar una sola vez, en Alta de productos, el precio único de las Empanadas
(unidad, 3, 6 y 12) y de las Ciabattas (unidad), de forma que Stock sólo me pida el costo y la cantidad.

**Criterios de aceptación**

- [x] **CA-1** · Alta de productos tiene las tarjetas "Precios de Empanadas" y "Precios de Ciabattas", que sólo el admin guarda y que quedan auditadas (cambio 3) · Estimación: 40 min · Completado: 2026-10-27 12:09

- [x] **CA-2** · Ingresar stock de una empanada o una ciabatta no pide precio y el servidor rechaza un precio para esos grupos (R-3) · Estimación: 25 min · Completado: 2026-10-27 12:09

- [x] **CA-3** · La columna "Precio de venta" de Stock muestra los precios reales, también los del grupo (cambio 1, R-1) · Estimación: 10 min · Completado: 2026-10-27 12:09

- [x] **CA-4** · `npm run verify` y los E2E de Stock, cobro y tablero en verde · Estimación: 15 min · Completado: 2026-10-27 12:09

**Notas**

- Vuelven la acción `save-menu-group-prices.ts`, `menuGroupPricesSchema`, el `save` auditado del servicio, la tarjeta
  `group-price-card.tsx` y sus tests, tal como estaban antes de US-17 (`16b4cd2`). La tarjeta queda con textos
  mínimos: "Precios de Empanadas", "Sin precio" y "Guardar".
- Stock deja de tocar el precio del grupo: `planEntry` es sincrónico, rechaza un precio para Empanadas o Ciabattas
  (`VALIDATION`) y ya no exige que el grupo tenga precio (decisión provisoria R-3). Salen `groupPrices` del
  `StockScope` y de su fake, y `groupPriceRow`. El formulario no muestra ni manda esos precios.
- `priceSummary(group, prices)` deja de decir "Igual para todas las …": la columna de Stock muestra los precios del
  grupo (decisión provisoria R-1).
- Nivel 3: `npm run verify` en verde (mutación 89,88 y build) y E2E de Stock, precios, cobro y tablero (10 casos),
  con uno nuevo: el precio de Ciabattas se guarda en Alta y Stock lo muestra sin pedirlo.

### BUG-22 · Los precios de Stock se leen mal

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-27 |
| Tamaño       | XS        |
| Depende de   | US-23     |
| Plan         | [`docs/plans/sprint-3.md`](docs/plans/sprint-3.md#ajustes-de-la-revisión-del-dev-2026-10-27) |
| Merge        | —         |
| Horas reales | 15 min    |

**Historia**: Como administrador quiero ver en la columna "Precio de venta" de Stock un precio por renglón, de forma
que se lea de un vistazo cuánto sale la unidad, 3, 6 y 12.

**Criterios de aceptación**

- [x] **CA-1** · Cada precio de la columna "Precio de venta" va en su propio renglón, sin cortarse ("1 unidad: $2.000", abajo "3 unidades: $8.000", etc.) · Estimación: 15 min · Completado: 2026-10-27 15:39

**Notas**

- Antes la columna unía los precios con " · " en un solo texto, y al no entrar en el ancho el corte caía en la mitad
  de un precio. Ahora es una lista con un renglón por precio (`whitespace-nowrap`). Sale `priceSummary`, que ya no
  usaba nadie.
- Nivel 1: lint, typecheck, `vitest related` (40 tests) y E2E de Stock y precios (4 casos) en verde, y mirado en el
  navegador a 1440 px.


## Sprint 4 · Pedido del cliente tras la demo

------------------------------------------------------------------------------------------------------------------------

**Objetivo**: lo que pidió el cliente después de ver la demo del Sprint 3. Todos los precios en Stock; el stock de
pizzas y ciabattas pasa a ser de prepizzas y panes; gastos con su proveedor; clientes con sólo el nombre obligatorio;
títulos y letras más fáciles de leer; y, por pedido del dev, que el vendedor
vea el stock sin costos. Al revisarlo, el dev sumó arreglos (BUG-23, BUG-24, BUG-25, US-32 a US-35) antes del cierre.

**Plan del sprint**: [`docs/plans/sprint-4.md`](docs/plans/sprint-4.md). Tiene las decisiones del dev (2026-10-28),
las decisiones provisorias D-1 a D-11, el orden y la trazabilidad de cada punto del pedido en `specs.md` a su ítem.

### Resumen del Sprint 4

| #   | ID                                                                              | Título                                                  | Estado      | Depende de | Estimación      |
| --- | ------------------------------------------------------------------------------- | ------------------------------------------------------- | ----------- | ---------- | --------------- |
| 0   | [T-21](#t-21--backlog-del-sprint-4-desde-el-pedido-del-cliente)                 | Backlog del Sprint 4 desde el pedido del cliente        | En revisión | T-18       | 30 min          |
| 1   | [US-26](#us-26--clientes-sólo-el-nombre-es-obligatorio)                         | Clientes: sólo el nombre es obligatorio                 | En revisión | T-21       | 1 h             |
| 2   | [US-30](#us-30--títulos-más-grandes-y-letras-con-más-contraste)                 | Títulos más grandes y letras con más contraste          | En revisión | T-21       | 1 h 30 min      |
| 3   | [US-27](#us-27--gastos-el-proveedor-de-la-factura)                              | Gastos: el proveedor de la factura                      | En revisión | T-21       | 1 h 30 min      |
| 4   | [US-28](#us-28--todos-los-precios-en-stock)                                     | Todos los precios en Stock                              | En revisión | T-21       | 3 h             |
| 5   | [US-29](#us-29--prepizzas-y-panes-de-ciabatta)                                  | Prepizzas y panes de ciabatta                           | En revisión | US-28      | 5 h 30 min      |
| 6   | [US-31](#us-31--el-vendedor-ve-el-stock-sin-costos)                             | El vendedor ve el stock, sin costos                     | En revisión | US-29      | 1 h 30 min      |
| 7   | [BUG-23](#bug-23--stock-prepizza-y-pan-de-ciabatta-como-categorías)             | Stock: Prepizza y Pan de ciabatta como categorías       | En revisión | US-31      | 1 h 30 min      |
| 8   | [BUG-24](#bug-24--la-grilla-tiembla-al-arrastrar-el-scroll-hasta-el-fondo)      | La grilla tiembla al arrastrar el scroll hasta el fondo | En revisión | BUG-23     | 45 min          |
| 9   | [US-33](#us-33--gastos-filtro-desde-y-hasta-con-el-mes-por-defecto)             | Gastos: filtro desde y hasta, con el mes por defecto    | En revisión | US-27      | 1 h             |
| 10  | [US-32](#us-32--estadísticas-desde-y-hasta)                                     | Estadísticas: desde y hasta                             | En revisión | US-21      | 2 h             |
| 11  | [BUG-25](#bug-25--stock-costo-y-precio-de-pizzas-y-ciabattas-desde-ingresar-stock) | Stock: costo y precio de pizzas y ciabattas desde "Ingresar stock" | En revisión | BUG-23 | 1 h |
| 12  | [US-34](#us-34--stock-ordenar-por-cantidad)                                     | Stock: ordenar por cantidad                             | En revisión | BUG-23     | 45 min          |
| 13  | [US-35](#us-35--ventas-aviso-al-agregar-gustos-por-precio-y-buscador)           | Ventas: aviso al agregar, gustos por precio y buscador  | En revisión | US-5       | 1 h 5 min       |
| 14  | [T-22](#t-22--cierre-del-sprint-4)                                              | Cierre del Sprint 4                                     | En revisión | todos      | 1 h             |
|     |                                                                                 | **Total del sprint**                                    |             |            | **23 h 35 min** |

### T-21 · Backlog del Sprint 4 desde el pedido del cliente

| Campo        | Valor                                              |
| ------------ | -------------------------------------------------- |
| Estado       | En revisión                                        |
| Dueño        | Agente                                             |
| Inicio       | 2026-10-28                                         |
| Tamaño       | S                                                  |
| Depende de   | T-18                                               |
| Plan         | [`docs/plans/sprint-4.md`](docs/plans/sprint-4.md) |
| Merge        | —                                                  |
| Horas reales | —                                                  |

**Historia**: Como dev quiero el pedido del cliente tras la demo cargado como ítems, de forma que cada cambio tenga
su criterio, su estimación y su rama.

**Criterios de aceptación**

- [ ] **CA-1** · `BACKLOG.md` con el Sprint 4: cada ítem con historia, CA medibles con estimación, dependencias y nivel de tests; `docs/plans/sprint-4.md` con las decisiones del dev, las provisorias, el orden y la trazabilidad de `specs.md` · Estimación: 25 min · Completado: 2026-10-28 11:00

- [ ] **CA-2** · `specs.md` con el pedido del cliente, textual, tal como lo pasó el dev · Estimación: 5 min · Completado: 2026-10-28 11:00

### US-26 · Clientes: sólo el nombre es obligatorio

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-28 |
| Tamaño       | S         |
| Depende de   | T-21      |
| Plan         | [`docs/plans/sprint-4.md`](docs/plans/sprint-4.md#1--us-26-clientes-con-sólo-el-nombre-s-1-h) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como vendedor quiero dar de alta un cliente con sólo su nombre, de forma que no tenga que pedirle
teléfono, correo ni DNI.

**Criterios de aceptación**

- [x] **CA-1** · El alta y la edición de Clientes guardan un cliente con sólo el nombre (2 a 100 caracteres); teléfono, correo y DNI son opcionales y, si se cargan, se validan como hoy · Estimación: 20 min · Completado: 2026-10-28 14:47

- [x] **CA-2** · `customers.document_number` admite `null` (migración de `''` a `null`): dos clientes sin DNI se guardan y un DNI repetido sigue dando `DUPLICATE`, con test de integración · Estimación: 30 min · Completado: 2026-10-28 14:47

- [x] **CA-3** · El formulario marca como obligatorio sólo el nombre; E2E del alta con sólo el nombre · Estimación: 10 min · Completado: 2026-10-28 14:47

**Notas**

- Nivel 3: cambia el schema. Hoy el DNI vacío se guarda como `''` y es único, así que dos clientes sin DNI chocarían
  (D-6 del plan del sprint).
- `customer.schema.ts` se reescribió con el molde de Proveedores (`strictObject`, sin `createInsertSchema`) y salió de
  `eslint-legacy.json`. `customer.repository.ts` y `customer-card.tsx` sólo cambiaron un par de líneas y siguen en la
  lista: pasarlos al molde nuevo (servicio, unidad de trabajo y DNI normalizado sin `sql`) es un ítem propio (ADR 0003
  permite que no salgan si la lista no crece).
- Migración `0018_cliente-dni-opcional`: el DNI admite `null` y los `''` que hubiera pasan a `null`. Postgres permite
  varios `null` en una columna `unique`.
- El formulario no marca ningún campo como obligatorio: el único que lo es, el nombre, avisa con su mensaje.
- Tests: 13 unitarios del schema (con fuzz), 3 de integración del repositorio y E2E de Clientes (sólo el nombre, dos
  clientes sin DNI). `npm run verify` en verde: 921 tests, cobertura 96,11/89,2, 99 de integración, mutación 90,08 y
  build. `clientes.spec.ts` dio una vez el timeout de BUG-16 y pasó 2 de 2 al repetirlo.

### US-30 · Títulos más grandes y letras con más contraste

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-28 |
| Tamaño       | M         |
| Depende de   | T-21      |
| Plan         | [`docs/plans/sprint-4.md`](docs/plans/sprint-4.md#2--us-30-títulos-y-contraste-m-1-h-30-min) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como administrador quiero títulos más grandes y letras con más contraste, de forma que lea la
información principal sin esfuerzo, con el tema claro o con el oscuro.

**Criterios de aceptación**

- [x] **CA-1** · El título de cada página (`PageHeader`) pasa de `text-3xl` a `text-4xl` y los títulos de sección suben un escalón · Estimación: 10 min · Completado: 2026-10-28 15:01

- [x] **CA-2** · En el panel de gestión, los grises del texto (también los encabezados de tabla) suben un escalón de contraste: en modo claro, más oscuros; en modo oscuro, más claros. El texto secundario queda en ≥ 7:1 sobre su fondo en los dos temas. El catálogo público no cambia · Estimación: 1 h · Completado: 2026-10-28 15:01

- [x] **CA-3** · Capturas de Ventas, Stock y Estadísticas en los dos temas; los E2E siguen en verde · Estimación: 20 min · Completado: 2026-10-28 15:01

**Notas**

- Nivel 1 (estilo), aunque toca unos 50 componentes: los colores del texto son clases `text-zinc-*` sueltas, no un
  token (D-7 del plan del sprint).
- El cliente vio la demo en modo claro. El pedido es más contraste en los dos temas, no letras oscuras siempre.
- Reemplazo con un script sobre 60 archivos del panel: en claro, cada gris de texto sube dos tonos (`zinc-500` →
  `zinc-700`); en oscuro, baja dos (`zinc-400` → `zinc-200`). Donde una clase tenía un solo gris para los dos temas,
  se le agregó su par oscuro, porque si no el texto oscurecido quedaba ilegible en modo oscuro. Quedan fuera el
  catálogo público (`src/app/home/`, `src/app/product/`, la barra de búsqueda y el selector de tema que comparte) y el
  comprobante, que siempre es blanco porque se imprime.
- Títulos: página `text-4xl`; secciones de Estadísticas `text-base`; "Pedido actual", Auditoría y los diálogos
  `text-xl`. Encabezados de tabla `zinc-800` en claro y `zinc-100` en oscuro.
- Medición en el navegador (sin las transiciones de color), en Stock, Estadísticas y Nueva venta: ningún texto del
  panel queda por debajo de 7:1 en ninguno de los dos temas. El subtítulo de la página pasó de 4,8:1 a 10,4:1 en
  claro. Tests relacionados (141) y los 66 E2E en verde.

### US-27 · Gastos: el proveedor de la factura

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-28 |
| Tamaño       | M         |
| Depende de   | T-21      |
| Plan         | [`docs/plans/sprint-4.md`](docs/plans/sprint-4.md#3--us-27-gastos-con-proveedor-m-1-h-30-min) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como administrador quiero anotar en cada gasto el proveedor que emitió la factura, de forma que sepa a
quién corresponde cada gasto.

**Criterios de aceptación**

- [x] **CA-1** · `expenses.provider_id` con FK a `providers` (migración: los gastos ya cargados quedan sin proveedor) y el `RowSchema` del gasto trae el proveedor con su nombre · Estimación: 30 min · Completado: 2026-10-28 15:27

- [x] **CA-2** · El formulario de gastos pide "Proveedor", obligatorio, con todos los proveedores activos y, al editar, también el del gasto si fue dado de baja; sin proveedor, el alta y la edición dan `VALIDATION` con un mensaje claro · Estimación: 40 min · Completado: 2026-10-28 15:27

- [x] **CA-3** · La grilla de Gastos muestra el proveedor ("—" en los gastos viejos); E2E del alta con proveedor · Estimación: 20 min · Completado: 2026-10-28 15:27

**Notas**

- Nivel 3: cambia el schema. La columna queda opcional en la base por los gastos viejos, y Zod la exige al crear y al
  editar (D-5 del plan del sprint).
- Un proveedor con gastos no se puede borrar (`HAS_RELATIONS`), igual que uno con ingresos de stock (D-10).
- Migración `0019_gasto-con-proveedor`: `provider_id` con FK a `providers` (sin `onDelete`) y su índice. Las lecturas
  hacen `leftJoin` y traen `providerName`; alta y edición releen la fila con el nombre.
- El selector "Proveedor" sale de `fetchProviders` y filtra activos más el del gasto. La búsqueda del panel incluye el
  nombre del proveedor y la auditoría lo guarda en el detalle (`provider`).
- Lo implementó un subagente Sonnet y se revisó. `npm run verify` en verde: 933 tests, cobertura 96,09/89,08, 102 de
  integración, mutación 90,09 y build; E2E de Gastos y Proveedores, 17 de 17.
- Sin E2E: editar un gasto viejo sin proveedor (el selector arranca vacío y pide uno). Lo cubren los tests unitarios.

### US-28 · Todos los precios en Stock

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-28 |
| Tamaño       | M         |
| Depende de   | T-21      |
| Plan         | [`docs/plans/sprint-4.md`](docs/plans/sprint-4.md#4--us-28-todos-los-precios-en-stock-m-3-h) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como administrador quiero cargar en Stock el precio de venta de cada gusto, también el de las empanadas
y las ciabattas, de forma que el día que un gusto se venda a otro precio el sistema ya lo permita.

**Criterios de aceptación**

- [x] **CA-1** · Alta de productos ya no tiene las tarjetas de precios de grupo; salen la acción, el servicio y el schema de `menu_group_prices`, y la tabla se borra con una migración que antes copia sus precios a cada gusto de Empanadas y Ciabattas · Estimación: 40 min · Completado: 2026-10-28 16:06

- [x] **CA-2** · "Ingresar stock" de una empanada pide costo y precios de 1, 3, 6 y 12 del gusto, como Sanguches; el de una ciabatta, costo y precio de unidad, como Pizzas · Estimación: 35 min · Completado: 2026-10-28 16:06

- [x] **CA-3** · Ventas, el cobro y el catálogo usan el precio de cada gusto: una docena surtida de empanadas se cobra con la regla de Sanguches (Σ unidades del gusto ÷ 12 × precio de la docena del gusto), y con todos los gustos al mismo precio da exactamente el precio de la docena; con tests de dominio, contrato e integración · Estimación: 35 min · Completado: 2026-10-28 16:06

- [x] **CA-4** · La columna "Precio de venta" de Stock muestra los precios del gusto, uno por renglón (como dejó BUG-22) · Estimación: 10 min · Completado: 2026-10-28 16:06

- [x] **CA-5** · Cada gusto tiene en Stock "Costo y precio", sin cantidad ("Ingresar stock" sigue aceptando precios opcionales), con una casilla que copia el precio a todos los gustos del grupo en la misma transacción; tests de servicio, contrato e integración y un E2E del aumento de la docena · Estimación: 1 h · Completado: 2026-10-28 16:06

**Notas**

- Revierte US-23 y además pasa Empanadas y Ciabattas a precio por gusto (D-4 del plan del sprint). No se usa
  `git revert` de `e78bd12` porque la columna de BUG-22 se queda.
- Nivel 3: cambia el schema y la regla de precios del cobro.
- Las ciabattas cargan su precio con la cantidad sólo hasta US-29, que lo pasa al formulario sin cantidad.

- Migración `0020_precios-por-gusto`: cambia el check de precios, copia a cada gusto el precio de grupo que hubiera
  (en la base real, Empanadas y Ciabattas conservan sus precios) y borra `menu_group_prices`. La prueba un test de
  integración que recrea la tabla dentro de una transacción con ROLLBACK y corre el SQL de la migración con el cliente
  `pg`: es la única forma de ejecutar el archivo, y es una excepción a "sin SQL plano" limitada a ese test.
- "Costo y precio" (`set-stock-pricing.ts` y `stock-pricing.ts`): el costo es obligatorio y viene precargado; la
  casilla copia sólo los precios a todos los gustos del grupo, también a los desactivados, en la misma transacción.
  Auditoría `ACTUALIZAR` · `MENU_ITEM` con `appliedTo`. Botón con el ícono `Tags` en cada fila de Stock.
- Ventas: si todos los gustos de una presentación valen lo mismo, el botón muestra ese precio; si no, "desde $X". Sale
  el aviso "Falta cargar el precio del grupo".
- `tests/historial-ventas.spec.ts` pasó a vender ½ docena: el E2E nuevo del aumento cambia la docena de todas las
  empanadas, y los E2E corren en paralelo.
- Lo implementó un subagente Opus y se revisó. `npm run verify` en verde: 928 tests, cobertura 95,95/89,32, 102 de
  integración, mutación 90,25 y build; 67 E2E en verde.
- Docs que nombran el precio de grupo y se actualizan en T-22: `docs/architecture.md`, `docs/initial_prompt.md` y el
  ADR 0005 (queda reemplazado en parte por US-28).
- La base local de desarrollo necesita `npm run db:migrate` (0018 a 0020) antes de levantar la app.

**Preguntas abiertas**

- Para el cliente, cuando los gustos de empanada tengan precios distintos: ¿cómo se cobra una docena surtida?
  ¿Proporcional a cada gusto (la regla de hoy), al precio del gusto más caro u otra? Hasta que lo pacte, rige la
  proporcional, que con precios iguales da el precio de la docena (D-4 del plan del sprint).

### US-29 · Prepizzas y panes de ciabatta

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-28 |
| Tamaño       | L         |
| Depende de   | US-28     |
| Plan         | [`docs/plans/US-29-prepizzas-y-panes.md`](docs/plans/US-29-prepizzas-y-panes.md) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como administrador quiero contar sólo las prepizzas y los panes de ciabatta, y que cada pizza o
ciabatta vendida descuente uno, de forma que el stock muestre lo que el local guarda de verdad.

**Criterios de aceptación**

- [x] **CA-1** · El sistema trae dos bases fijas, "Prepizza" y "Pan de ciabatta", con stock entero ≥ 0, `version` y sin costo; no se pueden borrar, renombrar ni vender solas. La migración las crea en 0 y deja en 0 el stock de los gustos de pizza y de ciabatta · Estimación: 1 h 30 min · Completado: 2026-10-28 17:02

- [x] **CA-2** · En Stock, la base es la primera fila de su grupo, con su contador, "Ingresar stock" (sólo cantidad y proveedor opcional) y "Registrar pérdida"; los gustos de pizza y ciabatta muestran costo y precio, sin stock, y usan "Costo y precio" de US-28 · Estimación: 1 h · Completado: 2026-10-28 17:02

- [x] **CA-3** · Cobrar una pizza de 1 o 2 sabores descuenta 1 prepizza, y una ciabatta, 1 pan; el costo congelado es el del gusto (½ + ½ en la mitad y mitad); sin bases suficientes, el cobro da `INSUFFICIENT_STOCK` con un mensaje que nombra la base · Estimación: 1 h 30 min · Completado: 2026-10-28 17:02

- [x] **CA-4** · Anular una venta devuelve las bases que consumió; la pérdida de una base baja el contador y no resta de la ganancia · Estimación: 45 min · Completado: 2026-10-28 17:02

- [x] **CA-5** · Ventas muestra los gustos de pizza (o de ciabatta) con precio sólo si queda al menos una base; E2E de punta a punta: se ingresan 2 prepizzas, se vende una mitad y mitad y una muzzarella, el contador queda en 0 y los gustos de pizza desaparecen de Ventas · Estimación: 45 min · Completado: 2026-10-28 17:02

**Notas**

- Plan propio y nivel 3: cambia el modelo de stock, el cobro, la anulación y las pérdidas.
- Decisiones del dev y provisorias D-1 a D-3, D-8, D-9 y D-11 en el plan del sprint.
- Modelo: las bases son filas de `menu_items` con `is_base` (índice único parcial "una base por grupo" y check: sin
  costo, sin precios, stock entero y sólo en Pizzas y Ciabattas). La migración `0021_prepizzas-y-panes` las crea en 0
  y pone en 0 el stock de los gustos de esos grupos.
- Una línea de pizza consume la suma de las unidades de sus gustos (mitad y mitad: ½ + ½ = 1 prepizza); así, con una
  sola prepizza se puede cargar la segunda mitad. El cobro bloquea primero los gustos y después las bases, y la
  anulación en el mismo orden.
- Otras decisiones del subagente, revisadas:
  - La base no se vende ni suelta ni en promo (`VALIDATION`), y tampoco se puede mostrar en el catálogo.
  - Las pérdidas pasan a ser enteras, porque ya no queda stock con medias unidades.
  - En la grilla, la base tiene sólo "Ingresar stock" y "Registrar pérdida", y los gustos de Pizzas y Ciabattas sólo
    "Costo y precio" (ninguno tiene historial).
  - Sin prepizzas, la tarjeta de Pizzas en Ventas dice "Sin stock de Prepizza".
- En Alta de productos, los gustos de Pizzas y Ciabattas muestran "—" en Stock (grilla y tarjeta mobile).
- E2E: `prepizzas.spec.ts` es el único que vende pizzas, para que nadie más toque el contador; `cobro`,
  `historial-ventas`, `tablero-ventas` y `stock-precios` dejaron de vender pizzas o de ingresar stock de sus gustos.
- Lo implementó un subagente Opus, con el plan propio, y se revisó. `npm run verify` en verde: 961 tests, cobertura
  96,16/90,04, 107 de integración, mutación 90,40 y build; 68 E2E en verde.
- La base local de desarrollo y la de Supabase necesitan las migraciones 0018 a 0021.

### US-31 · El vendedor ve el stock, sin costos

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-28 |
| Tamaño       | M         |
| Depende de   | US-29     |
| Plan         | [`docs/plans/sprint-4.md`](docs/plans/sprint-4.md#6--us-31-el-vendedor-ve-el-stock-sin-costos-m-1-h-30-min) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como vendedor quiero ver cuánto queda de cada gusto en Stock, de forma que sepa qué hay sin preguntarle
al administrador y sin ver lo que le cuesta al local.

**Criterios de aceptación**

- [x] **CA-1** · "Stock" aparece en el menú del vendedor y `/stock` lo deja entrar (`src/config/navigation.ts` y `src/proxy.ts`), con el test de navegación actualizado · Estimación: 15 min · Completado: 2026-10-28 17:27

- [x] **CA-2** · Para el vendedor, el servidor no devuelve el costo: Stock usa `fetchMenuItems`, que ya le manda `unitCost: null` (lo prueba `menu-actions.contract.test.ts`); los precios de venta no se muestran, pero viajan, porque el vendedor ya los ve en Ventas · Estimación: 40 min · Completado: 2026-10-28 17:27

- [x] **CA-3** · El vendedor ve la grilla con Categoría, Gusto y Cantidad (las bases con su contador) y sin botones; "Ingresar stock", "Registrar pérdida", "Costo y precio" y el historial de ingresos le siguen dando `FORBIDDEN`; E2E con el vendedor · Estimación: 35 min · Completado: 2026-10-28 17:27

**Notas**

- Pedido del dev en el chat (2026-10-28). Revierte en parte US-16 ("Stock sólo para el administrador"): el vendedor
  entra, pero sólo para mirar.
- Nivel 3 (seguridad): el costo no se esconde en la tabla, no sale del servidor.
- Va después de US-29 porque la grilla cambia con las bases.
- CA-2 cambió al implementarlo: no hizo falta una lectura nueva. `fetchMenuItems` (la que usa Ventas) ya le saca el
  costo al vendedor en el servidor. Ocultar también el precio en el servidor no protege nada: el vendedor lo ve al
  vender.
- El vendedor ve las columnas Grupo, Gusto / bebida y Stock, sin "Ingresar stock" ni botones por fila. La tarjeta
  mobile (`EntityCard`) ya no muestra el menú "Acciones" cuando no hay acciones.
- Arreglo de paso: la carga inicial de datos (`setup-initial-data.ts`) borraba los proveedores antes que los gastos.
  Desde US-27 los gastos los referencian, así que fallaba si quedaban gastos con proveedor (como en BUG-21). Ahora
  borra primero los gastos.
- `npm run verify` en verde: 961 tests, cobertura 96,12/89,95, 107 de integración, mutación 90,40 y build. E2E: 68
  en verde y uno de Clientes con el timeout de BUG-16, que pasó 2 de 2 al repetirlo.

### BUG-23 · Stock: Prepizza y Pan de ciabatta como categorías

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-28 |
| Tamaño       | S         |
| Depende de   | US-31     |
| Plan         | [`docs/plans/sprint-4.md`](docs/plans/sprint-4.md#revisión-del-dev-2026-10-28) |
| Merge        | —         |
| Horas reales | 1 h       |

**Historia**: Como administrador quiero elegir "Prepizza" o "Pan de ciabatta" como categoría al ingresar stock, de
forma que cargue la cantidad sin elegir además un gusto que siempre es el mismo.

**Criterios de aceptación**

- [x] **CA-1** · En "Ingresar stock", la Categoría ofrece Prepizza y Pan de ciabatta en lugar de Pizzas y Ciabattas; al elegirlas no aparece "Gusto o bebida", y el resto del formulario (cantidad y proveedor) queda igual · Estimación: 45 min · Completado: 2026-10-28 23:53

- [x] **CA-2** · En la grilla, la columna "Categoría" muestra Prepizza y Pan de ciabatta, y "Gusto / bebida" muestra "—" en esas filas; el filtro las ofrece como categorías. Los gustos de pizza y ciabatta siguen sólo para "Costo y precio" (D-12) · Estimación: 30 min · Completado: 2026-10-28 23:53

- [x] **CA-3** · El vendedor ve las prepizzas y los panes como categorías y no ve las filas de gustos de pizza y ciabatta, que no tienen stock (D-12); E2E del ingreso de prepizzas y de la grilla del vendedor · Estimación: 15 min · Completado: 2026-10-28 23:53

**Notas**

- Pedido del dev al revisar el Sprint 4 (2026-10-28): US-29 dejaba la base como un gusto más dentro de su grupo.
- Sólo UI: el servidor ya rechaza ingresos y pérdidas de gustos de pizza y ciabatta. Sin migración.
- Nivel 2.
- `src/features/stock/domain/stock-categories.ts` define las categorías de Stock (`categoryOf`, `hasOwnStock`,
  `STOCKED_CATEGORIES`). La columna "Grupo" pasó a "Categoría"; el filtro se llama "Filtrar Stock", porque "Filtrar
  por categoría" chocaba en los E2E con la etiqueta "Categoría" del formulario.
- Lint, typecheck, 110 tests de Stock y 13 E2E de Stock, prepizzas, navegación, precios y concurrencia en verde;
  mirado en el navegador a 1440 px.

### BUG-24 · La grilla tiembla al arrastrar el scroll hasta el fondo

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-29 |
| Tamaño       | XS        |
| Depende de   | BUG-23    |
| Plan         | [`docs/plans/sprint-4.md`](docs/plans/sprint-4.md#revisión-del-dev-2026-10-28) |
| Merge        | —         |
| Horas reales | 30 min    |

**Historia**: Como administrador quiero arrastrar la barra de scroll de una grilla hasta el fondo sin que tiemble,
de forma que pueda ver las últimas filas.

**Criterios de aceptación**

- [x] **CA-1** · Al arrastrar la barra de la grilla de Stock contra el fondo, la grilla no tiembla y la barra no se traba; medido en el navegador antes y después (`scrollTop` estable), también en Logs y Clientes · Estimación: 45 min · Completado: 2026-10-29 00:03

**Notas**

- Pedido del dev al revisar el Sprint 4 (2026-10-28).
- La grilla es `src/components/ui/virtualized-data-table.tsx` (react-virtuoso), que usan 10 paneles.
- Nivel 2.
- Causa: la grilla suponía filas de 64 px (`fixedItemHeight = 64` por defecto), y las de Stock miden 119 px por la
  lista de precios. Al llegar al fondo, Virtuoso cambiaba las filas dibujadas y el alto total saltaba de 1109 a 944
  px, así que la barra se movía sola. Ahora mide cada fila (sin alto fijo por defecto) y el Scroller ya no tiene
  `scroll-smooth`, que animaba esas correcciones.
- Medido en el navegador a 1440 px: con la barra pegada al fondo, el alto queda en 1109 px en Stock y en 3277 px en
  Logs, y se ve la última fila. Lint, typecheck y 44 E2E de Clientes, Proveedores, Usuarios y Stock en verde.

### US-33 · Gastos: filtro desde y hasta, con el mes por defecto

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-29 |
| Tamaño       | S         |
| Depende de   | US-27     |
| Plan         | [`docs/plans/sprint-4.md`](docs/plans/sprint-4.md#revisión-del-dev-2026-10-28) |
| Merge        | —         |
| Horas reales | 30 min    |

**Historia**: Como administrador quiero filtrar los gastos entre dos fechas, de forma que vea lo que se gastó en un
mes o en varios.

**Criterios de aceptación**

- [x] **CA-1** · Gastos tiene "Desde" y "Hasta", que arrancan en el 1 y el último día del mes en curso (hora de Argentina, D-13); la grilla muestra sólo los gastos con fecha de factura entre las dos, ambas incluidas · Estimación: 45 min · Completado: 2026-10-29 00:07

- [x] **CA-2** · La X limpia el filtro y muestra todos los gastos; tests del mes (febrero bisiesto, diciembre, último día a las 23:30) y E2E de Gastos con la fecha de hoy · Estimación: 15 min · Completado: 2026-10-29 00:07

**Notas**

- Pedido del dev al revisar el Sprint 4 (2026-10-28).
- El filtro es del lado del cliente, como el historial de ventas: `fetchExpenses` ya trae todos los gastos.
- Nivel 2.
- `argentinaMonth` (`src/lib/format-date-time.ts`) da el primer y el último día del mes en Buenos Aires.
  `DateRangePicker` ahora nombra sus campos "Desde" y "Hasta" y no deja elegir un "Hasta" anterior a "Desde"; eso
  también vale en el historial de ventas y en Auditoría.
- El E2E de Gastos carga la factura con la fecha de hoy, para que el filtro del mes no la esconda.
- Lint, typecheck, 282 tests de Gastos, fechas y ventas, y 5 E2E de Gastos e historial en verde.

### US-32 · Estadísticas: desde y hasta

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-29 |
| Tamaño       | M         |
| Depende de   | US-21     |
| Plan         | [`docs/plans/sprint-4.md`](docs/plans/sprint-4.md#revisión-del-dev-2026-10-28) |
| Merge        | —         |
| Horas reales | 45 min    |

**Historia**: Como administrador quiero ver las estadísticas entre dos fechas, de forma que pueda mirar un mes entero
o varios.

**Criterios de aceptación**

- [x] **CA-1** · Estadísticas tiene "Desde" y "Hasta", las dos con la jornada de hoy por defecto; los números suman las ventas y pérdidas desde el inicio de la jornada "Desde" hasta el fin de la jornada "Hasta" (de 7 a 7, D-14) · Estimación: 1 h 15 min · Completado: 2026-10-29 00:13

- [x] **CA-2** · "Hasta" anterior a "Desde" o un rango de más de 366 días da `VALIDATION`; el vendedor sigue con `FORBIDDEN`; tests de contrato y fuzz del rango, y E2E con las dos fechas · Estimación: 45 min · Completado: 2026-10-29 00:13

**Notas**

- Pedido del dev al revisar el Sprint 4 (2026-10-28).
- El repositorio ya filtra por un rango: cambian el schema de la acción, el servicio, el cálculo y la UI.
- Nivel 3: cambia la entrada de una Server Action.
- `fetchWorkdayStats` recibe `{ from, to }` (`workdayPeriodSchema`, `strictObject`) y `periodRange` arma el rango
  para el repositorio, que no cambió. `WorkdayStats.day` pasó a `from` y `to`.
- En la pantalla, un "Desde" posterior a "Hasta" mueve los dos (y al revés). Con más de un día, el cuadro de ventas
  muestra fecha y hora en lugar de sólo la hora, y los textos vacíos dicen "en estas fechas".
- Lint, typecheck, 103 tests de Estadísticas y Gastos, 12 de integración (uno nuevo con un rango de tres jornadas)
  y el E2E de Estadísticas en verde.

### BUG-25 · Stock: costo y precio de pizzas y ciabattas desde "Ingresar stock"

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-29 |
| Tamaño       | S         |
| Depende de   | BUG-23    |
| Plan         | [`docs/plans/sprint-4.md`](docs/plans/sprint-4.md#segunda-revisión-del-dev-2026-10-29) |
| Merge        | —         |
| Horas reales | 45 min    |

**Historia**: Como administrador quiero cargar el costo y el precio de un gusto de pizza o de ciabatta desde
"Ingresar stock", de forma que tenga precio aunque su stock dependa de las prepizzas o los panes.

**Criterios de aceptación**

- [x] **CA-1** · En "Ingresar stock", la Categoría vuelve a ofrecer Pizzas y Ciabattas. Al elegirlas se elige el gusto y se cargan "Costo para el local" y "Precio de venta" (precargados con los actuales), sin cantidad ni proveedor; se guarda con la misma acción que "Costo y precio" · Estimación: 45 min · Completado: 2026-10-29 16:55

- [x] **CA-2** · Prepizza y Pan de ciabatta siguen pidiendo sólo cantidad y proveedor, y la grilla sigue mostrando las bases y los gustos; tests del formulario y E2E de cargar el precio de una pizza · Estimación: 15 min · Completado: 2026-10-29 16:55

**Notas**

- Pedido del dev (2026-10-29): al sacar Pizzas y Ciabattas de "Ingresar stock" (BUG-23) no quedaba a la vista cómo
  ponerles precio. El botón "Costo y precio" de cada fila sigue.
- Sólo UI: el servidor ya guarda costo y precio de un gusto con base (`setStockPricingAction`, US-28).
- Nivel 2.
- En Pizzas y Ciabattas, el selector de gusto no muestra el stock (no tienen) y el botón dice "Guardar". Sin la
  casilla "Aplicar a todos", que sigue en "Costo y precio" de la fila (D-17).
- Lint, typecheck, 113 tests de Stock y 8 E2E de Stock, precios y prepizzas en verde.

### US-34 · Stock: ordenar por cantidad

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-29 |
| Tamaño       | S         |
| Depende de   | BUG-23    |
| Plan         | [`docs/plans/sprint-4.md`](docs/plans/sprint-4.md#segunda-revisión-del-dev-2026-10-29) |
| Merge        | —         |
| Horas reales | 30 min    |

**Historia**: Como administrador quiero ordenar la grilla de Stock por cantidad o ver sólo lo que falta, de forma que
sepa rápido qué hay que reponer.

**Criterios de aceptación**

- [x] **CA-1** · A la izquierda de "Todas las categorías" hay un desplegable con "Orden por categoría" (el de siempre), "Stock creciente", "Stock decreciente", "Solo sin stock" y "Quitar sin stock"; se combina con la categoría y la búsqueda · Estimación: 30 min · Completado: 2026-10-29 17:01

- [x] **CA-2** · Los gustos sin stock propio (pizzas y ciabattas) van al final al ordenar y no cuentan como "sin stock" (D-16); tests del orden y E2E · Estimación: 15 min · Completado: 2026-10-29 17:01

**Notas**

- Pedido del dev (2026-10-29). Lo ven el administrador y el vendedor.
- Nivel 2.
- `src/features/stock/domain/stock-order.ts` (`orderStock`, con test y fuzz) y `ui/stock-filters.tsx`, que junta el
  desplegable "Ordenar Stock" y el filtro de categoría.
- Lint, typecheck, 120 tests de Stock y 9 E2E de Stock, navegación y prepizzas en verde.

### US-35 · Ventas: aviso al agregar, gustos por precio y buscador

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-29 |
| Tamaño       | S         |
| Depende de   | US-5      |
| Plan         | [`docs/plans/sprint-4.md`](docs/plans/sprint-4.md#segunda-revisión-del-dev-2026-10-29) |
| Merge        | —         |
| Horas reales | 1 h 5 min |

**Historia**: Como vendedor quiero ver claro que un gusto se sumó al pedido, y encontrar los gustos por precio o por
nombre, de forma que arme el pedido rápido y sin dudas.

**Criterios de aceptación**

- [x] **CA-1** · Al tocar "Agregar", "Agregar uno" o "Completar" en la lista de gustos aparece arriba un aviso verde, por 2 segundos, que dice "Se agregó <gusto> al pedido" (wireframe `agregar-a-la-lista-de-compras`) · Estimación: 20 min · Completado: 2026-10-29 17:09

- [x] **CA-2** · La lista de gustos va del más barato al más caro según el precio de la presentación (a igual precio, por nombre; sin precio, al final) · Estimación: 10 min · Completado: 2026-10-29 17:09

- [x] **CA-3** · La lista tiene un buscador "Buscar gusto" que no distingue mayúsculas, minúsculas ni acentos, y avisa "Ningún gusto coincide."; tests de dominio con fuzz, de componente y E2E · Estimación: 15 min · Completado: 2026-10-29 17:09

- [x] **CA-4** · El aviso baja suave desde arriba, queda quieto y se desvanece; dura 3 segundos y cada agregado lo vuelve a animar, también con Windows en "menos movimiento" · Estimación: 20 min · Completado: 2026-10-29 19:15

**Notas**

- Pedido del dev (2026-10-29), con el wireframe `docs/wireframes-ventas-gestor/agregar-a-la-lista-de-compras.png`.
- `src/features/order/domain/flavor-list.ts` (`flavorPrice`, que ahora usa también `FlavorRow`, y `visibleFlavors`)
  y `ui/added-toast.tsx` (el aviso va en un portal sobre el modal y no tapa clics).
- No se miró en el navegador: el puerto 3000 lo ocupaba el `npm run dev` del dev. Lo cubren los tests de componente
  y los E2E.
- Lint, typecheck, 229 tests de pedidos y 9 E2E de tablero, cobro, promos y prepizzas en verde.
- CA-4, pedido del dev en la tercera revisión: keyframe `toast-drop` en `src/app/motion.css` (Tailwind v4 genera
  `animate-toast-drop`). El aviso lleva `key` por agregado para que la animación arranque de nuevo. El E2E de
  tablero comprueba `animation-name` en Chromium.
- El Windows del dev tiene apagadas las animaciones (`prefers-reduced-motion: reduce`), y con
  `motion-reduce:animate-none` el aviso no se animaba. Se sacó, porque el dev pidió la animación.
- Nivel 2.

### T-22 · Cierre del Sprint 4

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-28 |
| Tamaño       | S         |
| Depende de   | todos     |
| Plan         | [`docs/plans/sprint-4.md`](docs/plans/sprint-4.md) |
| Merge        | `chore(release): sprint 4` en `main`, tag `sprint-4` |
| Horas reales | —         |

**Historia**: Como dev quiero el Sprint 4 verificado completo y en `main`, de forma que la próxima demo muestre lo que
se probó.

**Criterios de aceptación**

- [x] **CA-1** · `npm run verify` completo y todos los E2E en verde sobre `develop` · Estimación: 30 min · Completado: 2026-10-29 17:19 (la primera corrida fue el 2026-10-28 17:23; se repitió después de cada revisión del dev)

- [ ] **CA-2** · README, `docs/architecture.md` y `docs/initial_prompt.md` al día; con el OK del dev, merge local `develop → main` con el tag `sprint-4` · Estimación: 30 min · Completado: 2026-10-29 19:40

**Notas**

- CA-1: el verify de US-31 corrió sobre el mismo código que quedó en `develop` (`a7745c6`): 961 tests, cobertura
  96,12/89,95, 107 de integración, mutación 90,40 y build. E2E: 68 en verde y el timeout conocido de BUG-16, que pasó
  2 de 2 al repetirlo.
- CA-2: README, `docs/architecture.md`, `docs/initial_prompt.md` y el ADR 0005 (reemplazado en parte por US-28) al
  día; el resumen en lenguaje simple está al final de `docs/plans/sprint-4.md`. Falta el merge local
  `develop → main` con el tag `sprint-4`, que espera el OK del dev.
- Antes de usar `main` contra Supabase, el dev corre las migraciones 0018 a 0021 (quedan 22 en total).
- Después de la revisión del dev (BUG-23, BUG-24, US-32 y US-33), sobre `develop` en `d672fa7`: `npm run verify` en
  verde con 985 tests, cobertura 96,14/89,87, 108 de integración, mutación 90,29 y build; 69 E2E en verde. README,
  `docs/architecture.md`, `docs/initial_prompt.md` y el resumen de `docs/plans/sprint-4.md` al día. Los arreglos de
  la revisión no traen migraciones.
- Después de la segunda revisión (BUG-25, US-34 y US-35), sobre `develop` en `b1023b5`: `npm run verify` en verde
  con 1005 tests, cobertura 96,2/90,21, 108 de integración, mutación 89,79 y build; 71 E2E en verde. Sin migraciones.
- Tercera revisión (US-35 CA-4, el aviso animado), sobre `develop` en `2916cf4`: `npm run verify` en verde con 1006
  tests, cobertura 96,21/90,14, 108 de integración, mutación 89,79 y build; 72 E2E en verde.
- El dev corrió las migraciones en Supabase el 2026-10-29: quedaron 22. Hoy el sistema corre sólo en local.
- El dev dio el OK al merge a `main` el 2026-10-29.

## Sprint 5 · Cierre de la primera entrega

------------------------------------------------------------------------------------------------------------------------

**Objetivo**: lo que pidió el cliente en la reunión del 2026-10-29 para cerrar la primera entrega:

- En el carrito: un "+", los datos del cliente con alta automática, columnas separadas y un panel más ancho con
  slide suave.
- En las promos: un selector de gustos prolijo, con "Quitar uno" y "Siguiente".
- En todo el sistema: datos al día sin tocar "Sincronizar".

**Plan del sprint**: [`docs/plans/sprint-5.md`](docs/plans/sprint-5.md). Tiene las decisiones del dev (2026-10-29), las provisorias P-1 a P-8, el orden y la
trazabilidad de cada punto del pedido en `specs.md` a su ítem.

### Resumen del Sprint 5

| #   | ID | Título | Estado | Depende de | Estimación |
| --- | -- | ------ | ------ | ---------- | ---------- |
| 0   | [T-23](#t-23--backlog-del-sprint-5) | Backlog del Sprint 5 | En revisión | T-22 | 30 min |
| 1   | [BUG-26](#bug-26--carrito-columnas-separadas-más-ancho-y-slide-suave) | Carrito: columnas separadas, más ancho y slide suave | En revisión | T-23 | 45 min |
| 2   | [US-36](#us-36--carrito--para-sumar-uno) | Carrito: "+" para sumar uno | En revisión | BUG-26 | 1 h |
| 3   | [US-39](#us-39--promos-selector-prolijo-quitar-uno-y-siguiente) | Promos: selector prolijo, "Quitar uno" y "Siguiente" | En revisión | T-23 | 2 h |
| 4   | [US-37](#us-37--cliente-en-el-carrito-con-alta-automática) | Cliente en el carrito, con alta automática | En revisión | US-36 | 4 h |
| 5   | [US-38](#us-38--datos-al-día-sin-sincronizar) | Datos al día sin "Sincronizar" | En revisión | T-23 | 2 h 30 min |
| 6   | [BUG-27](#bug-27--selector-los-botones-de-un-gusto-con-nombre-largo-se-desalinean) | Selector: los botones de un gusto con nombre largo se desalinean | En revisión | US-39 | 20 min |
| 7   | [US-40](#us-40--estadísticas-calendarios-a-la-derecha-del-título) | Estadísticas: calendarios a la derecha del título | En revisión | US-32 | 15 min |
| 8   | [US-41](#us-41--estadísticas-fondo-suave-del-color-de-cada-tarjeta) | Estadísticas: fondo suave del color de cada tarjeta | En revisión | US-21 | 15 min |
| 9   | [US-42](#us-42--estadísticas-los-cuadros-de-abajo-scrollean-por-dentro) | Estadísticas: los cuadros de abajo scrollean por dentro | En revisión | US-13 | 15 min |
| 10  | [T-24](#t-24--cierre-del-sprint-5) | Cierre del Sprint 5 | En revisión | todos | 1 h |
|     |    | **Total del sprint** | | | **12 h 50 min** |

### T-23 · Backlog del Sprint 5

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-29 |
| Tamaño       | S         |
| Depende de   | T-22      |
| Plan         | [`docs/plans/sprint-5.md`](docs/plans/sprint-5.md) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como dev quiero el pedido del cliente para cerrar la primera entrega cargado como ítems, de forma que
cada cambio tenga su criterio, su estimación y su rama.

**Criterios de aceptación**

- [x] **CA-1** · `BACKLOG.md` tiene el Sprint 5. Cada ítem lleva historia, CA medibles con estimación, dependencias y nivel de tests. `docs/plans/sprint-5.md` tiene las decisiones del dev, las provisorias, el orden y la trazabilidad de `specs.md` · Estimación: 25 min · Completado: 2026-10-29 23:55

- [x] **CA-2** · `specs.md` tiene el pedido del cliente, textual, tal como lo pasó el dev · Estimación: 5 min · Completado: 2026-10-29 23:45

### BUG-26 · Carrito: columnas separadas, más ancho y slide suave

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-29 |
| Tamaño       | S         |
| Depende de   | T-23      |
| Plan         | [`docs/plans/sprint-5.md`](docs/plans/sprint-5.md) |
| Merge        | —         |
| Horas reales | 35 min |

**Esperado**:

- En el carrito, Cantidad y Unidades se leen como columnas separadas.
- El panel es más ancho, un poco menos de la mitad de la pantalla.
- El panel entra y sale con un slide suave.

**Actual**:

- Cantidad y Unidades quedan pegadas (wireframe `pedido-actual-ventas`). Las celdas tienen sólo 8 px de separación
  y los encabezados, ninguna.
- El panel mide `max-w-xl` y su slide dura 300 ms.

**Criterios de aceptación**

- [x] **CA-1** · Los encabezados y las celdas del carrito tienen separación horizontal. Cantidad, Unidades e Importe van en un solo renglón. Lo cubre un test de componente · Estimación: 20 min · Completado: 2026-10-29 23:59

- [x] **CA-2** · Desde `lg`, el carrito ocupa el 45 % del ancho (P-8). En el celular y la tablet queda como hoy · Estimación: 10 min · Completado: 2026-10-29 23:59

- [x] **CA-3** · El carrito entra hacia la izquierda y sale hacia la derecha con un slide de 450 ms, y el fondo acompaña. Se mide en el navegador · Estimación: 15 min · Completado: 2026-10-29 23:59

**Notas**

- Nivel 1.
- **Causa de fondo del slide**: la regla global `* { transition-property: … }` de `globals.css` no estaba en
  ninguna capa. En Tailwind v4, las utilidades viven en `@layer utilities`, y una regla sin capa les gana siempre,
  así que ningún `transition-*` de la app tenía efecto: el carrito aparecía y desaparecía de golpe. La regla pasó a
  `@layer base` en `src/app/motion.css`, y `globals.css` bajó 6 líneas. Ahora las transiciones de toda la app
  funcionan como dicen sus clases.
- E2E de `tablero-ventas` a 1400 px: el carrito mide 630 px (45 %), `transition-duration` es 0,45 s y los
  encabezados tienen `padding-left` 12,75 px (`px-3` con la fuente de 17 px). Sin el cambio de capa, el test falla
  (0,25 s).
- El navegador integrado mostraba estilos viejos con el panel oculto, así que la medición quedó en el E2E.
- Lint, typecheck, 12 tests de componente del carrito y 8 E2E de tablero en verde.

### US-36 · Carrito: "+" para sumar uno

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-29 |
| Tamaño       | S         |
| Depende de   | BUG-26      |
| Plan         | [`docs/plans/sprint-5.md`](docs/plans/sprint-5.md) |
| Merge        | —         |
| Horas reales | 30 min |

**Historia**: Como vendedor quiero sumar uno a un renglón del carrito, igual que ya puedo restar uno, de forma que no
tenga que volver al tablero para vender una unidad más.

**Criterios de aceptación**

- [x] **CA-1** · Cada renglón común del carrito tiene un "+" ("Sumar uno") al lado del "−" que suma una unidad del mismo renglón. Las promos no lo tienen (P-1) · Estimación: 30 min · Completado: 2026-10-30 00:09

- [x] **CA-2** · El "+" se deshabilita si el stock no alcanza para una unidad más (`availableStock`). Lo cubren tests de store, de componente y E2E · Estimación: 30 min · Completado: 2026-10-30 00:09

**Notas**

- Nivel 2.
- `canAddOne` (`src/features/order/domain/order-usage.ts`) usa `availableStock`: suma lo que pediría una unidad más
  del renglón (una mitad y mitad pide una prepizza entera) y lo compara con lo que queda, contando las promos del
  pedido. El tablero suma `itemOf` a su modelo, y el store, `addOne`.
- Las filas del carrito reciben sus acciones agrupadas (`LineRowActions`), igual que las promos.
- Lint, typecheck, 237 tests de pedidos (con fuzz) y 9 E2E de tablero en verde.

### US-39 · Promos: selector prolijo, "Quitar uno" y "Siguiente"

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-29 |
| Tamaño       | M         |
| Depende de   | T-23      |
| Plan         | [`docs/plans/sprint-5.md`](docs/plans/sprint-5.md) |
| Merge        | —         |
| Horas reales | 1 h 10 min |

**Historia**: Como vendedor quiero armar los gustos de una promo en una ventana prolija, corregir un gusto de más y
pasar al componente siguiente cuando yo quiera, de forma que no me equivoque al armar la promo.

**Criterios de aceptación**

- [x] **CA-1** · El título del selector se lee en tres renglones: nombre de la promo, componente ("Empanadas · 1 docena") y "(1 de 5)" (wireframe `seleccionador-de-componentes-promo`) · Estimación: 30 min · Completado: 2026-10-30 00:20

- [x] **CA-2** · Todos los botones de la lista de gustos quedan en un solo renglón · Estimación: 10 min · Completado: 2026-10-30 00:20

- [x] **CA-3** · A la izquierda de "Agregar uno" hay un "Quitar uno" rojo que resta una unidad de ese gusto. Está deshabilitado si el gusto no tiene unidades, y aparece también en una ½ docena común (P-2). Lo cubren tests de dominio con fuzz y de componente · Estimación: 45 min · Completado: 2026-10-30 00:20

- [x] **CA-4** · El selector ya no avanza solo. "Siguiente" se habilita con el componente completo y lleva al siguiente. En el último dice "Listo" y cierra (D-4). Lo cubren tests de store, de componente y E2E · Estimación: 35 min · Completado: 2026-10-30 00:20

**Notas**

- Nivel 2.
- `removeFlavor` (`order-line.ts`) es la inversa de `addFlavor`; en una pizza de 2 sabores saca la mitad entera.
  `removeFromPromo` (`promo-line.ts`) la aplica a una parte de la promo.
- El store suma `removeFromOpen` (línea abierta o parte abierta de la promo) y `nextPromoPart`, y `addToOpenPromo`
  ya no avanza solo. Las acciones de línea (`removeOne`, `addOne`, `removeFromOpen`) pasaron a
  `store/order-line-actions.ts`, igual que las de promos, para que el store no pase de 40 líneas por función.
- El selector pasó de `max-w-md` a `max-w-lg` para que entren los tres botones en un renglón; en el celular, los
  botones bajan debajo del nombre (`flex-wrap`), cada uno en un renglón.
- Decisiones I-2 e I-3 en `docs/plans/sprint-5.md`.
- Lint, typecheck, 242 tests de pedidos (fuzz de agregar y quitar) y 11 E2E de tablero, promos y prepizzas en verde.

### US-37 · Cliente en el carrito, con alta automática

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-29 |
| Tamaño       | L         |
| Depende de   | US-36      |
| Plan         | [`docs/plans/sprint-5.md`](docs/plans/sprint-5.md) |
| Merge        | —         |
| Horas reales | 1 h 50 min |

**Historia**: Como vendedor quiero anotar el nombre, el teléfono y el domicilio del cliente al armar la venta, y que
se completen solos si ya es cliente, de forma que la grilla de Clientes se arme sola con cada venta.

**Criterios de aceptación**

- [x] **CA-1** · La migración 0022 suma `customers.address` (hasta 150), lleva `sales.buyer_name` a 100 y suma `sales.buyer_phone` y `sales.buyer_address`, opcionales. Lo cubre un test de integración · Estimación: 30 min · Completado: 2026-10-30 00:53

- [x] **CA-2** · El carrito pide Nombre (obligatorio), Teléfono y Domicilio (opcionales). "Cobrar" se deshabilita sin nombre, y el servidor responde `VALIDATION` "Anotá el nombre del cliente" (P-3) · Estimación: 45 min · Completado: 2026-10-30 00:53

- [x] **CA-3** · Al escribir el nombre o el teléfono aparecen hasta 5 clientes activos que coinciden, sin importar mayúsculas ni acentos. Al elegir uno se completan sus datos (D-1, P-4) · Estimación: 1 h · Completado: 2026-10-30 00:53

- [x] **CA-4** · Al cobrar sin elegir un cliente se crea uno nuevo en la misma transacción, con su log. Con un cliente elegido, la venta lo vincula sin cambiar Clientes y guarda los datos tal como se anotaron (D-2). Un cliente desactivado o borrado da `NOT_FOUND` "El cliente ya no existe" (P-5). Lo cubren tests de contrato, de servicio y de integración · Estimación: 1 h 15 min · Completado: 2026-10-30 00:53

- [x] **CA-5** · Clientes muestra y edita el "Domicilio". El comprobante de la venta muestra el teléfono y el domicilio si los tiene (P-6). Lo cubre un E2E · Estimación: 30 min · Completado: 2026-10-30 00:53

**Notas**

- Nivel 3: cambia la entrada de `checkoutAction` y trae migración. La base de Supabase la migra el dev.
- Migración `0022_cliente-en-la-venta`: `customers.address`, `sales.buyer_name` a 100, `sales.buyer_phone` y
  `sales.buyer_address`. La base local quedó con 23 migraciones. **Supabase la corre el dev** (quedan 23).
- `checkoutSchema` cambia `buyerName` por `buyer` (`customerId` o `null`, nombre, teléfono y domicilio), con las
  reglas de `customer.schema.ts`. El paso `customerFor` (`services/checkout-customer.ts`) vincula o crea al cliente
  dentro de la transacción del cobro, con `checkout-customers.repository.ts` (el cliente elegido se lee con
  `FOR SHARE` para que no se borre a mitad del cobro).
- Carrito: `ui/customer-fields.tsx` con las sugerencias de `customer/domain/customer-search.ts`. Clientes suma
  "Domicilio" en la grilla, la tarjeta y el formulario; el comprobante muestra teléfono y domicilio.
- Doc nuevo: `docs/features/customer/README.md`. Decisiones I-4 e I-5 en `docs/plans/sprint-5.md`.
- `npm run verify` en verde: 1032 tests, cobertura 96,34/90,32, 111 de integración, mutación 89,82 y build. E2E:
  `cliente-en-venta` (nuevo), cobro, promo, estadísticas, prepizzas, historial, crédito, compuestas y clientes (25 en
  verde).

### US-38 · Datos al día sin "Sincronizar"

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-29 |
| Tamaño       | M         |
| Depende de   | T-23      |
| Plan         | [`docs/plans/sprint-5.md`](docs/plans/sprint-5.md) |
| Merge        | —         |
| Horas reales | 1 h 30 min |

**Historia**: Como usuario del sistema quiero ver siempre los datos al día al entrar a cada pantalla, de forma que no
tenga que tocar "Sincronizar" todo el tiempo.

**Criterios de aceptación**

- [x] **CA-1** · Cada pantalla trae sus datos al entrar y después de guardar, también lo que cargaron otras computadoras (D-3). Lo cubre un test del hook de carga · Estimación: 1 h · Completado: 2026-10-30 01:33

- [x] **CA-2** · Una venta o una anulación se ven en Estadísticas al entrar, sin sincronizar. Lo cubre un E2E · Estimación: 30 min · Completado: 2026-10-30 01:33

- [x] **CA-3** · No quedan botones "Sincronizar". El error de versión dice "Otro usuario cambió estos datos. Ya se actualizaron; intentá de nuevo" y recarga la lista (P-7) · Estimación: 1 h · Completado: 2026-10-30 01:33

**Notas**

- Nivel 2, con los E2E completos. No suma ISR Writes de Vercel (ver `docs/plans/sprint-5.md`).
- Cambio central: `useFreshDataOnEnter` (`src/hooks/use-fresh-data.ts`), en el layout del panel, invalida todas
  las cachés (`invalidateAllCaches`) cada vez que cambia la ruta. Cada panel ya relee cuando su store queda con
  `isLoaded` en `false`, así que todas las pantallas (también el tablero de Ventas, Stock y Estadísticas) traen datos
  frescos al entrar, incluido lo que cargaron otras computadoras. No usa `revalidatePath` ni `router.refresh()`: no
  suma ISR Writes de Vercel.
- Se quitaron los botones "Sincronizar" de los 10 paneles y el id `btnSincronizar`. Los objetos de página de los E2E
  cambian `sincronizar()` por `recargar()` (recarga la página).
- P-7: el error de versión dice "Otro usuario cambió estos datos. Ya se actualizaron; intentá de nuevo." y la lista
  se relee sola (`useEntityActions` ante cualquier error; Clientes, por `onError` del modal). El de relación borrada
  queda en "Una de las entidades relacionadas ya no existe.", sin pedir sincronizar.
- Docs: `docs/architecture.md`, `docs/initial_prompt.md` y los README de tarjetas, gastos, alta, promos,
  proveedores, estadísticas y stock.
- Lint, typecheck, 1033 tests unitarios y de componente, y los 76 E2E en verde (concurrencia 6 de 6 con
  `--repeat-each=3`).

### BUG-27 · Selector: los botones de un gusto con nombre largo se desalinean

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-30 |
| Tamaño       | XS        |
| Depende de   | US-39     |
| Plan         | Hotfix pedido por el dev el 2026-10-30, sin plan aparte |
| Merge        | —         |
| Horas reales | 25 min |

**Esperado**: en el selector de gustos, los botones de todas las filas quedan en las mismas columnas, sin importar el
largo del nombre.

**Actual**: con "Carne cortada a cuchillo", los tres botones bajan al renglón de abajo y quedan pegados a la
izquierda, desalineados de las otras filas.

**Causa**: la fila usaba `flex-wrap`, y el bloque del nombre ocupaba todo el ancho de su texto. Si el nombre y los
tres botones no entraban en el modal, el grupo de botones saltaba de renglón. No dependía de ser la primera fila,
sino del largo del nombre. Antes de US-39 pasaba lo mismo, pero el que se partía era el texto de "Agregar uno".

**Criterios de aceptación**

- [x] **CA-1** · Desde `sm`, el nombre y los botones van siempre en un renglón: el nombre largo se parte en su columna y los botones no se encogen. En el celular, el nombre va arriba y los botones abajo, en todas las filas por igual. Lo cubre un test de componente con un nombre largo · Estimación: 15 min · Completado: 2026-10-30 08:28

- [x] **CA-2** · En el celular, los botones no se salen del modal: si no entran en un renglón, "Completar" baja al siguiente · Estimación: 5 min · Completado: 2026-10-30 08:29

**Notas**

- Nivel 1.
- Medido en el navegador sobre la base local, con "Carne cortada a cuchillo": a 1024 px, los botones de las cuatro
  filas empiezan en x = 416, 525 y 648; a 375 px, los tres botones quedan dentro de la lista (antes "Completar" se
  salía 44 px, desde US-39).

### US-40 · Estadísticas: calendarios a la derecha del título

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-30 |
| Tamaño       | XS        |
| Depende de   | US-32     |
| Plan         | Hotfix pedido por el dev el 2026-10-30 (wireframe `fecha-inicio-fin.png`), sin plan aparte |
| Merge        | —         |
| Horas reales | 15 min |

**Historia**: Como administrador quiero los calendarios de Estadísticas a la derecha del título, con una aclaración
de cuál es el inicio y cuál el fin, de forma que el resto de la pantalla suba y no dude al elegir las fechas.

**Criterios de aceptación**

- [x] **CA-1** · Los calendarios van en el renglón del título "Resumen de la actividad", a la derecha, y el contenido sube a ese espacio · Estimación: 10 min · Completado: 2026-10-30 08:30

- [x] **CA-2** · Debajo de los calendarios, en letra chica, dice "Fecha de inicio" bajo el izquierdo y "Fecha de fin" bajo el derecho. Lo cubre un test de componente · Estimación: 5 min · Completado: 2026-10-30 08:30

**Notas**

- Nivel 1.
- `PageHeader` acepta `actions`, lo que va a la derecha del título. Las demás pantallas no lo usan y quedan igual.
- En el celular, el título ocupa el ancho y los calendarios quedan uno arriba del otro, como antes. Las aclaraciones
  también se apilan, en el mismo orden.

### US-41 · Estadísticas: fondo suave del color de cada tarjeta

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-30 |
| Tamaño       | XS        |
| Depende de   | US-21     |
| Plan         | Pedido del dev el 2026-10-30, sin plan aparte |
| Merge        | —         |
| Horas reales | 15 min |

**Historia**: Como administrador quiero que cada tarjeta de Estadísticas con marco de color tenga un fondo muy suave
de ese mismo color (Coca-Cola con marco rojo, fondo rojo muy suave), de forma que cada número se asocie de un
vistazo con su categoría.

**Criterios de aceptación**

- [x] **CA-1** · Las tarjetas de cada comida, Promos, Ventas registradas y Ganancia tienen de fondo el color de su marco al 5 % en modo claro y al 10 % en modo oscuro. Lo cubre un test de componente · Estimación: 10 min · Completado: 2026-10-30 10:05

- [x] **CA-2** · Los íconos, los títulos y los montos se leen igual que antes, en claro y en oscuro. Se mira en el navegador · Estimación: 5 min · Completado: 2026-10-30 10:07

**Notas**

- Nivel 1.
- Las tarjetas de medios de pago ya tenían fondo de color, así que quedan igual.
- `GROUP_THEME.outline` pasa a llamarse `kpi`, porque ahora lleva el marco y el fondo. Sólo lo usa Estadísticas.

### US-42 · Estadísticas: los cuadros de abajo scrollean por dentro

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-30 |
| Tamaño       | XS        |
| Depende de   | US-13     |
| Plan         | Pedido del dev el 2026-10-30, sin plan aparte |
| Merge        | —         |
| Horas reales | 25 min |

**Historia**: Como administrador quiero que el cuadro de Ventas de Estadísticas muestre 5 ventas y tenga su propio
scroll, de forma que con más ventas no se estire toda la página.

**Criterios de aceptación**

- [x] **CA-1** · Los cuadros Vendedores y Ventas muestran hasta 5 filas enteras (14 rem); desde la sexta, scrollean por dentro con el encabezado fijo arriba. Se puede scrollear con el teclado. Lo cubre un test de componente con 40 ventas · Estimación: 10 min · Completado: 2026-10-30 11:20

- [x] **CA-2** · En el navegador, con un rango de varios días, la página no se estira por el cuadro de Ventas · Estimación: 5 min · Completado: 2026-10-30 11:22

**Notas**

- Nivel 1.
- El cambio está en `StatsTable`, que comparten los dos cuadros, así que Vendedores se comporta igual.
- El dev pidió el scroll desde 5 ventas (primero el cuadro medía 24 rem, unas 9 filas). Quedó en 14 rem: el encabezado
  y 5 filas miden 13,25 rem más los bordes, así que 5 ventas entran sin barra y la sexta ya scrollea.
- Medido sobre la base local con 13 ventas: el contenido mide 544 px y el cuadro 238 px. Se ven 5 filas enteras, la
  quinta termina a 230,7 px y la sexta a 270 px.

### T-24 · Cierre del Sprint 5

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-30 |
| Tamaño       | S         |
| Depende de   | todos      |
| Plan         | [`docs/plans/sprint-5.md`](docs/plans/sprint-5.md) |
| Merge        | `chore(release): sprint 5` en `main`, tag `sprint-5` |
| Horas reales | —         |

**Historia**: Como dev quiero el Sprint 5 verificado completo y en `main`, de forma que la primera entrega muestre lo
que se probó.

**Criterios de aceptación**

- [x] **CA-1** · `npm run verify` completo y todos los E2E en verde sobre `develop` · Estimación: 30 min · Completado: 2026-10-30 01:45

- [x] **CA-2** · README, `docs/architecture.md` y `docs/initial_prompt.md` al día. Con el OK del dev, merge local `develop → main` con el tag `sprint-5` · Estimación: 30 min · Completado: 2026-10-30 12:30

**Notas**

- CA-1, sobre `develop` en `ad0b673`: `npm run verify` en verde con 1033 tests, cobertura 96,48/90,25, 111 de
  integración, mutación 89,82 y build; los 76 E2E en verde.
- CA-2: README, `docs/architecture.md` (US-38) y `docs/initial_prompt.md` al día; el resumen en lenguaje simple está
  al final de `docs/plans/sprint-5.md`. Falta el merge local `develop → main` con el tag `sprint-5`, que espera el OK
  del dev.
- Antes de usar `main` contra Supabase, el dev corre la migración 0022 (quedan 23).
- Revisión del dev del 2026-10-30: pidió BUG-27, US-40, US-41 y US-42, todos de nivel 1 y sin migraciones. Entraron
  a `develop` con su OK a cada commit.
- Después de la revisión, sobre `develop` en `ce767dd`: `npm run verify` en verde (unit, contrato, fuzz, componentes,
  cobertura, integración, mutación 89,82 y build) y los 76 E2E en verde.
- El dev dio el OK al merge a `main` el 2026-10-30.

## Sprint 6 · Revisión del cliente en producción

------------------------------------------------------------------------------------------------------------------------

**Objetivo**: lo que pidió el dueño del local después de probar el sistema en producción (2026-10-30):

- En el carrito: un botón "Jamón extra" en cada pizza, también en las promos, con su precio cargado en Stock.
- En los grupos: Quilmes en lugar de Pepsi y "Sándwich de miga" en lugar de "Sanguches".
- En Stock: un mínimo opcional con aviso amarillo, editar un ingreso ya cargado y la categoría en un solo renglón.

**Restricción**: el sistema ya está en producción. Las migraciones son sólo aditivas y seguras para Supabase (D-5).

**Plan del sprint**: [`docs/plans/sprint-6.md`](docs/plans/sprint-6.md). Tiene las decisiones del dev (2026-10-30), las
provisorias P-1 a P-10, cómo se cuidan las migraciones, el orden y la trazabilidad de `specs.md`.

### Resumen del Sprint 6

| #   | ID | Título | Estado | Depende de | Estimación |
| --- | -- | ------ | ------ | ---------- | ---------- |
| 0   | [T-25](#t-25--backlog-del-sprint-6) | Backlog del Sprint 6 | En revisión | T-24 | 30 min |
| 1   | [US-44](#us-44--grupos-quilmes-y-sándwich-de-miga) | Grupos: "Quilmes" y "Sándwich de miga" | En revisión | T-25 | 45 min |
| 2   | [BUG-28](#bug-28--stock-la-categoría-en-un-solo-renglón) | Stock: la categoría en un solo renglón | En revisión | US-44 | 20 min |
| 3   | [US-45](#us-45--stock-mínimo-opcional-con-aviso-amarillo) | Stock mínimo opcional con aviso amarillo | En revisión | T-25 | 3 h |
| 4   | [US-46](#us-46--editar-un-ingreso-de-stock) | Editar un ingreso de stock | En revisión | US-45 | 4 h |
| 5   | [US-47](#us-47--jamón-extra-para-pizza) | Jamón extra para pizza | En revisión | US-46 | 5 h |
| 6   | [T-26](#t-26--cierre-del-sprint-6) | Cierre del Sprint 6 | En revisión | todos | 1 h 30 min |
|     |    | **Total del sprint** | | | **15 h 5 min** |

### T-25 · Backlog del Sprint 6

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-30 |
| Tamaño       | S         |
| Depende de   | T-24      |
| Plan         | [`docs/plans/sprint-6.md`](docs/plans/sprint-6.md) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como dev quiero el pedido del cliente tras probar el sistema en producción cargado como ítems, de forma
que cada cambio tenga su criterio, su estimación y su rama.

**Criterios de aceptación**

- [x] **CA-1** · `BACKLOG.md` tiene el Sprint 6. Cada ítem lleva historia, CA medibles con estimación, dependencias y nivel de tests. `docs/plans/sprint-6.md` tiene las decisiones del dev, las provisorias, las reglas de las migraciones, el orden y la trazabilidad de `specs.md` · Estimación: 25 min · Completado: 2026-10-30 21:55

- [x] **CA-2** · `specs.md` tiene el pedido del cliente, textual, tal como lo pasó el dev · Estimación: 5 min · Completado: 2026-10-30 21:55

### US-44 · Grupos: "Quilmes" y "Sándwich de miga"

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-31 |
| Tamaño       | S         |
| Depende de   | T-25      |
| Plan         | [`docs/plans/sprint-6.md`](docs/plans/sprint-6.md) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como dueño del local quiero que el sistema llame "Quilmes" a lo que hoy es Pepsi y "Sándwich de miga"
a los sanguches, de forma que los nombres coincidan con lo que vende el local.

**Criterios de aceptación**

- [x] **CA-1** · En todo el sistema el grupo Pepsi se llama "Quilmes": tablero, Stock, Alta de productos, promos, Estadísticas, historial y comprobante. La base no cambia (P-1). Lo cubren los tests del dominio y los E2E que buscan el grupo · Estimación: 20 min · Completado: 2026-10-31 00:25

- [x] **CA-2** · En todo el sistema el grupo Sanguches se llama "Sándwich de miga". El encabezado del tablero y la columna Grupo de Alta no se desacomodan: se mira en el navegador · Estimación: 25 min · Completado: 2026-10-31 00:25

**Notas**

- Nivel 1: sólo etiquetas. La clave interna `pepsi` queda en la base y en el código (P-1).
- Los gustos que el cliente cargó en producción con "Pepsi" en el nombre los renombra el cliente en Alta de productos.
- Decisiones de la implementación (detalle en `sprint-6.md`): I-1, el seed dice "Quilmes 500 ml" y "Quilmes 1,5 L"; I-2, las ventas ya hechas conservan el nombre viejo en su descripción; I-3, en Alta la columna Grupo pasa a `w-52` sin cortar y la de Stock a `w-28`.

### BUG-28 · Stock: la categoría en un solo renglón

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-31 |
| Tamaño       | S         |
| Depende de   | US-44     |
| Plan         | [`docs/plans/sprint-6.md`](docs/plans/sprint-6.md) |
| Merge        | —         |
| Horas reales | —         |

**Esperado**: en la tabla de Stock, la categoría se lee en un renglón: "Coca-Cola", no "Coca-" arriba y "Cola" abajo.

**Actual**: la tabla reparte el ancho en partes iguales y la columna Categoría no tiene ancho propio ni
`whitespace-nowrap` (`stock-columns.tsx`), así que el navegador corta después del guion.

**Criterios de aceptación**

- [x] **CA-1** · A 1280 px y a 1400 px, la categoría se lee en un renglón ("Coca-Cola", "Sándwich de miga", "Pan de ciabatta") y las otras columnas no se rompen (P-10). Lo cubren un test de componente y una mirada en el navegador · Estimación: 20 min · Completado: 2026-10-31 00:36

**Notas**

- Nivel 1. Va después de US-44 porque "Sándwich de miga" es la categoría más larga.
- I-4 (`sprint-6.md`): también Stock, Precio de venta y Acciones tienen ancho fijo; sin eso, los precios pisaban el costo a 1280 px.

### US-45 · Stock mínimo opcional con aviso amarillo

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-31 |
| Tamaño       | M         |
| Depende de   | T-25      |
| Plan         | [`docs/plans/sprint-6.md`](docs/plans/sprint-6.md) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como administrador quiero anotar, si quiero, el stock mínimo que tolero de cada producto, de forma que
el stock se vea en amarillo cuando baja de ese mínimo y sepa que tengo que reponer.

**Criterios de aceptación**

- [x] **CA-1** · Migración 0023, aditiva: `menu_items.min_stock` (entero, opcional) con su check. El test `additive-migrations.test.ts` falla si una migración desde la 0023 borra, renombra o cambia datos. Un test de integración prueba que los datos de hoy pasan la migración · Estimación: 40 min · Completado: 2026-10-31 01:00

- [x] **CA-2** · "Ingresar stock" tiene el campo opcional "Stock mínimo" en las categorías con cantidad (empanadas, sándwiches, bebidas, prepizzas y panes de ciabatta). Arranca con el mínimo actual del gusto y vacío es "sin mínimo" (P-5). Acepta enteros de 1 a 100.000. Lo cubren tests de schema, service, contrato y componente · Estimación: 1 h 20 min · Completado: 2026-10-31 01:00

- [x] **CA-3** · El stock se ve amarillo cuando es menor al mínimo, rojo sin stock y verde en el resto (P-4), en la tabla y en la tarjeta del celular, también para el vendedor. Lo cubren tests de dominio y de componente y un E2E · Estimación: 1 h · Completado: 2026-10-31 01:00

**Notas**

- Nivel 3: schema y migración.
- I-5 (`sprint-6.md`): el número del stock lleva el título "Mínimo: N" cuando el gusto tiene mínimo, para no depender sólo del color.

### US-46 · Editar un ingreso de stock

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-31 |
| Tamaño       | M         |
| Depende de   | US-45     |
| Plan         | [`docs/plans/sprint-6.md`](docs/plans/sprint-6.md) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como administrador quiero editar un ingreso de stock que ya cargué, con todo precargado, de forma que
pueda corregir una cantidad, un costo o un gusto equivocados, o sumarle el proveedor que me olvidé.

**Criterios de aceptación**

- [x] **CA-1** · Migración 0024, aditiva: `stock_entries.version` con default 1. Un test de integración prueba que los ingresos de hoy pasan la migración · Estimación: 20 min · Completado: 2026-10-31 01:26

- [x] **CA-2** · Cada ingreso del Historial tiene "Editar" (sólo el admin), que abre el formulario con todo precargado: categoría, gusto, cantidad, costo, proveedor, precios de venta y mínimo. Prepizza y Pan de ciabatta también tienen Historial (P-8). Lo cubren tests de componente · Estimación: 1 h 15 min · Completado: 2026-10-31 01:26

- [x] **CA-3** · Guardar actualiza el ingreso y el stock. Si cambia la cantidad, el gusto sube o baja la diferencia; si cambia el gusto, las unidades pasan del viejo al nuevo (D-3). El stock nunca queda negativo (`INSUFFICIENT_STOCK`, P-7). El costo pasa al gusto sólo si es su ingreso más reciente (P-6). Queda en Auditoría. Lo cubren tests de service e integración · Estimación: 1 h 45 min · Completado: 2026-10-31 01:26

- [x] **CA-4** · Si dos personas editan el mismo ingreso a la vez, la segunda recibe `STALE_VERSION`. El vendedor recibe `FORBIDDEN`. Lo cubren tests de contrato y un E2E que edita un ingreso y lo cambia de gusto · Estimación: 40 min · Completado: 2026-10-31 01:26

**Notas**

- Nivel 3: schema, migración y un cambio que cruza capas.
- Las ventas ya hechas no cambian: su costo quedó guardado al vender.
- Decisiones de la implementación (detalle en `sprint-6.md`): I-6, el gusto viejo conserva su costo al mover un ingreso; I-7, el costo pasa al gusto sólo si cambió y es su ingreso más reciente; I-8, la edición no ofrece Pizzas ni Ciabattas; I-9, al cambiar el gusto, los precios del viejo no pasan al nuevo.

### US-47 · Jamón extra para pizza

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-31 |
| Tamaño       | L         |
| Depende de   | US-46     |
| Plan         | [`docs/plans/sprint-6.md`](docs/plans/sprint-6.md) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como vendedor quiero prender "Jamón extra" en una pizza del carrito, de forma que se cobre el jamón que
pidió el cliente sin cargar otra pizza. Como administrador quiero cargar el precio del jamón desde Stock.

**Criterios de aceptación**

- [x] **CA-1** · Migración 0025, aditiva: la tabla nueva `pizza_extras`, sin filas. Un test de integración la prueba · Estimación: 30 min · Completado: 2026-10-31 01:51

- [x] **CA-2** · En "Ingresar stock", la categoría "Jamón extra para pizza" muestra sólo "Precio de venta", con el precio actual, y "Guardar". No aparece en la tabla de Stock ni en Alta de productos. Sólo el admin lo guarda, y queda en Auditoría · Estimación: 1 h 15 min · Completado: 2026-10-31 01:51

- [x] **CA-3** · Cada renglón de pizza del carrito, también las mitad y mitad, tiene el switch "Jamón extra", apagado al entrar. Prendido, suma el precio del jamón a cada pizza del renglón (D-1). Una pizza nueva no se junta con un renglón prendido. Sin precio cargado, el switch está deshabilitado (P-2) · Estimación: 1 h 15 min · Completado: 2026-10-31 01:51

- [x] **CA-4** · Cada pizza de una promo en el carrito tiene su switch, que suma el precio del jamón al de la promo (D-2) · Estimación: 45 min · Completado: 2026-10-31 01:51

- [x] **CA-5** · Al cobrar, el servidor recalcula el jamón. El total, el comprobante y el historial muestran "+ Jamón extra". Estadísticas lo cuentan en Pizzas o en Promos, y en Ganancia sin costo (P-3). Jamón en algo que no es pizza da `VALIDATION`, y sin precio, `MISSING_PRICE`. Lo cubren tests de dominio, contrato e integración y el E2E de prepizzas · Estimación: 1 h 15 min · Completado: 2026-10-31 01:51

**Notas**

- Nivel 3: schema, migración y precios del cobro.
- El jamón no descuenta stock ni tiene costo (P-3).
- Decisiones de la implementación (detalle en `sprint-6.md`): I-10, el precio vive en `pizza_extras` (feature `menu`) y lo lee cualquier usuario con sesión; I-11, la venta guarda el jamón en el precio y la descripción de la línea, sin columna nueva; I-12, si el precio cambia con un carrito abierto, cobra el servidor con el actual.

### T-26 · Cierre del Sprint 6

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-31 |
| Tamaño       | S         |
| Depende de   | todos     |
| Plan         | [`docs/plans/sprint-6.md`](docs/plans/sprint-6.md) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como dev quiero el Sprint 6 verificado completo y en `main`, con las instrucciones para migrar Supabase,
de forma que la versión que use el cliente sea la que se probó.

**Criterios de aceptación**

- [x] **CA-1** · `npm run verify` completo y todos los E2E en verde sobre `develop` · Estimación: 40 min · Completado: 2026-10-31 02:09

- [x] **CA-2** · README, `docs/architecture.md`, `docs/initial_prompt.md` y los docs de `stock`, `order` y `menu` al día. Con el OK del dev, merge local `develop → main` con el tag `sprint-6` · Estimación: 40 min · Completado: 2026-10-31 09:14

- [x] **CA-3** · El dev migra Supabase antes de desplegar y comprueba que quedan 26 migraciones · Estimación: 10 min · Completado: 2026-10-31 09:14

**Notas**

- CA-1: `npm run verify` verde en cada ítem (el último, US-47: 1107 tests unit y de componente, 121 de integración, cobertura 96,4 / 90,2, mutación 89,1 y build) y los 78 E2E en verde sobre `develop` (2026-10-31).
- CA-2: docs al día. El dev dio el OK al merge a `main` con el tag `sprint-6` el 2026-10-31, junto con sus ajustes de la revisión y el CI sin el job E2E, que fallaba al instalar Chromium en `ubuntu-latest` (Ubuntu 26).
- CA-3: el dev migró Supabase el 2026-10-31 y la consulta da 26.

## Sin sprint asignado

------------------------------------------------------------------------------------------------------------------------

Ítems cargados que todavía no entraron a un sprint.

### US-48 · Stock: lápiz de acceso directo para editar el último ingreso

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-31 |
| Tamaño       | XS        |
| Depende de   | US-46     |
| Plan         | Pedido directo del dev (2026-10-31): sólo el lápiz, nada más |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como administrador quiero editar un ingreso desde la fila de Stock, de forma que no tenga que buscar
la edición dentro del Historial.

**Criterios de aceptación**

- [x] **CA-1** · Cada fila con Historial (gustos con stock propio y bases) tiene primero, a la izquierda de las acciones, el lápiz "Editar último ingreso". Abre "Editar ingreso" con el ingreso más reciente del gusto, todo precargado; sin ingresos, abre el Historial vacío. Lo cubren `stock-columns.test.tsx` y `open-last-entry.test.ts`, y se miró en el navegador · Estimación: 20 min · Completado: 2026-10-31 09:55

**Notas**

- Nivel 2. El dev no encontraba la edición de US-46, que está en Historial y después el lápiz de cada ingreso.
- "Ingresar stock" no cambia: sigue cargando unidades nuevas.

### US-49 · Bebidas con bebida, litros y sabor

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-31 |
| Tamaño       | L         |
| Depende de   | US-48     |
| Plan         | [`docs/plans/US-49-bebidas-por-litros.md`](docs/plans/US-49-bebidas-por-litros.md) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como dueño del local quiero cargar cada bebida de Coca-Cola y Quilmes con su bebida, litros y sabor,
de forma que todos los sabores de una misma bebida y litros compartan costo, precio y proveedor y sólo el primero me
los pida.

**Criterios de aceptación**

- [x] **CA-1** · Migración 0026, aditiva: `menu_items.drink_name`, `liters` y `flavor`, nullable, con un check sólo sobre esas columnas. Lo cubren `additive-migrations.test.ts` y un test de integración con los datos de hoy · Estimación: 45 min · Completado: 2026-10-31 13:46

- [x] **CA-2** · Alta de productos, en Coca-Cola y Quilmes, pide Bebida, Litros y Sabor (opcional) y arma el nombre ("Aquarius 1.5 L Manzana"). "Editar" completa esos campos en una bebida vieja · Estimación: 1 h 30 min · Completado: 2026-10-31 13:46

- [x] **CA-3** · En "Ingresar stock", una bebida se elige con Bebida → Litros → Sabor. El primer sabor de una familia pide costo, precio y proveedor; los siguientes los traen precargados y sólo piden la cantidad · Estimación: 2 h 30 min · Completado: 2026-10-31 13:46

- [x] **CA-4** · Costo y precio son de la familia: cargarlos en un ingreso o en "Costo y precio" cambia todos sus sabores. Un sabor que entra a una familia con precio toma el de la familia (P-1). Lo cubren tests de service, contrato e integración y un E2E · Estimación: 2 h 30 min · Completado: 2026-10-31 13:46

**Notas**

- Nivel 3. Supabase pasa a 27 migraciones; la migra el dev antes de desplegar.
- Provisorias P-1 a P-4 en el plan, confirmadas por el dev (P-2 corregida: punto decimal). Decisiones I-1 a I-4 en el plan.

### US-50 · Stock: "Registrar aumento" por porcentaje

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-31 |
| Tamaño       | M         |
| Depende de   | US-49     |
| Plan         | [`docs/plans/US-50-registrar-aumento.md`](docs/plans/US-50-registrar-aumento.md) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como administrador quiero aumentar de una vez, por porcentaje, el costo y el precio de venta de los
productos de una categoría, de forma que no tenga que cambiarlos uno por uno.

**Criterios de aceptación**

- [x] **CA-1** · En Stock, arriba de "Ingresar stock", el botón "Registrar aumento" (sólo el admin) abre un formulario: Categoría, sus productos activos con un tilde cada uno (todos prendidos; en bebidas, una fila por familia) y los porcentajes de costo y de precio de venta. Lo cubren tests de componente · Estimación: 1 h 30 min · Completado: 2026-10-31 15:45

- [x] **CA-2** · "Aplicar aumento" sube costo y precios de lo tildado, al centavo y sin redondeo ($2.750 + 10 % = $3.025). Uno de los porcentajes puede quedar vacío, pero no los dos, y van de más de 0 a 500. Lo nulo queda nulo, y una bebida arrastra su familia. Queda en Auditoría. Lo cubren tests de dominio, service, contrato e integración y un E2E · Estimación: 2 h · Completado: 2026-10-31 15:45

**Notas**

- Nivel 3. Sin migración. Provisorias P-1 y P-2 en el plan.

### BUG-29 · Editar una bebida vieja en Alta abre el formulario en blanco

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-31 |
| Tamaño       | XS        |
| Depende de   | US-49     |
| Plan         | Hotfix pedido por el dev: directo a `develop` y `main` |
| Merge        | —         |
| Horas reales | —         |

**Esperado**: "Editar" en una bebida cargada antes de US-49 abre Bebida, Litros y Sabor precargados.

**Actual**: esas bebidas no tienen los tres campos guardados, así que el formulario abría en blanco.

- [x] **CA-1** · El formulario los toma del nombre: "Aquarius 1,5 L Manzana" da Aquarius, 1.5 L y Manzana; "Coca-Cola 500 ml", 500 ml; sin litros, el nombre entero queda en Bebida. Lo cubre `menu-item-form.test.ts` · Estimación: 15 min · Completado: 2026-10-31 19:27

### US-51 · Hotfix 6.1: litros como texto y el nombre arriba al editar

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | Hecho     |
| Dueño        | Agente    |
| Inicio       | 2026-10-31 |
| Tamaño       | M         |
| Depende de   | US-49, BUG-29 |
| Plan         | [`docs/plans/US-51-litros-como-texto.md`](docs/plans/US-51-litros-como-texto.md) |
| Merge        | squash en `develop`, 2026-10-31 |
| Horas reales | 1 h 30 min |

**Historia**: Como dueño del local quiero escribir los litros de una bebida como texto libre ("500CC", "1 L", "1.5L")
y ver el nombre completo arriba del formulario al editarla, de forma que las bebidas se carguen como las nombra el
proveedor y no tenga que adivinar qué estoy editando.

**Criterios de aceptación**

- [x] **CA-1** · "Editar producto", en Alta de productos, muestra arriba del formulario el nombre completo del producto. Lo cubre `menu-item-form-modal.test.tsx` · Estimación: 20 min · Completado: 2026-10-31 21:36

- [x] **CA-2** · Migración 0027, aditiva: `menu_items.drink_size varchar(10)` y el check de bebidas acepta texto o los litros viejos. Ninguna bebida se rompe. El guard de migraciones acepta recrear un check en la misma migración (DROP + ADD). Lo cubren `additive-migrations.test.ts` y `litros-como-texto.migration.int.test.ts` · Estimación: 45 min · Completado: 2026-10-31 21:36

- [x] **CA-3** · Bebida, Litros o mililitros (1 a 8 caracteres, la coma queda punto) y Sabor; el nombre se arma tal cual ("Aquarius 1.5L"). La familia es grupo + bebida + litros exactos, también en Stock y en "Registrar aumento". Lo cubren tests de dominio, service, contrato y componente · Estimación: 1 h 30 min · Completado: 2026-10-31 21:36

- [x] **CA-4** · Las bebidas de US-49 siguen leyéndose ("1.5 L") y se pasan al texto al editarlas. Los E2E de stock-precios y aumento cargan "1.5L" y "500CC" · Estimación: 30 min · Completado: 2026-10-31 21:36

**Notas**

- Nivel 3. Hotfix de Sprint 6.1 pedido por el dev: no se abre Sprint 7. Supabase quedó en 28 migraciones (la migró el dev el 2026-10-31 21:30, antes de `main`).
- D-5 de `sprint-6.md` (migraciones sólo aditivas) se mantiene: la 0027 sólo agrega una columna y recrea un check.
- `liters` se conserva como legado de lectura; lo nuevo se escribe en `drink_size`.

### US-52 · Búsqueda por palabras en Stock y en "Buscar gusto"

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-11-01 |
| Tamaño       | XS        |
| Depende de   | US-51     |
| Plan         | [`docs/plans/US-52-busqueda-por-palabras.md`](docs/plans/US-52-busqueda-por-palabras.md) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como administrador o vendedor quiero buscar escribiendo palabras sueltas, en cualquier orden, de forma
que "empanada carne" encuentre "Empanada de carne", como en el otro gestor que ya uso.

**Criterios de aceptación**

- [x] **CA-1** · El buscador de Stock muestra los productos cuyo nombre tiene **todas** las palabras escritas, en cualquier orden y con texto en el medio ("empanada carne" encuentra "Empanada de carne"; "carne empanada" también; "empanada pollo" no). Sigue sin distinguir mayúsculas ni acentos. Lo cubren tests unitarios con fuzz (`matches-all-words.test.ts`) y del hook de Stock (`stock-search.test.tsx`) · Estimación: 20 min · Completado: 2026-11-01 13:48

- [x] **CA-2** · "Buscar gusto" de Ventas busca igual ("jamon rucula" encuentra "RUCULA Y JAMÓN CRUDO") y mantiene el orden por precio. Lo cubren tests de dominio con fuzz · Estimación: 15 min · Completado: 2026-11-01 13:48

**Notas**

- Nivel 2. Sin migración. Logs/Auditoría queda como está (decisión del dev, 2026-11-01).

### US-53 · Bebida hasta 30 caracteres

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | Hecho     |
| Dueño        | Agente    |
| Inicio       | 2026-11-01 |
| Tamaño       | XS        |
| Depende de   | US-51     |
| Plan         | — (pedido directo del dev) |
| Merge        | 2026-11-01 |
| Horas reales | 0,3       |

**Historia**: Como administrador quiero escribir hasta 30 caracteres en el campo Bebida, de forma que entren los
nombres largos que usa el cliente.

**Criterios de aceptación**

- [x] **CA-1** · El campo Bebida acepta hasta 30 caracteres y con 31 dice "La bebida no puede superar los 30 caracteres". Sabor sigue en 25 y Litros en 8 (`drink.test.ts`) · Completado: 2026-11-01 23:58

**Notas**

- Migración 0028: `drink_name` pasa a `varchar(30)` y `name` a `varchar(65)` (30 + 8 + 25 + 2 espacios), para que el nombre armado siempre entre. Los gustos de comida siguen validados en 60.
- `additive-migrations.test.ts` ahora deja cambiar el largo de un `varchar` (`SET DATA TYPE varchar(n)`): no reescribe ni borra datos, y achicarlo con datos más largos lo rechaza Postgres. Amplía D-5 con el OK del dev (2026-11-01).
- Supabase tiene que llegar a 29 migraciones antes de `main`.

### US-54 · Bebida hasta 50 caracteres

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | Hecho     |
| Dueño        | Agente    |
| Inicio       | 2026-11-02 |
| Tamaño       | XS        |
| Depende de   | US-53     |
| Plan         | [`docs/plans/US-54-bebida-50.md`](docs/plans/US-54-bebida-50.md) |
| Merge        | `5c27aab` en `develop`, `89809c1` en `main` |
| Horas reales | —         |

**Historia**: Como administrador quiero escribir hasta 50 caracteres en el campo Bebida, de forma que el cliente no
se quede corto con los nombres largos.

**Criterios de aceptación**

- [x] **CA-1** · El campo Bebida acepta hasta 50 caracteres y con 51 dice "La bebida no puede superar los 50 caracteres". Litros sigue en 8 y Sabor en 25. La migración 0029 lleva `drink_name` a `varchar(50)` y `name` a `varchar(85)` (`drink.test.ts`) · Estimación: 20 min · Completado: 2026-11-02 19:48

**Notas**

- Nivel 3 (migración). Supabase tiene que llegar a 30 migraciones antes de `main`.

### US-55 · Bebida fija en las promos

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | Hecho     |
| Dueño        | Agente    |
| Inicio       | 2026-11-02 |
| Tamaño       | M         |
| Depende de   | US-8, US-9 |
| Plan         | [`docs/plans/US-55-bebida-fija-en-promos.md`](docs/plans/US-55-bebida-fija-en-promos.md) |
| Merge        | `a662e3d` en `develop`, `89809c1` en `main` |
| Horas reales | —         |

**Historia**: Como administrador quiero fijar la bebida de una promo al armarla (por ejemplo "Coca-Cola 1.5L"), de
forma que al venderla el vendedor sólo elija la comida.

**Criterios de aceptación**

- [x] **CA-1** · En Promociones, cada producto de Coca-Cola o Quilmes tiene el campo "Bebida", con "Cualquiera" (como hoy) y las bebidas activas del grupo. Se guarda y se ve en la lista ("Coca-Cola 1.5L × 2"). Dos bebidas distintas del mismo grupo van en dos productos · Estimación: 1 h 30 min · Completado: 2026-11-02 19:48

- [x] **CA-2** · Al vender la promo, el producto con bebida fijada ya viene puesto: el vendedor sólo elige la comida y "Siguiente" lo saltea · Estimación: 45 min · Completado: 2026-11-02 19:48

- [x] **CA-3** · Si la bebida fijada no tiene stock o está desactivada, el botón de la promo en Ventas queda deshabilitado con "Sin stock de &lt;bebida&gt;" · Estimación: 20 min · Completado: 2026-11-02 19:48

- [x] **CA-4** · La base garantiza la regla: la bebida fijada existe y es del grupo del producto, sólo se fija en bebidas y no se puede borrar mientras esté en una promo (migración 0030). El cobro rechaza otra bebida en el producto fijado · Estimación: 1 h · Completado: 2026-11-02 19:48

- [x] **CA-5** · El formulario de la promo es más ancho (`max-w-2xl` en lugar de `max-w-md`), para que entren los nombres de grupos y bebidas. Pedido del dev al revisar (2026-11-02) · Estimación: 5 min · Completado: 2026-11-02 20:17

**Notas**

- Nivel 3. Borrar una bebida fijada en una promo da `HAS_RELATIONS`, y "Siguiente" saltea los productos ya completos: decisiones del agente confirmadas por el dev (2026-11-02).
- Supabase tiene que llegar a 31 migraciones antes de `main`.

### US-56 · Ingreso de stock en 0

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | Hecho     |
| Dueño        | Agente    |
| Inicio       | 2026-11-02 |
| Tamaño       | XS        |
| Depende de   | US-46, US-48 |
| Plan         | [`docs/plans/US-56-ingreso-en-cero.md`](docs/plans/US-56-ingreso-en-cero.md) |
| Merge        | `96df027` en `develop`, `89809c1` en `main` |
| Horas reales | —         |

**Historia**: Como administrador quiero poner en 0 un ingreso de stock que cargué por error, de forma que el stock
vuelva a lo que había antes sin inventar una merma.

**Criterios de aceptación**

- [x] **CA-1** · Con el lápiz (o "Editar ingreso" del Historial), un ingreso de 24 se guarda en 0: queda en el Historial con 0 y el stock baja 24. Si ya se vendieron unidades y el stock quedaría negativo, dice "No hay stock suficiente de &lt;producto&gt;." · Estimación: 20 min · Completado: 2026-11-02 20:17

- [x] **CA-2** · "Ingresar stock" también acepta 0; debajo de 0 dice "La cantidad no puede ser negativa". Las mermas siguen pidiendo más de 0 · Estimación: 10 min · Completado: 2026-11-02 20:17

- [x] **CA-3** · Migración 0031: `stock_entries_quantity_check` pasa a `quantity >= 0` · Estimación: 15 min · Completado: 2026-11-02 20:17

**Notas**

- Nivel 3 (migración). Supabase tiene que llegar a 32 migraciones antes de `main`.

### US-57 · La promo fija bebida y litros; el sabor se elige al vender

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-11-02 |
| Tamaño       | S         |
| Depende de   | US-55     |
| Plan         | [`docs/plans/US-57-bebida-fija-por-familia.md`](docs/plans/US-57-bebida-fija-por-familia.md) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como administrador quiero fijar en la promo la bebida y los litros ("Aquarius 1 L") sin el sabor, de
forma que el vendedor elija el sabor al venderla.

**Criterios de aceptación**

- [x] **CA-1** · En Promociones, "Bebida" ofrece una opción por bebida y litros ("Aquarius 1 L"), sin repetir por sabor. La lista de promos la muestra igual ("Aquarius 1 L × 2") · Estimación: 30 min · Completado: 2026-11-02 21:30

- [x] **CA-2** · Al vender, esa parte muestra sólo los productos de la familia para elegir el sabor. Si hay uno solo a la venta (por ejemplo "Sprite 1L", sin sabores), viene puesto y "Siguiente" lo saltea. Si no hay ninguno, la promo queda deshabilitada con "Sin stock de Aquarius 1 L" · Estimación: 45 min · Completado: 2026-11-02 21:30

- [x] **CA-3** · El cobro rechaza (`VALIDATION`) un producto de otra familia en la parte fija. Sin migración: `menu_item_id` apunta a un producto de la familia · Estimación: 30 min · Completado: 2026-11-02 21:30

**Notas**

- Nivel 3. Corrige el alcance de US-55 (pedido del dev, 2026-11-02): fijaba el producto exacto con su sabor.

### US-43 · Sin web pública por ahora: se entra por `/login`

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-10-30 |
| Tamaño       | S         |
| Depende de   | T-24      |
| Plan         | [`docs/plans/US-43-sin-web-publica.md`](docs/plans/US-43-sin-web-publica.md) |
| Merge        | —         |
| Horas reales | 35 min |

**Historia**: Como dev quiero desplegar en Vercel el sistema de gestión con la web pública (el catálogo de `/home` y
`/product`) apagada, y que `/login` sea la entrada, de forma que la rotisería use sólo la gestión hasta que decida
publicar la web, y que prenderla sea cambiar una variable y redesplegar, sin tocar código.

**Contexto** (pedido del dev, 2026-10-30): por ahora la rotisería no va a usar la web. Se propuso apagarla con una
variable de entorno en lugar de sacarla del deploy: las páginas siguen en el build, pero nadie puede entrar. Hoy
`src/proxy.ts` deja públicas `/home`, `/product` y `/api/public`, y manda a `/home` a quien entra sin sesión o con una
sesión inválida. El cierre de sesión ya vuelve a `/login`.

**Criterios de aceptación**

- [x] **CA-1** · Con la web apagada, `/home`, `/product/<id>` y `/api/public` mandan a `/login`. Quien entra sin sesión, también a la raíz del dominio, cae en `/login`, y una sesión inválida también lleva a `/login`. Lo cubren tests del proxy con la web prendida y apagada · Estimación: 40 min · Completado: 2026-10-30 12:45

- [x] **CA-2** · La web está apagada salvo `PUBLIC_CATALOG=true` (D-1 del plan). Prendida, todo queda como hasta el Sprint 5 · Estimación: 10 min · Completado: 2026-10-30 12:45

- [x] **CA-3** · Con la web apagada, guardar cambios del catálogo no regenera `/home` (no gasta ISR Writes de Vercel) · Estimación: 15 min · Completado: 2026-10-30 12:45

- [x] **CA-4** · La variable está en `.env.example` con su explicación, y `docs/architecture.md` y el README dicen cómo prender y apagar la web. Los E2E corren con la web prendida (`.env.test`); la web apagada la cubren los tests del proxy y una prueba en el navegador · Estimación: 30 min · Completado: 2026-10-30 12:59

- [ ] **CA-5** · El dev carga la variable en Vercel, redespliega y comprueba que la raíz del dominio abre `/login` · Estimación: 10 min · Completado: —

**Respuestas a las preguntas abiertas**

- Valor por defecto: la web queda **apagada** si la variable no está. El dev no entendió la pregunta y esperaba que,
  al desplegar, la web no se viera; el agente eligió eso (D-1 del plan). Para prenderla: `PUBLIC_CATALOG=true` en
  Vercel y redesplegar.
- `/product/<id>` y `/api/public` también se cierran: el dev eligió cerrar todo lo público.
- Buscadores: no hace falta, porque todo lleva a `/login`.

**Notas**

- Nivel 2: toca el proxy, que decide adónde va cada visitante.
- Con sesión, las reglas por rol no cambian: el admin puede abrir `/home` como vista previa y el vendedor va a su
  inicio.
- En la PC del dev: sin `PUBLIC_CATALOG=true` en `.env.local`, la web local también queda apagada.
- Probado en el navegador contra el dev server sin la variable: sin sesión, `/`, `/home`, `/product/abc`,
  `/api/public/catalog` y `/ventas` terminan en `/login`; con la sesión de admin, `/home` abre.
- Lint, typecheck, 880 tests unitarios y los E2E de `landing` y `navegacion` (6) en verde.

### BUG-31 · `db:seed` falla si quedó una promo con una bebida fija

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-11-03 |
| Tamaño       | XS        |
| Depende de   | US-55     |
| Plan         | Pedido directo del dev (2026-11-03) |
| Merge        | —         |
| Horas reales | —         |

**Esperado**: `npm run db:seed` limpia la base local y carga los datos de demo, aunque haya promos con una bebida fija.

**Actual**: `clearMenu` (`src/lib/db/scripts/seed-menu.ts`) borra `menu_items` sin borrar antes `promotion_components`, y la FK `promotion_components_menu_item_fk` de US-55 lo frena: "update or delete on table menu_items violates foreign key constraint". Pasa al volver a correr los E2E sobre un `db-test` que no se recreó (la promo con bebida fija la crea un E2E), y en la base local de quien haya fijado una bebida.

- [x] **CA-1** · El seed borra las promos y sus productos antes que el menú, y un test lo cubre (`regression BUG-31` en `seed-menu.int.test.ts`) · Estimación: 20 min · Completado: 2026-11-03 18:20

**Notas**

- Lo encontró el agente al cerrar la Actualización 1 (2026-11-03); el dev dio el OK para arreglarlo el mismo día.
- Nivel 2. `clearMenu` borra `promotions` antes que `menu_items`; sus productos se van en cascada. Sólo lo usan `db:seed` y `db:reset-data`, que ya vaciaban la base y se niegan a correr contra producción (BUG-3). Supabase no se toca.
- Probado: el test falla sin el arreglo con el error de la FK; con el arreglo, los 83 E2E y después otra corrida sin recrear `db-test` (antes se cortaba en el seed), y los 142 tests de integración en verde.

------------------------------------------------------------------------------------------------------------------------

## Actualización 1 · Envíos

------------------------------------------------------------------------------------------------------------------------

**Objetivo**: lo que pidió el cliente el 2026-11-03. Desde acá el trabajo se agrupa en **Actualizaciones** numeradas en
lugar de sprints; cada una cierra con un merge `develop → main` y el tag `actualizacion-N`.

- Una pestaña "Envíos", entre Ventas/Pedidos y Promociones, para dar de alta los envíos con título, detalle y monto.
- En el carrito, un desplegable "Envío" que suma su monto al total del pedido.
- En Ventas, la tarjeta de Promos y el selector de gustos con scroll propio.

**Restricción**: el sistema está en producción. La migración es sólo aditiva y Supabase la migra el dev.

**Plan**: [`docs/plans/actualizacion-1.md`](docs/plans/actualizacion-1.md), con las decisiones del dev (D-1 a D-8).

### Resumen de la Actualización 1

| #   | ID | Título | Estado | Depende de | Estimación |
| --- | -- | ------ | ------ | ---------- | ---------- |
| 1   | [US-60](#us-60--ventas-promos-con-scroll-propio) | Ventas: Promos con scroll propio | En revisión | — | 20 min |
| 2   | [US-61](#us-61--selector-de-gustos-con-scroll-y-faltan-n-grande) | Selector de gustos con scroll y "FALTAN N" grande | En revisión | — | 25 min |
| 3   | [US-58](#us-58--envíos-pestaña-y-alta-edición-y-baja) | Envíos: pestaña y alta, edición y baja | En revisión | — | 4 h |
| 4   | [US-59](#us-59--ventas-envío-en-el-carrito) | Ventas: envío en el carrito | En revisión | US-58 | 4 h 30 min |
| 5   | [US-62](#us-62--selector-de-gustos-más-ancho) | Selector de gustos más ancho | En revisión | US-61 | 10 min |
| 6   | [BUG-30](#bug-30--el-e2e-proveedor-borrado-durante-un-ingreso-busca-un-selector-viejo) | El E2E "proveedor borrado durante un ingreso" busca un selector viejo | En revisión | US-49 | 15 min |
| 7   | [T-27](#t-27--cierre-de-la-actualización-1) | Cierre de la Actualización 1 | En revisión | todos | 1 h 30 min |
|     |    | **Total de la actualización** | | | **11 h 10 min** |

### US-60 · Ventas: Promos con scroll propio

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-11-03 |
| Tamaño       | XS        |
| Depende de   | —         |
| Plan         | [`docs/plans/actualizacion-1.md`](docs/plans/actualizacion-1.md) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como vendedor quiero que la tarjeta de Promos de Ventas scrollee por dentro, de forma que muchas promos
no estiren toda la página hacia abajo.

**Criterios de aceptación**

- [x] **CA-1** · La tarjeta de Promos muestra hasta 3 promos y la mitad de la cuarta; el resto se ve scrolleando dentro de la tarjeta, y la página no crece. Se mira en el navegador con 6 promos · Estimación: 20 min · Completado: 2026-11-03 14:06

**Notas**

- Nivel 1: sólo estilo. La lista lleva `max-h-60` (15 rem): con 6 promos mide 255 px en lugar de 437 px, justo 3 botones de 65,7 px y la mitad del cuarto.

### US-61 · Selector de gustos con scroll y "FALTAN N" grande

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-11-03 |
| Tamaño       | XS        |
| Depende de   | —         |
| Plan         | [`docs/plans/actualizacion-1.md`](docs/plans/actualizacion-1.md) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como vendedor quiero que la lista del selector de gustos scrollee por dentro y que el aviso de cuántas
faltan se lea bien, de forma que arme las surtidas sin perder de vista cuántas me faltan.

**Criterios de aceptación**

- [x] **CA-1** · El selector de gustos muestra hasta 5 gustos y la mitad del sexto; el resto se ve scrolleando dentro de la lista, con el buscador y el botón de abajo siempre a la vista. Vale para todos los grupos y las partes de las promos (D-7). Se mira en el navegador · Estimación: 15 min · Completado: 2026-11-03 14:10

- [x] **CA-2** · El aviso de arriba ("2 Carne · faltan 10") se ve en mayúscula y a 21 px en lugar de 15 px · Estimación: 10 min · Completado: 2026-11-03 14:10

**Notas**

- Nivel 1: sólo estilo. La lista lleva `sm:max-h-[19.5rem]`: con filas de 60,5 px entran 5 y media (332 px). Un gusto de nombre largo ocupa dos o tres renglones, y entonces se ven menos filas.
- En el celular cada fila mide 145 px, porque los botones bajan a otro renglón: la lista ocupa la mitad de la pantalla (`max-h-[50vh]`, unas 3 filas) para que "Listo" no quede afuera.
- El aviso usa `text-xl` (1,25 rem): con la letra base del panel, de 17 px, da 21 px; antes era `text-sm`, 15 px.

### US-58 · Envíos: pestaña y alta, edición y baja

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-11-03 |
| Tamaño       | L         |
| Depende de   | —         |
| Plan         | [`docs/plans/actualizacion-1.md`](docs/plans/actualizacion-1.md) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como administrador quiero dar de alta los envíos que hace el local, con su título, su detalle y su
monto, de forma que el vendedor los pueda sumar a un pedido.

**Criterios de aceptación**

- [x] **CA-1** · Migración 0032, aditiva: la tabla `shipping_options` (título único, detalle, monto ≥ 0, activo y `version`) y en `sales` el envío elegido, su título y su monto congelados. Lo cubren `additive-migrations.test.ts` y `envios.migration.int.test.ts` · Estimación: 45 min · Completado: 2026-11-03 14:38

- [x] **CA-2** · El menú del admin tiene "Envíos" entre Ventas/Pedidos y Promociones. El vendedor no lo ve y `/envios` lo lleva a `/ventas` (D-1). Lo cubren `navigation.test.ts`, `sidebar-nav.test.tsx` y `envios.spec.ts` · Estimación: 20 min · Completado: 2026-11-03 14:38

- [x] **CA-3** · "Nuevo envío" pide Título (obligatorio, único, hasta 60), Detalle (opcional, hasta 150) y Monto ($0 o más, 2 decimales) (D-6). La lista muestra los tres datos y se puede editar. Cada error tiene su mensaje y su test · Estimación: 2 h · Completado: 2026-11-03 14:38

- [x] **CA-4** · Un envío se desactiva (deja de aparecer en el carrito) y se reactiva; se borra sólo si nunca se usó en una venta, y si no dice `HAS_RELATIONS` (D-5). Todo queda en Auditoría como "ENVÍO" · Estimación: 55 min · Completado: 2026-11-03 14:38

**Notas**

- Nivel 3: schema y migración. Supabase pasa a 33 migraciones; la migra el dev antes de `main`.
- `npm run verify` en verde (2026-11-03): 1264 tests unit y de componente, 140 de integración, cobertura 96,4 / 90,3, mutación 85,8 y build. El E2E `envios.spec.ts` corre en el cierre (T-27).
- La migración trae también las columnas de `sales` que usa US-59 (`shipping_option_id`, `shipping_title`, `shipping_amount`), para que sea una sola.

### US-59 · Ventas: envío en el carrito

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-11-03 |
| Tamaño       | L         |
| Depende de   | US-58     |
| Plan         | [`docs/plans/actualizacion-1.md`](docs/plans/actualizacion-1.md) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como vendedor quiero elegir el envío del pedido en el carrito, de forma que su monto se sume al total
que cobro.

**Criterios de aceptación**

- [x] **CA-1** · Abajo a la izquierda del pedido actual, el desplegable "Envío" ofrece "Sin envío" y los envíos activos ("Centro · $ 1.500"). Elegido uno, el total y "Cobrar" lo suman. "Vaciar" y cobrar lo vuelven a "Sin envío". Lo cubre `current-order-shipping.test.tsx` · Estimación: 1 h 15 min · Completado: 2026-11-03 15:08

- [x] **CA-2** · Con envío y sin domicilio, "Cobrar" queda deshabilitado con "Falta el domicilio", y el servidor lo rechaza con `VALIDATION` (el schema lo explica con "Anotá el domicilio para el envío") (D-4). Lo cubren `checkout-shipping.schema.test.ts` y `checkout-shipping.contract.test.ts` · Estimación: 30 min · Completado: 2026-11-03 15:08

- [x] **CA-3** · El cobro recalcula el envío en el servidor y lo suma después del descuento: $10.000 − 10 % + $1.500 = $10.500 (D-2). Un envío desactivado o borrado da `NOT_FOUND`. Lo cubren `checkout-form.test.ts`, `checkout-shipping.test.ts`, `checkout-shipping.contract.test.ts` y `checkout-shipping.int.test.ts` · Estimación: 1 h 15 min · Completado: 2026-11-03 15:08

- [x] **CA-4** · El comprobante muestra "Envío · Centro" con su monto. Estadísticas lo suma a Ventas y a Ganancia en limpio, pero no a ninguna comida ni a Promos (D-3). Lo cubren `sale-receipt.test.tsx`, `compute-workday-stats.test.ts` y el E2E `envio-en-venta.spec.ts` · Estimación: 1 h 30 min · Completado: 2026-11-03 15:08

**Notas**

- Nivel 3: cobro, historial y Estadísticas. Sin migración propia: usa la 0032 de US-58.
- `npm run verify` en verde (2026-11-03): 1284 tests unit y de componente, 141 de integración, cobertura 96,4 / 90,4, mutación 85,8 y build. Probado en el navegador: $3.000 − 10 % + $1.500 = $4.200, el comprobante con "Envío · Centro" y Estadísticas con Empanadas en $2.700 y Efectivo en $4.200. El E2E corre en el cierre (T-27).
- Un descuento que deja la comida en $0 o menos sigue siendo inválido aunque el envío cubra la diferencia (I-4 del plan).

### US-62 · Selector de gustos más ancho

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-11-03 |
| Tamaño       | XS        |
| Depende de   | US-61     |
| Plan         | Pedido directo del dev (2026-11-03) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como vendedor quiero que el selector de gustos sea más ancho, de forma que los nombres largos entren en un renglón y la lista se lea mejor.

**Criterios de aceptación**

- [x] **CA-1** · El selector de gustos (el modal donde se eligen los gustos de cada producto y de cada parte de una promo) pasa de 544 px a 714 px de ancho máximo (`max-w-2xl`, el mismo que el formulario de promos de US-55). Se mira en el navegador · Estimación: 10 min · Completado: 2026-11-03 17:56

**Notas**

- Nivel 1: sólo estilo. Es el ancho más grande que admite el modal de la casa (`src/components/ui/modal.tsx`).
- Probado en el navegador: con 714 px, los nombres largos ("Carne cortada a cuchillo") entran en un renglón, todas las filas miden 60 px y la lista muestra justo 5 y media (US-61). Lint y los 27 tests relacionados en verde.

### BUG-30 · El E2E "proveedor borrado durante un ingreso" busca un selector viejo

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-11-03 |
| Tamaño       | XS        |
| Depende de   | US-49     |
| Plan         | [`docs/plans/actualizacion-1.md`](docs/plans/actualizacion-1.md) (I-7) |
| Merge        | —         |
| Horas reales | —         |

**Esperado**: el Escenario C de `tests/concurrencia.spec.ts` pasa: un usuario carga un ingreso con un proveedor que otro borra, y al confirmar ve "Una de las entidades relacionadas ya no existe.".

**Actual**: desde US-49 las bebidas se eligen con Bebida → Litros → Sabor, y el E2E seguía buscando "Fanta 1,5 L" en "Gusto o bebida" de Coca-Cola: esperaba 60 s y fallaba.

- [x] **CA-1** · El escenario carga el ingreso con una empanada ("Humita") y vuelve a pasar; los 83 E2E en verde sobre `develop` · Estimación: 15 min · Completado: 2026-11-03 15:40

**Notas**

- Nivel 1: sólo el test. La app no cambia.

### T-27 · Cierre de la Actualización 1

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-11-03 |
| Tamaño       | S         |
| Depende de   | todos     |
| Plan         | [`docs/plans/actualizacion-1.md`](docs/plans/actualizacion-1.md) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como dev quiero la Actualización 1 verificada completa y en `main`, con las instrucciones para migrar
Supabase, de forma que la versión que use el cliente sea la que se probó.

**Criterios de aceptación**

- [x] **CA-1** · `npm run verify` completo y todos los E2E en verde sobre `develop` · Estimación: 40 min · Completado: 2026-11-03 15:40

- [x] **CA-2** · README, `docs/architecture.md`, `docs/initial_prompt.md` y los docs de `shipping`, `order` y `stats` al día. Con el OK del dev, merge local `develop → main` con el tag `actualizacion-1` · Estimación: 40 min · Completado: 2026-11-03 18:05

- [x] **CA-3** · El dev migra Supabase antes de desplegar y comprueba que quedan 33 migraciones · Estimación: 10 min · Completado: 2026-11-03 18:05

**Notas**

- CA-1: `npm run verify` verde en US-58 y US-59 (el último: 1284 tests unit y de componente, 141 de integración, cobertura 96,4 / 90,4, mutación 85,8 y build) y los 83 E2E en verde sobre `develop` (2026-11-03), con BUG-30 arreglado. El E2E de Clientes de BUG-16 falló una vez y pasó al repetirlo.
- CA-2: docs al día. El dev dio el OK al merge a `main` con el tag `actualizacion-1` el 2026-11-03, con US-62 adentro.
- CA-3: el dev migró Supabase el 2026-11-03 y la consulta da 33.

------------------------------------------------------------------------------------------------------------------------

## Actualización 2 · Precio de venta en el Stock del vendedor

------------------------------------------------------------------------------------------------------------------------

**Objetivo**: pedido del dev (2026-11-04): el vendedor ve en Stock el precio de venta de cada producto.

**Plan**: [`docs/plans/actualizacion-2.md`](docs/plans/actualizacion-2.md). Entra también BUG-31, ya arreglado en `develop`.

### Resumen de la Actualización 2

| #   | ID | Título | Estado | Depende de | Estimación |
| --- | -- | ------ | ------ | ---------- | ---------- |
| 1   | [US-63](#us-63--precio-de-venta-en-el-stock-del-vendedor) | Precio de venta en el Stock del vendedor | En revisión | US-31 | 15 min |
|     |    | **Total de la actualización** | | | **15 min** |

### US-63 · Precio de venta en el Stock del vendedor

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-11-04 |
| Tamaño       | XS        |
| Depende de   | US-31     |
| Plan         | [`docs/plans/actualizacion-2.md`](docs/plans/actualizacion-2.md) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como vendedor quiero ver en Stock el precio de venta de cada producto, de forma que pueda consultarlo sin pedírselo al admin.

**Criterios de aceptación**

- [x] **CA-1** · La grilla de Stock del vendedor suma la columna "Precio de venta", con el mismo título y los mismos precios por presentación que ve el admin. Sigue sin costo ni botones. Lo cubren `stock-panel.test.tsx` y el E2E de `navegacion.spec.ts`, y se miró en el navegador · Estimación: 15 min · Completado: 2026-11-04 21:26

**Notas**

- Nivel 1: sólo cambia qué columnas se ven. `fetchMenuItems` ya le mandaba los precios al vendedor (sólo le oculta el costo).
- Las tarjetas de Stock en el celular no cambian: tampoco le muestran el precio al admin.
- El dev pidió hacer todo el proceso hasta `main` sin frenar (2026-11-04).

------------------------------------------------------------------------------------------------------------------------

## Actualización 3 · Comanda y gustos agrupados

------------------------------------------------------------------------------------------------------------------------

**Objetivo**: pedido del cliente del 2026-11-05: imprimir la comanda de cada venta en la térmica de 57 mm, y juntar en
un solo ítem del carrito los renglones del mismo gusto.

**Restricción**: la migración es sólo aditiva. El dev migra Supabase antes del merge a `main` (D-7).

**Plan**: [`docs/plans/actualizacion-3.md`](docs/plans/actualizacion-3.md), con las decisiones del dev (D-1 a D-7) y las
provisorias del agente (P-1 a P-6).

### Resumen de la Actualización 3

| #   | ID | Título | Estado | Depende de | Estimación |
| --- | -- | ------ | ------ | ---------- | ---------- |
| 1   | [US-64](#us-64--gustos-iguales-en-un-solo-ítem-del-carrito) | Gustos iguales en un solo ítem del carrito | En revisión | — | 1 h 30 min |
| 2   | [US-65](#us-65--comanda-de-57-mm) | Comanda de 57 mm | En revisión | US-55 | 4 h |
| 3   | [T-28](#t-28--cierre-de-la-actualización-3) | Cierre de la Actualización 3 | En revisión | todos | 1 h |
|     |    | **Total de la actualización** | | | **6 h 30 min** |

### US-64 · Gustos iguales en un solo ítem del carrito

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-11-05 |
| Tamaño       | M         |
| Depende de   | —         |
| Plan         | [`docs/plans/actualizacion-3.md`](docs/plans/actualizacion-3.md) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como vendedor quiero que los renglones del mismo gusto queden en un solo ítem del carrito, de forma que 7
empanadas de Jamón y queso se lean como 7 y no como ½ docena por un lado y 1 unidad por otro.

**Criterios de aceptación**

- [x] **CA-1** · ½ docena de Jamón y queso más 1 unidad de Jamón y queso se ven en una sola fila: "Empanadas · Jamón y queso", cantidad "½ docena + 1 unidad", 7 unidades y el importe de siempre (precio de la ½ docena + precio de la unidad). Las surtidas y las mitad y mitad no se juntan, ni dos renglones con distinto jamón extra. Lo cubren `order-groups.test.ts` y `grouped-line-row.test.tsx` · Estimación: 45 min · Completado: 2026-11-05 22:17

- [x] **CA-2** · En esa fila, "+" suma 1 unidad (respetando el stock) y "−" saca primero las unidades sueltas y después la ½ docena entera (7 → 6 → vacío); el tacho saca todo (D-6). Lo cubren `order-add-unit.test.ts` y `grouped-line-row.test.tsx` · Estimación: 30 min · Completado: 2026-11-05 22:17

- [x] **CA-3** · El cobro, el comprobante y el stock no cambian: por dentro siguen siendo los mismos renglones. Los 312 tests de `order` siguen en verde sin cambios · Estimación: 15 min · Completado: 2026-11-05 22:17

**Notas**

- Nivel 2: lógica acotada del carrito, sin servidor ni base.
- Probado en el navegador: ½ docena de J&Q + 1 unidad de J&Q quedan en una fila con "½ docena + 1 unidad", 7 unidades y $18.000 ($15.000 + $3.000).

### US-65 · Comanda de 57 mm

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-11-05 |
| Tamaño       | L         |
| Depende de   | US-55     |
| Plan         | [`docs/plans/actualizacion-3.md`](docs/plans/actualizacion-3.md) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como vendedor quiero imprimir la comanda de cada venta en la térmica de 57 mm, de forma que la cocina y
el cadete tengan el pedido, el cliente y el envío en papel.

**Criterios de aceptación**

- [x] **CA-1** · Migración 0033, aditiva: `sales.order_number`, correlativo y único. Las ventas nuevas toman el siguiente número y las que ya existen reciben el suyo al migrar. Lo cubren `additive-migrations.test.ts`, `numero-de-pedido.migration.int.test.ts` y `sale-history-comanda.int.test.ts` · Estimación: 45 min · Completado: 2026-11-05 22:35

- [x] **CA-2** · En Ventas/Pedidos, al lado de "Ver comprobante", el botón "Imprimir comanda" abre el diálogo de impresión con la comanda (D-4). Lo ven el admin y el vendedor. Lo cubren `print-comanda.test.tsx` y el E2E `comanda.spec.ts` · Estimación: 1 h · Completado: 2026-11-05 22:35

- [x] **CA-3** · La comanda tiene 32 caracteres por renglón y el formato del ejemplo: nombre del local, `NRO PEDIDO: #000143` (D-1), fecha y hora de Argentina, `TIPO` (D-3), datos del cliente, un renglón por gusto con su cantidad y el subtotal del producto en el primero (D-5), subtotal, descuento si hubo, envío si hubo, total general y medio de pago, sin "Paga con" (D-2). Lo cubre `comanda.test.ts` · Estimación: 2 h · Completado: 2026-11-05 22:35

- [x] **CA-4** · Los gustos iguales de renglones distintos salen juntos ("7x JAMON Y QUESO" con el importe sumado). Lo cubren `comanda.test.ts` y el E2E `comanda.spec.ts` · Estimación: 15 min · Completado: 2026-11-05 22:35

**Notas**

- Nivel 3: migración y lectura de ventas. Supabase pasa a 34 migraciones; la migra el dev antes de `main` (D-7).
- La comanda se miró en una captura del navegador (Chromium, ventana de 360 px): 32 columnas parejas a 48 mm. No se probó en la térmica del local.
- El encabezado "Cant Producto Subtot" del ejemplo tenía 33 caracteres; quedó en 32, como el resto (I-1 del plan).

### T-28 · Cierre de la Actualización 3

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-11-05 |
| Tamaño       | S         |
| Depende de   | todos     |
| Plan         | [`docs/plans/actualizacion-3.md`](docs/plans/actualizacion-3.md) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como dev quiero la Actualización 3 verificada completa y en `main`, después de migrar Supabase, de forma
que la versión que use el cliente sea la que se probó.

**Criterios de aceptación**

- [x] **CA-1** · `npm run verify` completo y todos los E2E en verde sobre `develop` · Estimación: 40 min · Completado: 2026-11-05 22:55

- [x] **CA-2** · El dev migra Supabase y comprueba que quedan 34 migraciones; recién ahí, merge `develop → main` con el tag `actualizacion-3` · Estimación: 20 min · Completado: 2026-11-05 23:22

**Notas**

- CA-1: `npm run verify` verde en US-65 (1301 tests unit y de componente, 144 de integración, cobertura 96,5 / 90,3, mutación 85,7 y build) y los 84 E2E en verde sobre `develop` (2026-11-05). El E2E de la comanda pasó a Capresse porque con Humita le cambiaba el stock al E2E de Stock.
- CA-2: el dev migró Supabase el 2026-11-05 y la consulta da 34; con eso, merge a `main` con el tag `actualizacion-3`.

------------------------------------------------------------------------------------------------------------------------

## Actualización 4 · Comanda en negrita

------------------------------------------------------------------------------------------------------------------------

**Objetivo**: pedido del cliente (2026-11-06): la comanda con letra gruesa, notoria y bien oscura.

### US-66 · Comanda en negrita

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-11-06 |
| Tamaño       | XS        |
| Depende de   | US-65     |
| Plan         | Pedido directo del dev (2026-11-06) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como vendedor quiero la comanda con letra gruesa y negra, de forma que se lea bien en el papel térmico.

**Criterios de aceptación**

- [x] **CA-1** · La comanda se imprime en Courier New peso 900 y negro puro, con el mismo tamaño y las mismas 32 columnas en 48 mm. Lo cubre `print-comanda.test.tsx` · Estimación: 10 min · Completado: 2026-11-06 13:07

**Notas**

- Nivel 1: sólo el estilo de `print-comanda.ts`. Sin migración: Supabase sigue en 34.
- Si hace falta más oscuro: la densidad ("Darkness") del driver de la térmica en Windows.

------------------------------------------------------------------------------------------------------------------------

## Actualización 5 · Precios enteros en la comanda

------------------------------------------------------------------------------------------------------------------------

### BUG-32 · La comanda corta el último carácter de los precios

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-11-06 |
| Tamaño       | XS        |
| Depende de   | US-66     |
| Plan         | Pedido directo del dev (2026-11-06) |
| Merge        | —         |
| Horas reales | —         |

**Actual**: en la térmica, "$32.000" sale "$32.00": la letra de 2,5 mm ocupa 48 mm justos y la columna 32 queda fuera del área imprimible.

**Esperado**: los 32 caracteres entran completos, con margen.

- [x] **CA-1** · La letra pasa a 2,3 mm (32 columnas = 44,2 mm) y el ancho a 46 mm. El texto de la comanda no cambia. Lo cubre `print-comanda.test.tsx` · Estimación: 10 min · Completado: 2026-11-06 13:49

**Notas**

- Nivel 1. Entran precios de hasta 7 cifras ("$1.000.000"). No se probó en la térmica del local.

------------------------------------------------------------------------------------------------------------------------

## Actualización 6 · Comanda más limpia

------------------------------------------------------------------------------------------------------------------------

### US-67 · Comanda sin encabezado de detalle y con "BEBIDAS"

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-11-07 |
| Tamaño       | XS        |
| Depende de   | US-65     |
| Plan         | Pedido directo del dev (2026-11-07), con ejemplo aprobado |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como vendedor quiero una comanda más limpia, de forma que la cocina vea directo los productos y las bebidas juntas.

**Criterios de aceptación**

- [x] **CA-1** · La comanda ya no tiene `[ DETALLE DE LA ORDEN ]` ni `Cant Producto … Subtot`: después de los datos del cliente vienen los productos. Lo cubre `comanda.test.ts` · Estimación: 5 min · Completado: 2026-11-07 10:00

- [x] **CA-2** · Coca-Cola y Quilmes salen bajo un solo título, `BEBIDAS`, con el nombre completo de cada bebida; la comida mantiene el título de su grupo y las promos el suyo. Lo cubre `comanda.test.ts` · Estimación: 10 min · Completado: 2026-11-07 10:00

**Notas**

- Nivel 1. Sin migración: Supabase sigue en 34. El dev autorizó ir directo a `main`.

------------------------------------------------------------------------------------------------------------------------

## Actualización 7 · Venta con pago pendiente

------------------------------------------------------------------------------------------------------------------------

**Objetivo**: pedido del cliente del 2026-11-07: registrar la venta (y largar la comanda) sin medio de pago, y completarlo después.

**Plan**: [`docs/plans/actualizacion-7.md`](docs/plans/actualizacion-7.md), con las decisiones del dev (D-1 a D-6). Sin migración.

### US-68 · Vender sin medio de pago

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-11-07 |
| Tamaño       | M         |
| Depende de   | US-6      |
| Plan         | [`docs/plans/actualizacion-7.md`](docs/plans/actualizacion-7.md) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como vendedor quiero registrar la venta sin medio de pago, de forma que la comanda salga aunque el cliente todavía no dijo cómo paga.

**Criterios de aceptación**

- [x] **CA-1** · "Cobrar pedido" arranca sin medio elegido (D-5); sin medio, "Confirmar sin pago" registra la venta con su total, descuenta el stock y no guarda pagos. Con medios, siguen teniendo que cubrir el total. Lo cubren `checkout-form.test.ts`, `checkout.schema.test.ts` y `checkout-pending.test.ts` · Estimación: 1 h · Completado: 2026-11-07 16:44

- [x] **CA-2** · La venta pendiente no cuenta en Estadísticas hasta que se completa (D-1). Lo cubre `compute-workday-stats.test.ts` · Estimación: 20 min · Completado: 2026-11-07 16:44

- [x] **CA-3** · En Ventas/Pedidos la columna Pago dice "Pendiente", el comprobante "Pago pendiente" y la comanda `METODO PAGO: PENDIENTE` · Estimación: 30 min · Completado: 2026-11-07 16:44

**Notas**

- Nivel 3: cambia el cobro. Pendiente = sin pagos en `sale_payments`; no hay migración.
- Los E2E que cobraban con el Efectivo preseleccionado ahora lo eligen.

### US-69 · Completar el pago desde Ventas/Pedidos

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-11-07 |
| Tamaño       | M         |
| Depende de   | US-68     |
| Plan         | [`docs/plans/actualizacion-7.md`](docs/plans/actualizacion-7.md) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como vendedor quiero completar el pago de una venta pendiente desde Ventas/Pedidos, de forma que la venta quede cobrada y cuente en Estadísticas.

**Criterios de aceptación**

- [x] **CA-1** · Las ventas sin pagos tienen en Acciones el ícono "Completar pago" (admin y vendedor). Abre un modal con descuento y medios de pago; el total es la comida con el descuento más el envío (D-3). Lo cubre `complete-payment-modal.test.tsx` · Estimación: 1 h 30 min · Completado: 2026-11-07 17:02

- [x] **CA-2** · Al confirmar, el servidor recalcula el total, valida los pagos, aplica el recargo de la tarjeta y guarda total, descuentos y pagos; queda en Auditoría. Si otro ya la completó, `STALE_VERSION`. Lo cubren `sale-payment.service.test.ts`, `complete-sale-payment.contract.test.ts` y `sale-payment.int.test.ts` (dos a la vez: uno recibe `STALE_VERSION`) · Estimación: 1 h 30 min · Completado: 2026-11-07 17:02

- [x] **CA-3** · Completada, deja de decir "Pendiente" y cuenta en Estadísticas, en la jornada de la venta (D-2). Lo cubren `compute-workday-stats.test.ts` y el E2E `pago-pendiente.spec.ts` · Estimación: 45 min · Completado: 2026-11-07 17:02

### T-29 · Cierre de la Actualización 7

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-11-07 |
| Tamaño       | S         |
| Depende de   | todos     |
| Plan         | [`docs/plans/actualizacion-7.md`](docs/plans/actualizacion-7.md) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como dev quiero la Actualización 7 verificada y en `main`, de forma que el local la use.

**Criterios de aceptación**

- [x] **CA-1** · `npm run verify` y todos los E2E en verde sobre `develop`; docs al día; merge a `main` con el tag `actualizacion-7` (D-6) · Estimación: 45 min · Completado: 2026-11-07 17:28

**Notas**

- `npm run verify` verde (1319 tests unit y de componente, 146 de integración, cobertura 96,4 / 90,4, mutación 85,9 y build) y los 85 E2E en verde (2026-11-07). En una primera corrida completa el E2E nuevo tardó más de 15 s en confirmar la venta por la carga de la máquina; solo y en la segunda corrida completa pasó.

------------------------------------------------------------------------------------------------------------------------

## Actualización 9 · El lápiz pisa el stock

------------------------------------------------------------------------------------------------------------------------

**Objetivo**: pedido del cliente del 2026-11-09. El lápiz de Stock sumaba o restaba la diferencia con el ingreso, y tras las ventas el número no coincidía con la grilla. Ahora el lápiz manda: guarda tal cual el stock escrito.

**Plan**: [`docs/plans/actualizacion-9.md`](docs/plans/actualizacion-9.md), con las decisiones del dev (D-1 a D-6). Sin migración.

### US-70 · El lápiz de Stock pisa el stock

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-11-09 |
| Tamaño       | M         |
| Depende de   | US-46, US-48 |
| Plan         | [`docs/plans/actualizacion-9.md`](docs/plans/actualizacion-9.md) |
| Merge        | feda026   |
| Horas reales | —         |

**Historia**: Como administrador quiero escribir el stock real de un gusto con el lápiz, de forma que quede exactamente ese número, sin que las ventas o los ingresos lo cambien.

**Criterios de aceptación**

- [x] **CA-1** · El lápiz de la fila ("Editar stock") y "Editar ingreso" del Historial abren el mismo formulario, con "Stock" precargado con el de la grilla. Al guardar, el stock queda exactamente en el número escrito (D-1, D-3) · Estimación: 1 h · Completado: 2026-11-09 14:01

- [x] **CA-2** · El ingreso conserva su cantidad y su gusto; sólo cambian su costo y su proveedor. La categoría y el gusto no se pueden cambiar (D-2, D-5) · Estimación: 30 min · Completado: 2026-11-09 14:01

- [x] **CA-3** · Un gusto sin ingresos también tiene lápiz: el formulario va sin Proveedor y guarda en el gusto sin crear ningún ingreso (D-4) · Estimación: 30 min · Completado: 2026-11-09 14:01

- [x] **CA-4** · Si el gusto cambió desde que se abrió el formulario (por ejemplo, por una venta), `STALE_VERSION` y no se guarda nada (D-6) · Estimación: 30 min · Completado: 2026-11-09 14:01

- [x] **CA-5** · Auditoría guarda `ACTUALIZAR` / `PRODUCTO` con el stock de antes y de después · Estimación: 15 min · Completado: 2026-11-09 14:01

**Notas**

- Nivel 3: cambia cómo se mueve el stock. Sin migración: Supabase sigue en 34.
- I-1: el aviso "Stock ingresado" salía antes de recargar la grilla, y el lápiz podía abrir con el stock viejo. Ahora se recarga primero (`stock-reload.test.tsx`). I-2: el E2E usa Fanta 1,5 L, que no toca ningún otro spec.
- `npm run verify` verde (2026-11-09): 1327 tests unit y de componente, 146 de integración, cobertura 96,42 / 90,5, mutación 86,04 y build. Los 10 E2E de Stock en verde. Probado a mano en el dev local: "carne picante" 35 → 17 → 35.

### T-30 · Cierre de la Actualización 9

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-11-09 |
| Tamaño       | S         |
| Depende de   | US-70     |
| Plan         | [`docs/plans/actualizacion-9.md`](docs/plans/actualizacion-9.md) |
| Merge        | —         |
| Horas reales | —         |

**Historia**: Como dev quiero la Actualización 9 verificada y en `main`, de forma que el local la use.

**Criterios de aceptación**

- [x] **CA-1** · `npm run verify` y los E2E de Stock en verde sobre `develop`; docs al día; merge a `main` con el tag `actualizacion-9`, con el OK del dev · Estimación: 45 min · Completado: 2026-11-09 14:35

**Notas**

- `npm run verify` verde (1327 tests unit y de componente, 146 de integración, cobertura 96,42 / 90,5, mutación 86,04 y build) y los 85 E2E en verde sobre `develop` (2026-11-09). El dev pidió llevarlo a `main` para producción el 2026-11-09. El número 8 ya lo usaba el release del fix de Ventas (tag `actualizacion-8`, 2026-11-07): esta es la Actualización 9.

------------------------------------------------------------------------------------------------------------------------

## Actualización 10 · Ventas duplicadas

------------------------------------------------------------------------------------------------------------------------

**Objetivo**: reporte del cliente del 2026-11-12. Algunas ventas quedan anotadas dos veces en Ventas/Pedidos, con el stock descontado dos veces.

**Plan**: [`docs/plans/actualizacion-10.md`](docs/plans/actualizacion-10.md). Migración 0034, sólo aditiva.

### BUG-33 · El mismo cobro se registra dos veces

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-11-12 |
| Tamaño       | M         |
| Depende de   | US-6      |
| Plan         | [`docs/plans/actualizacion-10.md`](docs/plans/actualizacion-10.md) |
| Merge        | —         |
| Horas reales | —         |

**Actual**: la venta se guarda, pero la respuesta no llega al navegador (red inestable o demora del servidor). El carrito sigue lleno, el vendedor confirma otra vez y queda una segunda venta igual, con el stock descontado otra vez y, si el cliente era nuevo, otro cliente igual. En Supabase hay 7 pares (80/81, 98/99, 118/119, 134/135, 137/138, 214/215, 221/222) separados por 7 a 25 s, sin ventas en el medio.

**Esperado**: el mismo carrito confirmado más de una vez deja una sola venta. Si falla la red, la pantalla avisa y se puede reintentar sin duplicar.

- [x] **CA-1** · Cada carrito lleva una clave de cobro. Si el servidor recibe una clave que ya tiene venta, devuelve esa venta: no guarda otra, no descuenta stock ni crea cliente · Estimación: 1 h · Completado: 2026-11-12 17:32

- [x] **CA-2** · Dos cobros simultáneos con la misma clave dejan una sola venta (restricción única en `sales.checkout_key`) · Estimación: 30 min · Completado: 2026-11-12 17:32

- [x] **CA-3** · Si la llamada al servidor falla, el cobro muestra "No se pudo confirmar. Reintentá." y el botón vuelve a quedar habilitado · Estimación: 30 min · Completado: 2026-11-12 17:32

- [x] **CA-4** · Al vaciar el carrito después de cobrar, el próximo pedido lleva una clave nueva · Estimación: 15 min · Completado: 2026-11-12 17:32

**Notas**

- Nivel 3: toca schema, repositorio y el cobro. La migración 0034 la corre el dev en Supabase.
- Las 7 ventas repetidas que ya existen se anulan desde Ventas/Pedidos (la segunda de cada par), lo que devuelve el stock.
- `npm run verify` verde (2026-11-12): 1335 tests unit y de componente, 149 de integración, cobertura 96,42 / 90,53, mutación 86,05 y build. Migración 0034 aplicada en la base local.

------------------------------------------------------------------------------------------------------------------------

## Actualización 11 · Buscadores

------------------------------------------------------------------------------------------------------------------------

**Objetivo**: pedido del dev del 2026-11-13. El buscador de cada grilla encuentra por cualquier columna que se ve, salvo las fechas.

**Plan**: [`docs/plans/actualizacion-11.md`](docs/plans/actualizacion-11.md), con las decisiones del dev (D-1 a D-9). Sin migración.

### US-71 · Buscar por cualquier columna de la grilla

| Campo        | Valor     |
| ------------ | --------- |
| Estado       | En revisión |
| Dueño        | Agente    |
| Inicio       | 2026-11-13 |
| Tamaño       | M         |
| Depende de   | US-52     |
| Plan         | [`docs/plans/actualizacion-11.md`](docs/plans/actualizacion-11.md) |
| Merge        | 37e0018   |
| Horas reales | —         |

**Historia**: Como administrador o vendedor quiero escribir en el buscador de una grilla cualquier dato que veo en ella, de forma que encuentre la fila sin acordarme de qué columna mira el buscador.

**Criterios de aceptación**

- [x] **CA-1** · En Ventas/Pedidos, Stock, Alta de productos, Promociones, Tarjetas, Envíos, Gastos, Clientes, Proveedores y Usuarios, el buscador encuentra por el texto de cualquier columna, salvo las fechas y "Acciones". Por ejemplo: "efectivo" en Ventas/Pedidos, "Quilmes" (la categoría) en Stock, el domicilio en Clientes y "3 cuotas" en Tarjetas · Estimación: 45 min · Completado: 2026-11-13 14:07

- [x] **CA-2** · Busca todas las palabras, en cualquier orden y sin distinguir mayúsculas ni acentos, y cada palabra puede estar en una columna distinta: "juan carne" encuentra la venta de Juan con empanadas de carne (D-2) · Estimación: 10 min · Completado: 2026-11-13 14:07

- [x] **CA-3** · Los montos y el stock se buscan como se ven, sin "$" ni punto de miles: "12500", "12.500" y "$12.500" encuentran lo mismo (D-3) · Estimación: 10 min · Completado: 2026-11-13 14:07

- [x] **CA-4** · También se buscan las etiquetas que se ven: "Pendiente", "Inactivo", "Inactiva", "En catálogo", "Sin stock", "Sin precio" y "Sin costo" (D-4) · Estimación: 10 min · Completado: 2026-11-13 14:07

- [x] **CA-5** · Cada rol busca sólo en lo que ve: el vendedor no encuentra nada por el costo en Stock (D-7) · Estimación: 10 min · Completado: 2026-11-13 14:07

- [x] **CA-6** · Los buscadores muestran el texto corto en todas las pantallas ("Buscar ventas...", "Buscar gastos...") (D-8) · Estimación: 10 min · Completado: 2026-11-13 14:07

**Notas**

- Quedan afuera Auditoría, que ya busca en el servidor, "Buscar gusto" del tablero de Ventas y el catálogo público (D-5, D-6).
- Sin tests nuevos, por decisión del dev (D-9): lo prueba él a mano. Los E2E que usan los textos viejos de los buscadores se actualizaron.
- Lint y typecheck en verde; `npm run test:coverage` en verde (2026-11-13): 1335 tests unit y de componente, cobertura 96,43 / 90,6. Probado en el dev local: Ventas/Pedidos por pago, pedido y monto ("$3.000"), y Stock por categoría, "Sin stock" y "Sin costo".
- `npm run verify` verde (2026-11-13): 1335 tests unit y de componente, 149 de integración, cobertura 96,43 / 90,6, mutación 86,05 y build. Los 85 E2E en verde sobre `develop`.

------------------------------------------------------------------------------------------------------------------------

## Actualización 12 · Ingreso de stock por vendedor

------------------------------------------------------------------------------------------------------------------------

**Objetivo**: pedido del cliente del 2026-12-18 (cargado directo al backlog). Los vendedores pueden sumar stock en `/stock` de forma estrictamente aditiva, sin ver costos ni poder restar o modificar configuración.

**Plan**: [`docs/plans/actualizacion-12.md`](docs/plans/actualizacion-12.md), con las decisiones del dev (D-1 a D-8). Sin migración.

### US-72 · El vendedor puede ingresar stock (sólo aditivo)

| Campo        | Valor                                                                   |
| ------------ | ----------------------------------------------------------------------- |
| Estado       | Hecho                                                                   |
| Dueño        | Agente                                                                  |
| Inicio       | 2026-12-18                                                              |
| Tamaño       | M                                                                       |
| Depende de   | US-4, US-31, US-63                                                      |
| Plan         | [`docs/plans/actualizacion-12.md`](docs/plans/actualizacion-12.md)      |
| Merge        | `f15cf0c`                                                               |
| Horas reales | —                                                                       |

**Historia**: Como vendedor quiero poder agregar stock a productos ya configurados desde `/stock`, de forma que pueda reponer mercadería entrante sin ver costos para el local ni poder quitar stock a mano.

**Criterios de aceptación**

- [x] **CA-1** · En `/stock`, el vendedor ve el botón "Ingresar stock" y el ícono `+` en cada fila habilitada (y tarjeta mobile), sin columna de costo ni botones de pérdida, lápiz, costo/precio, historial ni aumento (D-4, D-5) · Estimación: 30 min · Completado: 2026-12-18 09:47

- [x] **CA-2** · El modal del vendedor sólo muestra Categoría (categorías con stock propio, sin Pizzas, Ciabattas ni Jamón extra), Gusto/bebida (sólo productos configurados y bases, incluidos los que estén en stock 0) y Cantidad que entra (entero ≥ 1) (D-1, D-2, D-3) · Estimación: 30 min · Completado: 2026-12-18 09:47

- [x] **CA-3** · El servidor valida con `vendorStockEntrySchema` (`strictObject`): permite sumar `quantity >= 1` a productos configurados y bases, conserva costo y mínimo intactos, registra `stock_entries` con el vendedor y `audit_logs`, no devuelve costos y rechaza `0`, negativos, campos extra (`VALIDATION`) y productos sin configurar (`MISSING_COST` / `MISSING_PRICE`) (D-2, D-3, D-5, D-6) · Estimación: 45 min · Completado: 2026-12-18 09:47

- [x] **CA-4** · El vendedor sigue bloqueado (`FORBIDDEN` / vacío) para registrar pérdidas, editar/pisar stock, cambiar costos/precios, registrar aumentos, configurar jamón extra y ver historial de ingresos (D-5) · Estimación: 15 min · Completado: 2026-12-18 09:47

- [x] **CA-5** · Concurrencia (`SELECT … FOR UPDATE`) y E2E (`navegacion.spec.ts` actualizado y `stock-vendedor.spec.ts`) en verde; docs al día (D-7) · Estimación: 30 min · Completado: 2026-12-18 09:47

**Notas**

- Nivel 3: sin migración (Supabase sigue en 34 migraciones).
- `npm run verify` verde (2026-12-18): 1364 tests unit y de componente (213 archivos), 151 de integración (38 archivos), cobertura 96,38 / 90,8, mutación Stryker 86,38 % (`stock` 89,07 %) y build. Los 16 E2E de navegación y stock (`navegacion`, `stock`, `stock-vendedor`, `stock-editar`, `stock-precios`, `prepizzas`, `aumento`) en verde.

### T-31 · Cierre de la Actualización 12

| Campo        | Valor                                                              |
| ------------ | ------------------------------------------------------------------ |
| Estado       | Hecho                                                              |
| Dueño        | Agente                                                             |
| Inicio       | 2026-12-18                                                         |
| Tamaño       | S                                                                  |
| Depende de   | US-72                                                              |
| Plan         | [`docs/plans/actualizacion-12.md`](docs/plans/actualizacion-12.md) |
| Merge        | `f15cf0c`                                                          |
| Horas reales | —                                                                  |

**Historia**: Como dev quiero la Actualización 12 verificada completa con `npm run verify` y E2E e integrada en `develop` con mi OK, de forma que quede lista para producción.

**Criterios de aceptación**

- [x] **CA-1** · `npm run verify` (lint, tipos, cobertura ≥ 90/85, integración, mutación ≥ 70, build) y E2E en verde; merge squash a `develop` y release a `main` (`actualizacion-12`) con el OK del dev · Estimación: 30 min · Completado: 2026-12-18 10:15
