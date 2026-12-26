import React from "react";
import { Minus, Plus, Trash2 } from "lucide-react";
import { money } from "../utils/formatCurrency.js";

export default function CartItem({ product, quantity, editable, onChangeQuantity }) {
  return (
    <div className="item">
      <img src={product.img} alt={product.name} />
      <div>
        <b>{product.name}</b>
        {editable ? (
          <div className="qty" role="group" aria-label={"Quantity for " + product.name}>
            <button aria-label={"Decrease quantity of " + product.name} onClick={() => onChangeQuantity(product, -1)}><Minus /></button>
            <span className="quantity-value" aria-label={"Quantity: " + quantity}>{quantity}</span>
            <button aria-label={"Increase quantity of " + product.name} onClick={() => onChangeQuantity(product, 1)}><Plus /></button>
            <button aria-label={"Remove " + product.name} onClick={() => onChangeQuantity(product, -quantity)}><Trash2 /></button>
          </div>
        ) : <p>Qty {quantity}</p>}
      </div>
      <b>{money(product.price * quantity)}</b>
    </div>
  );
}
