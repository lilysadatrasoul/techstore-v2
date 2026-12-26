import { products } from "../data/products.js";
import { usePersistentState } from "./usePersistentState.js";
import { getCartTotals, changeCartQuantity } from "../utils/cart.js";

export function useCart() {
  const [cart, update] = usePersistentState("bag", {});
  const totals = getCartTotals(products, cart);

  function changeQuantity(product, delta) {
    update(previous => changeCartQuantity(previous, product.id, delta));
  }

  return { cart, ...totals, changeQuantity, clear: () => update({}) };
}
