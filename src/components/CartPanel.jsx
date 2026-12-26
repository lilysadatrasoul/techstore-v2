import React from "react";
import { ArrowRight, Check, ShoppingBag } from "lucide-react";
import CartItem from "./CartItem.jsx";
import OrderSummary from "./OrderSummary.jsx";

export default function CartPanel({ step, cartState, onClose, onReview, onConfirm }) {
  const { cart, rows, sum, discount, shipping, changeQuantity, clear } = cartState;
  if (step === "done") {
    return (
      <div className="empty">
        <Check />
        <h3>Demo order confirmed</h3>
        <p>No payment was taken or order sent.</p>
        <button className="primary" onClick={onClose}>Continue shopping</button>
      </div>
    );
  }
  if (!rows.length) {
    return (
      <div className="empty">
        <ShoppingBag />
        <h3>Your bag is empty</h3>
        <button className="primary" onClick={onClose}>Continue shopping</button>
      </div>
    );
  }

  return (
    <>
      {rows.map(product => (
        <CartItem key={product.id} product={product} quantity={cart[product.id]}
          editable={step === "bag"} onChangeQuantity={changeQuantity} />
      ))}
      {step === "bag" && (
        <div className="line">
          <button onClick={onClose}>Continue shopping</button>
          <button onClick={clear}>Clear bag</button>
        </div>
      )}
      <OrderSummary sum={sum} discount={discount} shipping={shipping} />
      <p>Demo only. No real orders or payments.</p>
      <button className="primary wide" onClick={step === "bag" ? onReview : onConfirm}>
        {step === "bag" ? "Review order" : "Confirm demo order"}
        <ArrowRight />
      </button>
    </>
  );
}
