import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Heart,
  Search,
  Moon,
  Sun,
  ShoppingBag,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
  Truck,
  Check,
  X,
  Plus,
  Minus,
  Trash2,
  ArrowLeft,
  Monitor,
  Smartphone,
  Headphones,
  Watch,
  Camera,
  Mouse,
  LayoutGrid,
} from "lucide-react";
import "@fontsource-variable/dm-sans";
import "./style.css";
const imgs = import.meta.glob("./images/*.webp", {
  eager: true,
  import: "default",
});
const categories = [
  "All tech",
  "Computers",
  "Phones & tablets",
  "Audio",
  "Wearables",
  "Cameras",
  "Accessories",
];
const icons = [
  LayoutGrid,
  Monitor,
  Smartphone,
  Headphones,
  Watch,
  Camera,
  Mouse,
];
const products = [
  [
    "AeroBook Pro 14",
    "Laptop",
    1200,
    1,
    "14″ OLED · 16 GB RAM · 512 GB SSD",
    "A lightweight aluminum laptop for editing, design and everyday work.",
  ],
  [
    "Nova X Pro",
    "Phone",
    800,
    2,
    "6.5″ OLED · 256 GB · 5G",
    "A bright display and a triple camera system for photos on the go.",
  ],
  [
    "Studio One",
    "Headphones",
    150,
    3,
    "Wireless · Noise cancelling · 32 h",
    "Soft over-ear cushions and active noise cancellation for focused listening.",
  ],
  [
    "Pulse Watch S",
    "Smart watch",
    300,
    4,
    "GPS · 44 mm · OLED",
    "Keep your schedule, workouts and music within reach.",
  ],
  [
    "Type Mini",
    "Keyboard",
    120,
    6,
    "Mechanical · USB-C · Bluetooth",
    "Compact mechanical keys leave more room for your mouse.",
  ],
  [
    "Arc Silent",
    "Mouse",
    50,
    6,
    "Wireless · 4000 DPI · USB-C",
    "A sculpted shape and quiet switches for long sessions.",
  ],
  [
    "Vista 27 4K",
    "Monitor",
    600,
    1,
    "27″ IPS · 4K · 60 Hz",
    "A spacious desktop display for side-by-side windows and detailed visuals.",
  ],
  [
    "Canvas Air",
    "Tablet",
    450,
    2,
    "11″ · 128 GB · Wi-Fi",
    "A portable sketchbook with a pressure-sensitive stylus.",
  ],
  [
    "Echo Go",
    "Speaker",
    200,
    3,
    "Bluetooth · 20 W · 16 h",
    "Room-filling sound in a portable fabric housing.",
  ],
  [
    "Focus M2",
    "Camera",
    950,
    5,
    "24 MP · 4K video · 35 mm lens",
    "A mirrorless camera with tactile controls and a compact prime lens.",
  ],
].map(([name, type, price, category, spec, description], i) => ({
  id: i + 1,
  name,
  type,
  price,
  category,
  spec,
  description,
  stock: ![3, 5, 8, 10].includes(i + 1),
  img: imgs["./images/" + i + ".webp"],
}));
const display = [1, 2, 4, 9, 3, 7, 5, 8, 6, 10].map((i) => products[i - 1]);
const slides = [
  [1, "AeroBook Pro 14", "Power meets portability."],
  [2, "Nova X Pro", "A new perspective on mobile."],
  [4, "Pulse Watch S", "Your day at a glance."],
];
const money = (x) =>
  x.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
function persist(k, defaultValue) {
  const [value, set] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("ts2." + k)) ?? defaultValue;
    } catch {
      return defaultValue;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("ts2." + k, JSON.stringify(value));
    } catch {}
  }, [value, k]);
  return [value, set];
}
function Panel({ title, children, close, back }) {
  const ref = useRef();
  useEffect(() => {
    const d = ref.current;
    d.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      d.close();
      document.body.style.overflow = "";
    };
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={close}
      onClick={(e) => {
        if (
          e.target === ref.current &&
          e.clientX < ref.current.getBoundingClientRect().left
        )
          close();
      }}
    >
      <div className="bar">
        {back && (
          <button aria-label="Back to cart" onClick={back}>
            <ArrowLeft />
          </button>
        )}
        <h2>{title}</h2>
        <button aria-label="Close panel" onClick={close}>
          <X />
        </button>
      </div>
      {children}
    </dialog>
  );
}
const clean = {
  query: "",
  cat: 0,
  stock: false,
  min: "",
  max: "",
  sort: "featured",
  favorites: false,
};
function App() {
  const [dark, theme] = persist("dark", false),
    [cart, update] = persist("bag", {}),
    [saved, save] = persist("saved", []);
  const [f, apply] = useState(clean),
    [slide, show] = useState(0),
    [panel, open] = useState(null),
    [filters, expand] = useState(false);
  const filter = (changes) => apply({ ...f, ...changes });
  const [id, title, sub] = slides[slide],
    hero = products[id - 1];
  const rows = products.filter((p) => cart[p.id] > 0 && p.stock);
  const sum = rows.reduce((s, p) => s + p.price * cart[p.id], 0),
    count = rows.reduce((s, p) => s + cart[p.id], 0);
  const discount = sum >= 1500 ? sum * 0.1 : 0,
    shipping = sum && sum - discount < 1000 ? 50 : 0;
  function amount(p, delta) {
    update({ ...cart, [p.id]: Math.max(0, (cart[p.id] || 0) + delta) });
  }
  function add(p) {
    if (!p.stock) return;
    amount(p, 1);
    open("bag");
  }
  function favorite(p) {
    const liked = saved.includes(p.id);
    return (
      <button
        className="heart"
        aria-label={"Save " + p.name}
        aria-pressed={liked}
        onClick={() =>
          save(liked ? saved.filter((i) => i !== p.id) : [...saved, p.id])
        }
      >
        <Heart fill={liked ? "currentColor" : "none"} />
      </button>
    );
  }
  const list = display.filter(
    (p) =>
      (!f.cat || p.category === f.cat) &&
      (!f.favorites || saved.includes(p.id)) &&
      (!f.stock || p.stock) &&
      p.price >= Number(f.min) &&
      (f.max === "" || p.price <= Number(f.max)) &&
      [p.name, p.type, p.spec, categories[p.category]]
        .join(" ")
        .toLowerCase()
        .includes(f.query.trim().toLowerCase()),
  );
  if (f.sort !== "featured")
    list.sort((a, b) => (a.price - b.price) * (f.sort === "low" ? 1 : -1));
  const focused = f.favorites || f.query || f.cat;
  function reset() {
    apply(clean);
    expand(false);
  }
  const close = () => open(null);
  return (
    <div className={dark ? "store dark" : "store"}>
      <div className="promo">
        <Truck size={16} /> Free shipping from $1,000 <span>•</span> 10% off
        orders from $1,500
      </div>
      <header>
        <div className="wrap head">
          <button
            className="brand"
            onClick={() => {
              reset();
              show(0);
              window.scrollTo(0, 0);
            }}
          >
            <i />
            Tech<span>Store</span>
          </button>
          <label className="search">
            <Search />
            <input
              type="search"
              aria-label="Search products"
              placeholder="Search products and accessories"
              value={f.query}
              onChange={(e) => filter({ query: e.target.value })}
            />
          </label>
          <div className="actions">
            <button aria-label="Toggle theme" onClick={() => theme(!dark)}>
              {dark ? <Sun /> : <Moon />}
            </button>
            <button
              aria-label="Wishlist"
              aria-pressed={f.favorites}
              onClick={() => apply({ ...clean, favorites: !f.favorites })}
            >
              <Heart />
              {saved.length > 0 && <b>{saved.length}</b>}
            </button>
            <button
              className="bag"
              aria-label="Open shopping bag"
              onClick={() => open("bag")}
            >
              <ShoppingBag />
              <span>Bag</span>
              <b>{count}</b>
            </button>
          </div>
        </div>
        <nav className="wrap">
          {categories.map((x, i) => {
            const Icon = icons[i];
            return (
              <button
                key={x}
                aria-pressed={!f.favorites && f.cat === i}
                onClick={() => apply({ ...clean, cat: i })}
              >
                <Icon />
                {x}
              </button>
            );
          })}
        </nav>
      </header>
      <main className="wrap">
        {!focused && (
          <section className={"hero slide" + slide}>
            <div className="copy">
              <small>Featured tech</small>
              <h1>{title}</h1>
              <p>{sub}</p>
              <button className="primary" onClick={() => open(hero)}>
                Shop now <ArrowRight />
              </button>
            </div>
            <img key={id} src={hero.img} alt={title} />
            <div className="dots">
              {slides.map(([k, label], i) => (
                <button
                  key={k}
                  aria-label={label}
                  aria-pressed={slide === i}
                  onClick={() => show(i)}
                />
              ))}
            </div>
            <div className="arrows">
              <button
                aria-label="Previous"
                onClick={() => show((slide + 2) % 3)}
              >
                <ChevronLeft />
              </button>
              <button aria-label="Next" onClick={() => show((slide + 1) % 3)}>
                <ChevronRight />
              </button>
            </div>
          </section>
        )}
        <div className="tools">
          <h2>
            {f.favorites
              ? "Wishlist"
              : f.query
                ? "Search results"
                : f.cat
                  ? categories[f.cat]
                  : "Shop all"}{" "}
            <small>{list.length}</small>
          </h2>
          <button aria-expanded={filters} onClick={() => expand(!filters)}>
            <SlidersHorizontal />
            Filters{f.min || f.max || f.stock ? " •" : ""}
          </button>
          <select
            aria-label="Sort products"
            value={f.sort}
            onChange={(e) => filter({ sort: e.target.value })}
          >
            <option value="featured">Featured</option>
            <option value="low">Price ↑</option>
            <option value="high">Price ↓</option>
          </select>
        </div>
        {filters && (
          <div className="filters">
            <label>
              <input
                type="checkbox"
                checked={f.stock}
                onChange={() => filter({ stock: !f.stock })}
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
                value={f[x]}
                onChange={(e) => filter({ [x]: e.target.value })}
              />
            ))}
            <button onClick={() => filter({ min: "", max: 499 })}>
              Under $500
            </button>
            <button onClick={() => filter({ min: 501, max: "" })}>
              Over $500
            </button>
            <button onClick={reset}>Reset all</button>
          </div>
        )}
        <div id="productList">
          {list.map((p) => (
            <article key={p.id} className="product-card">
              <button
                className="photo"
                aria-label={"View " + p.name}
                onClick={() => open(p)}
              >
                <img src={p.img} alt={p.type} />
              </button>
              {favorite(p)}
              {!p.stock && <small className="tag">Sold out</small>}
              <div className="info">
                <small>{p.type}</small>
                <button className="name" onClick={() => open(p)}>
                  {p.name}
                </button>
                <div className="line">
                  <strong>{money(p.price)}</strong>
                  <button
                    className="add"
                    disabled={!p.stock}
                    aria-label={"Add " + p.name}
                    onClick={() => add(p)}
                  >
                    <Plus />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
        {!list.length && (
          <div className="empty">
            <h3>
              {f.favorites && !saved.length
                ? "Save products with the heart icon."
                : "No products match your filters."}
            </h3>
            <button className="primary" onClick={reset}>
              Browse all products
            </button>
          </div>
        )}
        <footer>
          TechStore · Interactive demo. All products and prices are fictional.
        </footer>
      </main>
      {panel && (
        <Panel
          key={panel.id || panel}
          title={
            panel.name ||
            {
              bag: "Shopping bag",
              review: "Review order",
              done: "Demo complete",
            }[panel]
          }
          close={close}
          back={panel === "review" ? () => open("bag") : null}
        >
          {panel.id ? (
            <>
              <div className="detail">
                <img src={panel.img} alt={panel.type} />
                {favorite(panel)}
              </div>
              <h3>{money(panel.price)}</h3>
              <b>{panel.spec}</b>
              <p>{panel.description}</p>
              <button
                className="primary wide"
                disabled={!panel.stock}
                onClick={() => add(panel)}
              >
                {panel.stock ? "Add to bag" : "Out of stock"}
              </button>
            </>
          ) : panel === "done" ? (
            <div className="empty">
              <Check />
              <h3>Demo order confirmed</h3>
              <p>No payment was taken or order sent.</p>
              <button className="primary" onClick={close}>
                Continue shopping
              </button>
            </div>
          ) : !rows.length ? (
            <div className="empty">
              <ShoppingBag />
              <h3>Your bag is empty</h3>
              <button className="primary" onClick={close}>
                Continue shopping
              </button>
            </div>
          ) : (
            <>
              {rows.map((p) => (
                <div key={p.id} className="item">
                  <img src={p.img} alt={p.type} />
                  <div>
                    <b>{p.name}</b>
                    {panel === "bag" ? (
                      <div className="qty">
                        <button
                          aria-label="Decrease"
                          onClick={() => amount(p, -1)}
                        >
                          <Minus />
                        </button>
                        {cart[p.id]}
                        <button
                          aria-label="Increase"
                          onClick={() => amount(p, 1)}
                        >
                          <Plus />
                        </button>
                        <button
                          aria-label="Remove"
                          onClick={() => amount(p, -cart[p.id])}
                        >
                          <Trash2 />
                        </button>
                      </div>
                    ) : (
                      <p>Qty {cart[p.id]}</p>
                    )}
                  </div>
                  <b>{money(p.price * cart[p.id])}</b>
                </div>
              ))}
              {panel === "bag" && (
                <div className="line">
                  <button onClick={close}>Continue shopping</button>
                  <button onClick={() => update({})}>Clear bag</button>
                </div>
              )}
              <section className="summary">
                <div className="line">
                  Subtotal<b>{money(sum)}</b>
                </div>
                <div className="line">
                  Discount<b>−{money(discount)}</b>
                </div>
                <div className="line">
                  Shipping<b>{shipping ? money(shipping) : "Free"}</b>
                </div>
                <div className="line" id="cartTotal">
                  Total<b>{money(sum - discount + shipping)}</b>
                </div>
              </section>
              <p>Demo only. No real orders or payments.</p>
              <button
                className="primary wide"
                onClick={() => {
                  if (panel === "bag") open("review");
                  else {
                    update({});
                    open("done");
                  }
                }}
              >
                {panel === "bag" ? "Review order" : "Confirm demo order"}
                <ArrowRight />
              </button>
            </>
          )}
        </Panel>
      )}
    </div>
  );
}
createRoot(document.querySelector("#root")).render(<App />);
