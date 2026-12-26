import React from "react";
import ProductCard from "./ProductCard.jsx";

export default function ProductGrid({ list, saved, isWishlist, onView, onAdd, onToggleFavorite, onReset }) {
  return (
    <>
      <div id="productList">
        {list.map(product => (
          <ProductCard key={product.id} product={product}
            liked={saved.includes(product.id)} onView={onView} onAdd={onAdd}
            onToggleFavorite={onToggleFavorite} />
        ))}
      </div>
      {!list.length && (
        <div className="empty">
          <h3>
            {isWishlist && !saved.length
              ? "Save products with the heart icon."
              : "No products match your filters."}
          </h3>
          <button className="primary" onClick={onReset}>
            Browse all products
          </button>
        </div>
      )}
    </>
  );
}
