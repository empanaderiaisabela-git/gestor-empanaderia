import { describe, expect, it } from 'vitest';
import type { MenuItemDef } from '@/features/menu/domain/menu-item.schema';
import { canVendorRestock, CATEGORY_LABELS, categoryOf, hasOwnStock, isBaseCategory, isStockCategory, STOCKED_CATEGORIES } from './stock-categories';

describe('categorías de Stock (BUG-23)', () => {
  it('la prepizza y el pan de ciabatta son categorías propias', () => {
    expect(categoryOf({ group: 'pizzas', isBase: true })).toBe('prepizzas');
    expect(categoryOf({ group: 'ciabattas', isBase: true })).toBe('panes_ciabatta');
    expect([CATEGORY_LABELS.prepizzas, CATEGORY_LABELS.panes_ciabatta]).toEqual(['Prepizza', 'Pan de ciabatta']);
  });

  it('un gusto queda en la categoría de su grupo', () => {
    expect(categoryOf({ group: 'pizzas', isBase: false })).toBe('pizzas');
    expect(categoryOf({ group: 'empanadas', isBase: false })).toBe('empanadas');
  });

  it('se ingresa stock en todas las categorías menos Pizzas y Ciabattas', () => {
    expect(STOCKED_CATEGORIES).toEqual(['empanadas', 'prepizzas', 'sanguches', 'panes_ciabatta', 'coca_cola', 'pepsi']);
  });

  it('los gustos de pizza y ciabatta no tienen stock propio', () => {
    expect(hasOwnStock({ group: 'pizzas', isBase: false })).toBe(false);
    expect(hasOwnStock({ group: 'ciabattas', isBase: true })).toBe(true);
    expect(hasOwnStock({ group: 'sanguches', isBase: false })).toBe(true);
  });

  it('reconoce las categorías y las bases', () => {
    expect([isStockCategory('prepizzas'), isStockCategory('todos'), isStockCategory('')]).toEqual([true, false, false]);
    expect([isBaseCategory('panes_ciabatta'), isBaseCategory('pizzas'), isBaseCategory('')]).toEqual([true, false, false]);
  });

  it('canVendorRestock habilita bases, productos con precio y bebidas cuya familia tiene precio (US-72)', () => {
    const base: MenuItemDef = { id: 'b', group: 'pizzas', name: 'Prepizza', unitCost: null, stock: 0, price1: null, price3: null, price6: null, price12: null, isActive: true, isVisible: false, isBase: true, minStock: null, drinkName: null, liters: null, drinkSize: null, flavor: null, version: 1, createdAt: '', updatedAt: '' };
    const muzza: MenuItemDef = { ...base, id: 'm', name: 'Muzza', isBase: false, price1: 11000 };
    const empanada: MenuItemDef = { ...base, id: 'e', group: 'empanadas', name: 'Humita', isBase: false, price1: 1200 };
    const nueva: MenuItemDef = { ...empanada, id: 'n', name: 'Nueva', price1: null };
    const bebidaConPrecio: MenuItemDef = { ...base, id: 'd1', group: 'coca_cola', name: 'Aquarius 1.5L Manzana', isBase: false, price1: 3500, drinkName: 'Aquarius', drinkSize: '1.5L', flavor: 'Manzana' };
    const bebidaHermana: MenuItemDef = { ...bebidaConPrecio, id: 'd2', name: 'Aquarius 1.5L Pera', price1: null, flavor: 'Pera' };
    const bebidaSola: MenuItemDef = { ...bebidaHermana, id: 'd3', drinkName: 'Cepita', name: 'Cepita 1.5L Naranja' };
    const all = [base, muzza, empanada, nueva, bebidaConPrecio, bebidaHermana, bebidaSola];
    expect(canVendorRestock(base, all)).toBe(true);
    expect(canVendorRestock(muzza, all)).toBe(false);
    expect(canVendorRestock(empanada, all)).toBe(true);
    expect(canVendorRestock(nueva, all)).toBe(false);
    expect(canVendorRestock(bebidaHermana, all)).toBe(true);
    expect(canVendorRestock(bebidaSola, all)).toBe(false);
  });
});
