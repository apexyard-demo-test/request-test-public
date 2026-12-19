import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lowStock } from './stock.mjs';

test('returns items below reorder level, sorted by name', () => {
  const items = [
    { name: 'Receipt rolls', inStock: 6, reorderAt: 20 },
    { name: 'Paper bags', inStock: 40, reorderAt: 100 },
    { name: 'Tape', inStock: 30, reorderAt: 10 },
  ];
  assert.deepEqual(
    lowStock(items).map((item) => item.name),
    ['Paper bags', 'Receipt rolls'],
  );
});

test('inStock equal to reorderAt is not low stock', () => {
  assert.deepEqual(lowStock([{ name: 'Labels', inStock: 10, reorderAt: 10 }]), []);
});

test('empty list returns empty list', () => {
  assert.deepEqual(lowStock([]), []);
});

test('does not mutate the input array', () => {
  const items = [
    { name: 'Tape', inStock: 1, reorderAt: 10 },
    { name: 'Bags', inStock: 1, reorderAt: 10 },
  ];
  const copy = structuredClone(items);
  lowStock(items);
  assert.deepEqual(items, copy);
});
