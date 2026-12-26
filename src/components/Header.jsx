import React from "react";
import { Truck, Search, Sun, Moon, Heart, ShoppingBag, LayoutGrid, Monitor,
  Smartphone, Headphones, Watch, Camera, Mouse } from "lucide-react";
import { categories } from "../data/products.js";

const icons = [LayoutGrid, Monitor, Smartphone, Headphones, Watch, Camera, Mouse];

export default function Header({ dark, query, isWishlist, wishlistCount, cartCount,
  activeCategory, onReset, onSearch, onToggleTheme, onToggleWishlist,
  onOpenCart, onCategoryChange }) {
  return (
    <>
      <div className="promo">
        <Truck size={16} /> Free shipping from $1,000 <span>•</span> 10% off
        orders from $1,500
      </div>
      <header>
        <div className="wrap head">
          <button
            className="brand"
            onClick={onReset}
          >
            <i aria-hidden="true" />
            Tech<span>Store</span>
          </button>
          <label className="search">
            <Search />
            <input
              type="search"
              aria-label="Search products"
              placeholder="Search products"
              value={query}
              onChange={(e) => onSearch(e.target.value)}
            />
          </label>
          <div className="actions">
            <button aria-label="Toggle theme" aria-pressed={dark} onClick={onToggleTheme}>
              {dark ? <Sun /> : <Moon />}
            </button>
            <button
              aria-label="Wishlist"
              aria-pressed={isWishlist}
              onClick={onToggleWishlist}
            >
              <Heart />
              {wishlistCount > 0 && <b>{wishlistCount}</b>}
            </button>
            <button
              className="bag"
              aria-label="Open shopping bag" aria-describedby="bag-count"
              onClick={onOpenCart}
            >
              <ShoppingBag />
              <span className="bag-label">Bag</span>
              <b aria-hidden="true">{cartCount}</b>
              <span className="sr-only" id="bag-count">{cartCount} items</span>
            </button>
          </div>
        </div>
        <nav className="wrap" aria-label="Product categories">
          {categories.map((x, i) => {
            const Icon = icons[i];
            return (
              <button
                key={x}
                aria-pressed={!isWishlist && activeCategory === i}
                onClick={() => onCategoryChange(i)}
              >
                <Icon />
                {x}
              </button>
            );
          })}
        </nav>
      </header>
    </>
  );
}
