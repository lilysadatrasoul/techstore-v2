import React from "react";
import ProductCard from "./ProductCard.jsx";

export default function ProductGrid({ list, saved, isWishlist, onView, onAdd, onToggleFavorite, onReset }) {
  return (
    <>
      <div id="productList">
        {list.map(product => (
          <ProductCard key={product.id} product={product} liked={saved.includes(product.id)}
            onView={onView} onAdd={onAdd} onToggleFavorite={onToggleFavorite} />
        ))}
      </div>
      {!list.length && (
        <div className="empty">
          <h3>{isWishlist && !saved.length ? "Your wishlist is empty" : "No products match your filters"}</h3>
          <p>{isWishlist && !saved.length ? "Save products using the heart icon." : "Try a different search or reset your filters."}</p>
          <button className="primary" onClick={onReset}>Browse all products</button>
        </div>
      )}
    </>
  );
}
