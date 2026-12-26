import test from "node:test";
import assert from "node:assert/strict";
import { getCartTotals, changeCartQuantity } from "../src/utils/cart.js";
import { filterCatalog } from "../src/utils/catalog.js";

const products = [
  { id: 1, name: "Laptop", type: "Computer", spec: "OLED", category: 1, price: 1200, stock: true },
  { id: 2, name: "Phone", type: "Mobile", spec: "5G", category: 2, price: 800, stock: true },
  { id: 3, name: "Headphones", type: "Audio", spec: "Wireless", category: 3, price: 150, stock: false },
  { id: 4, name: "Speaker", type: "Audio", spec: "Bluetooth", category: 3, price: 200, stock: true }
];
const categories = ["All", "Computers", "Phones", "Audio"];
const initial = { query: "", cat: 0, stock: false, min: "", max: "", sort: "featured", favorites: false };

test("cart totals and shipping", () => {
  const result = getCartTotals(products, { 2: 1 });
  assert.equal(result.sum, 800);
  assert.equal(result.shipping, 50);
  assert.equal(result.count, 1);
});
test("discount and free shipping", () => {
  const result = getCartTotals(products, { 1: 1, 2: 1 });
  assert.equal(result.sum - result.discount + result.shipping, 1800);
});
test("quantity clamps to zero, stock exclusions", () => {
  assert.deepEqual(changeCartQuantity({ 1: 2 }, 1, -3), { 1: 0 });
  assert.equal(getCartTotals(products, { 3: 1 }).count, 0);
});
test("search, category, stock and price", () => {
  assert.deepEqual(filterCatalog(products, categories, { ...initial, query: " oled " }, []).map(p=>p.id), [1]);
  assert.deepEqual(filterCatalog(products, categories, { ...initial, cat: 3, stock: true, max: 250 }, []).map(p=>p.id), [4]);
});
test("wishlist and price sorting", () => {
  assert.deepEqual(filterCatalog(products, categories, { ...initial, favorites: true, sort: "low" }, [1, 4]).map(p=>p.id), [4, 1]);
  assert.deepEqual(filterCatalog(products, categories, { ...initial, sort: "high" }, []).map(p=>p.id), [1, 2, 4, 3]);
});
