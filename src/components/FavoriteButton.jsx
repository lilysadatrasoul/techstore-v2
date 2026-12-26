import React from "react";
import { Heart } from "lucide-react";

export default function FavoriteButton({ product, liked, onToggle }) {
  return (
    <button className="heart" aria-label={"Save " + product.name}
      aria-pressed={liked} onClick={() => onToggle(product)}>
      <Heart fill={liked ? "currentColor" : "none"} />
    </button>
  );
}
