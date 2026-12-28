import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS, getProductById } from '../data/products';
import {
  formatServingsLabel,
  getBestValueProduct,
  getVariantScale,
  getVolumeSavingsPct,
} from './catalog-metrics';

test('getVolumeSavingsPct returns null for base variant and calculates real savings for larger sizes', () => {
  const creatine = getProductById('on-micronized-creatine');
  assert.ok(creatine, 'ON Micronized Creatine must exist');

  // 300g base: 1850 / 60 = 31 RD$/serv
  assert.equal(getVolumeSavingsPct(creatine, creatine.variants[0]!), null);

  // 600g: 3150 / 120 = 26 RD$/serv -> 1 - 26/31 = 16%
  assert.equal(getVolumeSavingsPct(creatine, creatine.variants[1]!), 16);

  // 1.2kg: 5450 / 240 = 23 RD$/serv -> 1 - 23/31 = 26%
  assert.equal(getVolumeSavingsPct(creatine, creatine.variants[2]!), 26);
});

test('getVariantScale maps 1, 2, and 3 variants to 0.93 / 1.0 / 1.06', () => {
  assert.equal(getVariantScale(0, 1), 1);
  assert.equal(getVariantScale(0, 2), 0.93);
  assert.equal(getVariantScale(1, 2), 1.06);
  assert.equal(getVariantScale(0, 3), 0.93);
  assert.equal(getVariantScale(1, 3), 1);
  assert.equal(getVariantScale(2, 3), 1.06);
});

test('formatServingsLabel appends months only when servings >= 60', () => {
  assert.equal(formatServingsLabel(30), '30 servicios');
  assert.equal(formatServingsLabel(50), '50 servicios');
  assert.equal(formatServingsLabel(60), '60 servicios · 2 meses');
  assert.equal(formatServingsLabel(120), '120 servicios · 4 meses');
  assert.equal(formatServingsLabel(240), '240 servicios · 8 meses');
});

test('getBestValueProduct identifies lowest cost-per-serving formula', () => {
  const iso = getProductById('dymatize-iso100')!;
  const creatine = getProductById('on-micronized-creatine')!;
  const dymCreatine = getProductById('dymatize-creatine-creapure')!;

  const best = getBestValueProduct([iso, creatine, dymCreatine]);
  assert.ok(best);
  // Dymatize Creapure: 1950 / 88 = 22 RD$/serv vs ON Creatine 31 RD$/serv vs ISO100 152 RD$/serv
  assert.equal(best.product.id, 'dymatize-creatine-creapure');
  assert.equal(best.costPerServing, 22);
  assert.equal(getBestValueProduct([]), null);
  assert.ok(PRODUCTS.length === 12);
});
