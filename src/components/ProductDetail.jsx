import React from "react";
import { money } from "../utils/formatCurrency.js";
import FavoriteButton from "./FavoriteButton.jsx";

export default function ProductDetail({ product, liked, onToggleFavorite, onAdd }) {
  return (
    <>
      <div className="detail">
        <img src={product.img} alt={product.type} />
        <FavoriteButton product={product} liked={liked} onToggle={onToggleFavorite} />
      </div>
      <h3>{money(product.price)}</h3>
      <b>{product.spec}</b>
      <p>{product.description}</p>
      <button
        className="primary wide"
        disabled={!product.stock}
        onClick={() => onAdd(product)}
      >
        {product.stock ? "Add to bag" : "Out of stock"}
      </button>
    </>
  );
}
