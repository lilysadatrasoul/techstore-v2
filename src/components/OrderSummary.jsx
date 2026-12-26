import React from "react";
import { money } from "../utils/formatCurrency.js";

export default function OrderSummary({ sum, discount, shipping }) {
  return (
    <section className="summary">
      <div className="line">
        Subtotal<b>{money(sum)}</b>
      </div>
      <div className="line">
        Discount<b>−{money(discount)}</b>
      </div>
      <div className="line">
        Shipping<b>{shipping ? money(shipping) : "Free"}</b>
      </div>
      <div className="line" id="cartTotal">
        Total<b>{money(sum - discount + shipping)}</b>
      </div>
    </section>
  );
}
