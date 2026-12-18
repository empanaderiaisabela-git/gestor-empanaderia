import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { MenuItemDef } from '@/features/menu/domain/menu-item.schema';
import { useAuthStore } from '@/features/auth/store/auth.store';
import { useMenuStore } from '@/features/menu/store/menu.store';
import { getVendorStockColumns, VendorStockButton } from './stock-columns';
import { StockPanel } from './stock-panel';

const mocks = vi.hoisted(() => ({ fetchItems: vi.fn(), fetchProviders: vi.fn(), fetchHam: vi.fn(), fetchEntries: vi.fn(), entry: vi.fn() }));

vi.mock('@/features/menu/actions/fetch-menu-items', () => ({ fetchMenuItems: mocks.fetchItems }));
vi.mock('@/features/menu/actions/fetch-ham-price', () => ({ fetchHamPrice: mocks.fetchHam }));
vi.mock('@/features/provider/actions/fetch-providers', () => ({ fetchProviders: mocks.fetchProviders }));
vi.mock('@/features/stock/actions/register-stock-entry', () => ({ registerStockEntryAction: mocks.entry }));
vi.mock('@/features/stock/actions/register-stock-loss', () => ({ registerStockLossAction: vi.fn() }));
vi.mock('@/features/stock/actions/set-stock-pricing', () => ({ setStockPricingAction: vi.fn() }));
vi.mock('@/features/stock/actions/fetch-stock-entries', () => ({ fetchStockEntries: mocks.fetchEntries }));

const EMPANADA: MenuItemDef = { id: '11111111-1111-4111-8111-111111111111', group: 'empanadas', name: 'Humita', unitCost: null, stock: 5, price1: 1200, price3: 3400, price6: 6500, price12: 12000, isActive: true, isVisible: true, isBase: false, minStock: null, drinkName: null, liters: null, drinkSize: null, flavor: null, version: 1, createdAt: '', updatedAt: '' };
const NUEVA: MenuItemDef = { ...EMPANADA, id: '22222222-2222-4222-8222-222222222222', name: 'Nueva', stock: 0, price1: null, price3: null, price6: null, price12: null };
const BEBIDA: MenuItemDef = { ...EMPANADA, id: '33333333-3333-4333-8333-333333333333', group: 'coca_cola', name: 'Aquarius 1.5L Manzana', price1: 3500, price3: null, price6: null, price12: null, drinkName: 'Aquarius', drinkSize: '1.5L', flavor: 'Manzana' };
const PREPIZZA: MenuItemDef = { ...EMPANADA, id: '44444444-4444-4444-8444-444444444444', group: 'pizzas', name: 'Prepizza', stock: 0, price1: null, isBase: true };

describe('ingreso de stock del vendedor en UI (US-72)', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useAuthStore.setState({ user: { id: 'v', username: 'vendedor', role: 'vendedor' }, isAuthenticated: true });
    useMenuStore.setState({ items: [EMPANADA, NUEVA, BEBIDA, PREPIZZA], isLoaded: false });
    mocks.fetchItems.mockResolvedValue([EMPANADA, NUEVA, BEBIDA, PREPIZZA]);
    mocks.fetchProviders.mockResolvedValue([]);
    mocks.fetchHam.mockResolvedValue({ price: 0, version: 1 });
    mocks.fetchEntries.mockResolvedValue([]);
    mocks.entry.mockResolvedValue({ success: true, message: 'Stock ingresado: Humita queda con 11', data: { menuItemId: EMPANADA.id, stock: 11, version: 2 } });
  });

  it('el vendedor ingresa stock sin campos de costo/precio/mínimo/proveedor ni llamadas de admin', async () => {
    render(<StockPanel />);
    const addButton = await screen.findByRole('button', { name: 'Ingresar stock' });
    expect(screen.queryByRole('button', { name: 'Registrar aumento' })).toBeNull();
    expect(mocks.fetchProviders).not.toHaveBeenCalled();
    expect(mocks.fetchHam).not.toHaveBeenCalled();

    fireEvent.click(addButton);
    expect(screen.queryByRole('option', { name: 'Pizzas' })).toBeNull();
    expect(screen.queryByRole('option', { name: 'Jamón extra' })).toBeNull();
    fireEvent.change(screen.getByLabelText('Categoría'), { target: { value: 'empanadas' } });
    expect(screen.queryByRole('option', { name: /Nueva/ })).toBeNull();
    fireEvent.change(screen.getByLabelText('Gusto o bebida'), { target: { value: EMPANADA.id } });
    expect(screen.queryByLabelText(/Costo para el local/)).toBeNull();
    expect(screen.queryByLabelText(/Precio de venta/)).toBeNull();
    expect(screen.queryByLabelText(/Stock mínimo/)).toBeNull();
    expect(screen.queryByLabelText(/Proveedor/)).toBeNull();

    fireEvent.change(screen.getByLabelText('Cantidad que entra'), { target: { value: '0' } });
    fireEvent.click(screen.getByRole('button', { name: 'Ingresar' }));
    expect(await screen.findByText('La cantidad debe ser mayor a 0')).toBeDefined();
    expect(mocks.entry).not.toHaveBeenCalled();

    fireEvent.change(screen.getByLabelText(/Cantidad que entra/), { target: { value: '6' } });
    fireEvent.click(screen.getByRole('button', { name: 'Ingresar' }));
    await waitFor(() => expect(mocks.entry).toHaveBeenCalledWith({ menuItemId: EMPANADA.id, quantity: 6 }));
    expect(mocks.fetchEntries).not.toHaveBeenCalled();
  });

  it('getVendorStockColumns omite costo y VendorStockButton oculta el botón si canAdd es false', () => {
    const onEntry = vi.fn();
    const columns = getVendorStockColumns(onEntry, (item) => item.id === EMPANADA.id);
    expect(columns.map((column) => column.header)).toEqual(['Categoría', 'Gusto / bebida', 'Stock', 'Precio de venta', 'Acciones']);
    render(
      <div>
        <VendorStockButton item={EMPANADA} onEntry={onEntry} canAdd={true} />
        <VendorStockButton item={NUEVA} onEntry={onEntry} canAdd={false} />
      </div>
    );
    const buttons = screen.getAllByTitle('Ingresar stock');
    expect(buttons).toHaveLength(1);
    fireEvent.click(buttons[0]);
    expect(onEntry).toHaveBeenCalledWith(EMPANADA);
  });
});
