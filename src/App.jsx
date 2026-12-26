import React, { useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import ProductFilters from "./components/ProductFilters.jsx";
import ProductGrid from "./components/ProductGrid.jsx";
import Panel from "./components/Panel.jsx";
import ProductDetail from "./components/ProductDetail.jsx";
import CartPanel from "./components/CartPanel.jsx";
import { usePersistentState } from "./hooks/usePersistentState.js";
import { useCart } from "./hooks/useCart.js";
import { useProductFilters } from "./hooks/useProductFilters.js";

const panelTitles = { bag: "Shopping bag", review: "Review order", done: "Demo complete" };

export default function App() {
  const [dark, setDark] = usePersistentState("dark", false);
  const [saved, setSaved] = usePersistentState("saved", []);
  const [slide, setSlide] = useState(0);
  const [panel, setPanel] = useState(null);
  const cartState = useCart();
  const filters = useProductFilters(saved);
  const { filterState, list } = filters;
  const closePanel = () => setPanel(null);

  function addProduct(product) {
    if (!product.stock) return;
    cartState.changeQuantity(product, 1);
    setPanel("bag");
  }

  function toggleFavorite(product) {
    setSaved(previous => previous.includes(product.id)
      ? previous.filter(id => id !== product.id)
      : [...previous, product.id]);
  }

  function resetHome() {
    filters.reset();
    setSlide(0);
    window.scrollTo(0, 0);
  }

  function confirmOrder() {
    cartState.clear();
    setPanel("done");
  }

  return (
    <div className={dark ? "store dark" : "store"}>
      <Header dark={dark} query={filterState.query} isWishlist={filterState.favorites}
        wishlistCount={saved.length} cartCount={cartState.count}
        activeCategory={filterState.cat} onReset={resetHome}
        onSearch={query => filters.change({ query })}
        onToggleTheme={() => setDark(previous => !previous)}
        onToggleWishlist={filters.toggleWishlist}
        onOpenCart={() => setPanel("bag")}
        onCategoryChange={filters.chooseCategory} />
      <main className="wrap">
        {!filters.focused && <Hero slide={slide} onSlideChange={setSlide} onOpenProduct={setPanel} />}
        <ProductFilters filterState={filterState} count={list.length}
          expanded={filters.expanded} onToggle={filters.toggleExpanded}
          onChange={filters.change} onReset={filters.reset} />
        <ProductGrid list={list} saved={saved} isWishlist={filterState.favorites}
          onView={setPanel} onAdd={addProduct}
          onToggleFavorite={toggleFavorite} onReset={filters.reset} />
        <footer>TechStore · Interactive demo. All products and prices are fictional.</footer>
      </main>
      {panel && (
        <Panel key={panel.id || panel} title={panel.name || panelTitles[panel]}
          close={closePanel} back={panel === "review" ? () => setPanel("bag") : null}>
          {panel.id ? (
            <ProductDetail product={panel} liked={saved.includes(panel.id)}
              onToggleFavorite={toggleFavorite} onAdd={addProduct} />
          ) : (
            <CartPanel step={panel} cartState={cartState} onClose={closePanel}
              onReview={() => setPanel("review")} onConfirm={confirmOrder} />
          )}
        </Panel>
      )}
    </div>
  );
}
