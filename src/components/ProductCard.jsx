import React from "react";
import { Plus } from "lucide-react";
import { money } from "../utils/formatCurrency.js";
import FavoriteButton from "./FavoriteButton.jsx";

export default function ProductCard({ product: p, liked, onView, onAdd, onToggleFavorite }) {
  return (
    <article className="product-card">
      <button
        className="photo"
        aria-label={"View " + p.name}
        onClick={() => onView(p)}
      >
        <img src={p.img} alt={p.type} />
      </button>
      <FavoriteButton product={p} liked={liked} onToggle={onToggleFavorite} />
      {!p.stock && <small className="tag">Sold out</small>}
      <div className="info">
        <small>{p.type}</small>
        <button className="name" onClick={() => onView(p)}>
          {p.name}
        </button>
        <div className="line">
          <strong>{money(p.price)}</strong>
          <button
            className="add"
            disabled={!p.stock}
            aria-label={"Add " + p.name}
            onClick={() => onAdd(p)}
          >
            <Plus />
          </button>
        </div>
      </div>
    </article>
  );
}
