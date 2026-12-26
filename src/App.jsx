import React, { useRef, useState } from "react";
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
  const [cartNotice, setCartNotice] = useState("");
  const [wishlistNotice, setWishlistNotice] = useState("");
  const openerRef = useRef(null);
  const cartState = useCart();
  const filters = useProductFilters(saved);
  const { filterState, list } = filters;

  function openPanel(next) {
    if (!panel) openerRef.current = document.activeElement;
    if (next === "bag") setCartNotice("");
    setPanel(next);
  }

  function closePanel() {
    setPanel(null);
    setCartNotice("");
    requestAnimationFrame(() => {
      if (openerRef.current?.isConnected && !openerRef.current.disabled) {
        openerRef.current.focus();
      } else {
        document.querySelector("[aria-label='Open shopping bag']")?.focus();
      }
    });
  }

  function addProduct(product) {
    if (!product.stock) return;
    if (!panel) openerRef.current = document.activeElement;
    cartState.changeQuantity(product, 1);
    setCartNotice(product.name + " added to your bag");
    setPanel("bag");
  }

  function toggleFavorite(product) {
    const liked = saved.includes(product.id);
    setSaved(previous => previous.includes(product.id)
      ? previous.filter(id => id !== product.id)
      : [...previous, product.id]);
    setWishlistNotice(liked ? product.name + " removed from wishlist" : product.name + " saved to wishlist");
  }

  function resetHome() {
    filters.reset();
    setSlide(0);
    window.scrollTo(0, 0);
  }

  function confirmOrder() {
    cartState.clear();
    setCartNotice("");
    setPanel("done");
  }

  const displayedCartState = {
    ...cartState,
    changeQuantity: (product, delta) => {
      cartState.changeQuantity(product, delta);
      setCartNotice("");
    },
    clear: () => { cartState.clear(); setCartNotice(""); },
  };

  return (
    <div className={dark ? "store dark" : "store"}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header dark={dark} query={filterState.query} isWishlist={filterState.favorites}
        wishlistCount={saved.length} cartCount={cartState.count}
        activeCategory={filterState.cat} onReset={resetHome}
        onSearch={query => filters.change({ query })}
        onToggleTheme={() => setDark(previous => !previous)}
        onToggleWishlist={filters.toggleWishlist}
        onOpenCart={() => openPanel("bag")}
        onCategoryChange={filters.chooseCategory} />
      <div className="sr-only" role="status">{wishlistNotice}</div>
      <main className="wrap" id="main-content" tabIndex={-1}>
        <h1 className="sr-only">TechStore — Electronics and accessories</h1>
        {!filters.focused && <Hero slide={slide} onSlideChange={setSlide} onOpenProduct={openPanel} />}
        <ProductFilters filterState={filterState} count={list.length}
          expanded={filters.expanded} onToggle={filters.toggleExpanded}
          onChange={filters.change} onReset={filters.reset} />
        <ProductGrid list={list} saved={saved} isWishlist={filterState.favorites}
          onView={openPanel} onAdd={addProduct}
          onToggleFavorite={toggleFavorite} onReset={filters.reset} />
        <footer>TechStore · Interactive demo. All products and prices are fictional.</footer>
      </main>
      {panel && (
        <Panel key={panel.id || panel} title={panel.name || panelTitles[panel]}
          close={closePanel} back={panel === "review" ? () => openPanel("bag") : null}>
          {panel.id ? (
            <ProductDetail product={panel} liked={saved.includes(panel.id)}
              onToggleFavorite={toggleFavorite} onAdd={addProduct} />
          ) : (
            <CartPanel step={panel} cartState={displayedCartState} notice={cartNotice}
              onClose={closePanel} onReview={() => openPanel("review")} onConfirm={confirmOrder} />
          )}
        </Panel>
      )}
    </div>
  );
}
