# TechStore v2 — React storefront
An interactive, responsive electronics storefront built with React, Vite, and plain CSS.

## Run locally
Requires a Node.js version supported by Vite 7 (20.19+ or 22.12+).
```sh
npm ci
npm run dev
```
Open the URL printed by Vite.

## Project structure
- `index.html`: HTML entry point
- `src/main.jsx`: React bootstrap and global styles
- `src/App.jsx`: composition and coordination of page state
- `src/components/`: separate UI components for header, hero, filters, cards and cart
- `src/hooks/`: cart logic, catalog filters and persistent state
- `src/data/`: product catalog
- `src/utils/`: currency formatting
- `src/styles/`: CSS
- `src/assets/images/`: product images
- `dist/index.html`: standalone production demo (generated, not the source)

## Tests

Run `npm test` to verify catalog filtering and cart calculations.

## Build
```sh
npm run build
```

Open `dist/index.html` directly for the self-contained preview, or use `npm run preview`.

## Features
Search, category and price filters, stock filters, sorting, wishlist, shopping bag, dark mode and local storage.
All products, prices and checkout interactions are fictional demonstrations. No payments, real orders, or backend are connected.

## Interface design
The espresso/copper palette uses separate design tokens in `src/styles/tokens.css`.
The storefront uses a restrained, product-led hero, consistent control sizes, visible keyboard focus,
responsive cards with specifications, and live cart totals. Price-range errors and empty results are
handled explicitly. Checkout remains a local demo; no simulated loading or fabricated customer claims.
