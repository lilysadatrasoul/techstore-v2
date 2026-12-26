import React from "react";
import { SlidersHorizontal } from "lucide-react";
import { categories } from "../data/products.js";

export default function ProductFilters({ filterState, count, expanded, onToggle, onChange, onReset }) {
  return (
    <>
      <div className="tools">
        <h2>
          {filterState.favorites
            ? "Wishlist"
            : filterState.query
              ? "Search results"
              : filterState.cat
                ? categories[filterState.cat]
                : "Shop all"}{" "}
          <small>{count}</small>
        </h2>
        <button aria-expanded={expanded} onClick={onToggle}>
          <SlidersHorizontal />
          Filters{filterState.min || filterState.max || filterState.stock ? " •" : ""}
        </button>
        <select
          aria-label="Sort products"
          value={filterState.sort}
          onChange={(e) => onChange({ sort: e.target.value })}
        >
          <option value="featured">Featured</option>
          <option value="low">Price ↑</option>
          <option value="high">Price ↓</option>
        </select>
      </div>
      {expanded && (
        <div className="filters">
          <label>
            <input
              type="checkbox"
              checked={filterState.stock}
              onChange={() => onChange({ stock: !filterState.stock })}
            />{" "}
            In stock only
          </label>
          {["min", "max"].map((x) => (
            <input
              key={x}
              type="number"
              aria-label={x}
              min="0"
              placeholder={x === "min" ? "Min $" : "Max $"}
              value={filterState[x]}
              onChange={(e) => onChange({ [x]: e.target.value })}
            />
          ))}
          <button onClick={() => onChange({ min: "", max: 499 })}>
            Under $500
          </button>
          <button onClick={() => onChange({ min: 501, max: "" })}>
            Over $500
          </button>
          <button onClick={onReset}>Reset all</button>
        </div>
      )}
    </>
  );
}
