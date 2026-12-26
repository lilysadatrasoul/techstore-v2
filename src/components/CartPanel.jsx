import React from "react";
import { ArrowRight, Check, ShoppingBag, Truck } from "lucide-react";
import CartItem from "./CartItem.jsx";
import OrderSummary from "./OrderSummary.jsx";
import { money } from "../utils/formatCurrency.js";

export default function CartPanel({ step, cartState, onClose, onReview, onConfirm, notice }) {
  const { cart, rows, sum, count, discount, shipping, changeQuantity, clear } = cartState;
  if (step === "done") {
    return (
      <div className="empty">
        <Check aria-hidden="true" />
        <h3 role="status">Demo order confirmed</h3>
        <p>No payment was taken or order sent.</p>
        <button className="primary" onClick={onClose}>Continue shopping</button>
      </div>
    );
  }
  if (!rows.length) {
    return (
      <div className="empty">
        <ShoppingBag aria-hidden="true" />
        <h3 role="status">Your bag is empty</h3>
        <p>Add a product to get started.</p>
        <button className="primary" onClick={onClose}>Continue shopping</button>
      </div>
    );
  }

  return (
    <>
      <div className="bag-status" role="status" aria-atomic="true">
        <Check aria-hidden="true" />
        <span>{count} {count === 1 ? "item" : "items"} · {money(sum - discount + shipping)} total</span>
      </div>
      {notice && step === "bag" && <p className="cart-notice">{notice}</p>}
      {step === "bag" && (
        <div className="shipping-progress">
          <p>
            <Truck aria-hidden="true" />
            {shipping === 0 ? "Free shipping unlocked" : `Add ${money(1000 - sum)} more for free shipping`}
          </p>
          <progress aria-label="Progress toward free shipping" value={Math.min(sum, 1000)} max={1000} />
        </div>
      )}
      {rows.map(product => (
        <CartItem key={product.id} product={product} quantity={cart[product.id]}
          editable={step === "bag"} onChangeQuantity={changeQuantity} />
      ))}
      {step === "bag" && (
        <div className="line cart-links">
          <button onClick={onClose}>Continue shopping</button>
          <button onClick={clear}>Clear bag</button>
        </div>
      )}
      <OrderSummary sum={sum} discount={discount} shipping={shipping} />
      <p className="demo-note">Demo only. No real orders or payments.</p>
      <button className="primary wide" onClick={step === "bag" ? onReview : onConfirm}>
        {step === "bag" ? "Review order" : "Confirm demo order"}
        <ArrowRight />
      </button>
    </>
  );
}
