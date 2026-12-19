# Paradise Nursery

Paradise Nursery is an online houseplant shop built with React and Redux Toolkit.
Visitors land on a home page, browse plants grouped into categories, add them to a
shopping cart, and manage the cart (change quantities, remove items, see totals).

## Features

- Landing page with company name, background image and a **Get Started** button
- About Us section describing the company
- Product listing with 3 categories (Air Purifying, Aromatic, Low Light), 6 plants each
- "Add to Cart" buttons that disable once a plant is in the cart
- Navbar (Home, Plants, Cart) with a live cart item count
- Cart page with per-item subtotal, overall total, +/- quantity buttons, delete,
  Checkout ("Coming Soon") and Continue Shopping

## Project structure

```
src/
  main.jsx
  store.jsx
  App.jsx
  App.css
  AboutUs.jsx
  ProductList.jsx
  CartItem.jsx
  CartSlice.jsx
```

## Run locally

```bash
npm create vite@latest paradise-nursery -- --template react
cd paradise-nursery
npm install @reduxjs/toolkit react-redux
# copy the files above into src/
npm run dev
```
