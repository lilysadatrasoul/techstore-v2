import React from "react";
import { Plus } from "lucide-react";
import { money } from "../utils/formatCurrency.js";
import FavoriteButton from "./FavoriteButton.jsx";

export default function ProductCard({ product, liked, onView, onAdd, onToggleFavorite }) {
  return (
    <article className="product-card">
      <button className="photo" aria-label={"View " + product.name} onClick={() => onView(product)}>
        <img src={product.img} alt={product.name} loading="lazy" decoding="async" />
      </button>
      <FavoriteButton product={product} liked={liked} onToggle={onToggleFavorite} />
      {!product.stock && <small className="tag">Sold out</small>}
      <div className="info">
        <small>{product.type}</small>
        <h3 className="product-name">
          <button className="name" onClick={() => onView(product)}>{product.name}</button>
        </h3>
        <p className="product-spec">{product.spec}</p>
        <div className="line card-actions">
          <strong className="price">{money(product.price)}</strong>
          <button className="add" disabled={!product.stock}
            aria-label={"Add " + product.name} onClick={() => onAdd(product)}>
            {product.stock ? <><Plus /> Add</> : "Sold out"}
          </button>
        </div>
      </div>
    </article>
  );
}
