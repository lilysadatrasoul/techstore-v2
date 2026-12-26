import React from "react";
import { Minus, Plus, Trash2 } from "lucide-react";
import { money } from "../utils/formatCurrency.js";

export default function CartItem({ product: p, quantity, editable, onChangeQuantity }) {
  return (
    <div className="item">
      <img src={p.img} alt={p.type} />
      <div>
        <b>{p.name}</b>
        {editable ? (
          <div className="qty">
            <button
              aria-label="Decrease"
              onClick={() => onChangeQuantity(p, -1)}
            >
              <Minus />
            </button>
            {quantity}
            <button
              aria-label="Increase"
              onClick={() => onChangeQuantity(p, 1)}
            >
              <Plus />
            </button>
            <button
              aria-label="Remove"
              onClick={() => onChangeQuantity(p, -quantity)}
            >
              <Trash2 />
            </button>
          </div>
        ) : (
          <p>Qty {quantity}</p>
        )}
      </div>
      <b>{money(p.price * quantity)}</b>
    </div>
  );
}
