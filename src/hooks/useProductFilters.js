import { useState } from "react";
import { display, categories } from "../data/products.js";
import { filterCatalog } from "../utils/catalog.js";

const initialFilters = {
  query: "", cat: 0, stock: false, min: "", max: "",
  sort: "featured", favorites: false,
};

export function useProductFilters(saved) {
  const [filterState, setFilterState] = useState(initialFilters);
  const [expanded, setExpanded] = useState(false);
  const f = filterState;
  const list = filterCatalog(display, categories, f, saved);

  function reset() {
    setFilterState(initialFilters);
    setExpanded(false);
  }

  return {
    filterState, expanded, list, focused: f.favorites || f.query || f.cat,
    change: changes => setFilterState(previous => ({ ...previous, ...changes })),
    toggleExpanded: () => setExpanded(previous => !previous),
    toggleWishlist: () => setFilterState(previous => ({ ...initialFilters, favorites: !previous.favorites })),
    chooseCategory: cat => setFilterState({ ...initialFilters, cat }),
    reset,
  };
}
