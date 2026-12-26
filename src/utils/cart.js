export function getCartTotals(products, cart) {
  const rows = products.filter(product => cart[product.id] > 0 && product.stock);
  const sum = rows.reduce((total, product) => total + product.price * cart[product.id], 0);
  const count = rows.reduce((total, product) => total + cart[product.id], 0);
  const discount = sum >= 1500 ? sum * 0.1 : 0;
  const shipping = sum && sum - discount < 1000 ? 50 : 0;
  return { rows, sum, count, discount, shipping };
}

export function changeCartQuantity(cart, productId, delta) {
  return { ...cart, [productId]: Math.max(0, (cart[productId] || 0) + delta) };
}
