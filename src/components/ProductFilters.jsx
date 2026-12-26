import React from "react";
import { SlidersHorizontal } from "lucide-react";
import { categories } from "../data/products.js";

export default function ProductFilters({ filterState, count, expanded, onToggle, onChange, onReset }) {
  const activeCount = [filterState.stock, filterState.min !== "", filterState.max !== ""].filter(Boolean).length;
  const invalidRange = filterState.min !== "" && filterState.max !== "" && Number(filterState.min) > Number(filterState.max);

  return (
    <>
      <div className="tools">
        <h2 className="catalog-heading">
          {filterState.favorites ? "Wishlist" : filterState.query ? "Search results" : filterState.cat ? categories[filterState.cat] : "Shop all"}
          <span className="product-count" role="status">{count} {count === 1 ? "product" : "products"}</span>
        </h2>
        <button aria-expanded={expanded} aria-controls="catalog-filters" onClick={onToggle}>
          <SlidersHorizontal /> Filters
          {activeCount > 0 && <span className="filter-indicator">({activeCount})</span>}
        </button>
        <select aria-label="Sort products" value={filterState.sort} onChange={e => onChange({ sort: e.target.value })}>
          <option value="featured">Featured</option>
          <option value="low">Price ↑</option>
          <option value="high">Price ↓</option>
        </select>
      </div>
      <div className="filters" id="catalog-filters" hidden={!expanded}>
        <label className="stock-filter">
          <input type="checkbox" checked={filterState.stock} onChange={() => onChange({ stock: !filterState.stock })} />
          In stock only
        </label>
        {["min", "max"].map(key => (
          <label key={key}>
            {key === "min" ? "Min price ($)" : "Max price ($)"}
            <input type="number" min="0" value={filterState[key]} placeholder={key === "min" ? "0" : "Any"}
              aria-invalid={invalidRange} aria-describedby={invalidRange ? "price-error" : undefined}
              onChange={e => onChange({ [key]: e.target.value })} />
          </label>
        ))}
        <button onClick={() => onChange({ min: "", max: 499 })}>Under $500</button>
        <button onClick={() => onChange({ min: 501, max: "" })}>Over $500</button>
        <button onClick={onReset}>Reset all</button>
        {invalidRange && <p className="filter-error" role="alert" id="price-error">Minimum price cannot be higher than maximum price.</p>}
      </div>
    </>
  );
}
