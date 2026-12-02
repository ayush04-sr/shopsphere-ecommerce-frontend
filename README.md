# ShopSphere — E-commerce Frontend

A frontend-only shopping website built with React, Vite, React Router and CSS.

## Features
- Responsive storefront with hero section and category navigation
- Product listing, search, category filter and sorting
- Product detail pages
- Shopping cart with quantity controls and persisted LocalStorage data
- Wishlist with LocalStorage persistence
- Mock checkout confirmation (no real payment processing)
- Mobile-friendly navigation

## Requirements
- Node.js (LTS recommended)
- npm

## Run on Windows
1. Extract the ZIP.
2. Open the extracted `shopsphere-ecommerce-frontend` folder in VS Code.
3. Open the VS Code terminal.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL printed in the terminal (usually `http://localhost:5173`).

## Important
This is a frontend-only learning project. Products are sample data in `src/data/products.js`.
Cart and wishlist are saved in the browser's LocalStorage. Checkout is a demonstration only:
there is no backend, database, account system, or real payment gateway.

## Suggested learning order
1. `src/App.jsx` — understand the routes and shared layout.
2. `src/components/Navbar.jsx` — understand navigation and React Router links.
3. `src/pages/Home.jsx` — understand reusable product cards and sections.
4. `src/context/ShopContext.jsx` — understand Context API and LocalStorage.
5. `src/pages/Products.jsx` — understand search, filtering and sorting.
6. `src/pages/Cart.jsx` — understand quantities and derived totals.
