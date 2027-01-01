# HarEvent — Mini Event & Vendor Listing Homepage

Full-stack event and vendor discovery homepage built for the **HarEvent LLP Full Stack Developer Intern** pre-interview task.

## Live Links
- **Live Demo**: https://harevent-listing.onrender.com
- **Live Vendors API**: https://harevent-listing.onrender.com/api/vendors
- **GitHub Repository**: https://github.com/Renukaaapatil/harevent-listing

> Note: Hosted on Render's free tier, so the first request after idle time may take ~30–60 seconds to wake up.

## Features Implemented

### 1. Homepage UI
- **Responsive Design**: Mobile-first layout optimized for phones, tablets, and desktops.
- **Sticky Header**: Brand logo, navigation links, live **vendor name search bar**, and **"Login as Customer" / "Login as Vendor"** buttons (plus a responsive mobile drawer).
- **Hero Banner Search Filters**: Three functional dropdown filters for **Event**, **Vendor Category**, and **City**, plus quick-filter chips and a one-click reset.
- **Live Total Vendor Count**: Displayed in the hero pill, marketplace stats strip, and listing toolbar (`Showing X of Y vendors`).
- **Horizontally Scrollable Top Vendors Section**: Snap-scrolling spotlight carousel with smooth left/right navigation arrows featuring top-rated brands.
- **Vendor Listing Grid**: 12 curated vendors (double the 6-card minimum) with custom images, names, categories, cities, ratings, event tags, starting prices, quick **View Details** modal, and direct WhatsApp inquiry icons.
- **Browse by Event Occasion**: Interactive occasion cards that filter the vendor API and scroll straight to matching listings.

### 2. Functional Features
- **Header Vendor Name Search**: Debounced live search synced with the backend `GET /api/vendors?search=...` endpoint.
- **WhatsApp Click-to-Chat Integration**: Floating WhatsApp button plus per-vendor inquiry links using `https://wa.me/<phone>?text=<prefilled-message>`.
- **Customer & Vendor Login Modal**: Opens from either header button (with role switcher tabs, password visibility toggle, inline validation, and demo session state backed by `POST /api/login`). Full authentication is intentionally simulated in demo mode.

### 3. Backend API (Node.js + Express + JSON)
- Sample dataset stored in `server/data/vendors.json` (12 Indian event vendors across 6 categories, 5 event types, and 5 cities).
- REST endpoints:
  - `GET /api/health` — Server health check.
  - `GET /api/meta` — Returns `totalVendors`, `topVendorCount`, `avgRating`, and unique filter options (`events`, `categories`, `cities`).
  - `GET /api/vendors` — Supports query params:
    - `search` — Case-insensitive match against vendor name, category, city, neighborhood, tagline, and events.
    - `event` — Exact match within the vendor's `events` array.
    - `category` — Exact match on vendor category.
    - `city` — Exact match on vendor city.
    - `featured` — Set to `true` to return only Top Brands.
    - `sort` — `recommended`, `rating`, `price_asc`, `price_desc`, or `name`.
  - `GET /api/vendors/:id` — Returns full profile details for a single vendor.
  - `POST /api/login` — Mock login endpoint validating role, email format, and password length, returning a demo session object.

## Technologies Used
- **Frontend**: React 19, Vite 6, Lucide React icons, modern responsive CSS3 (custom properties, CSS Grid, Flexbox, scroll-snap carousel)
- **Backend**: Node.js, Express 5, CORS
- **Data Store**: Local JSON file (`server/data/vendors.json`)
- **Fonts**: Playfair Display & Plus Jakarta Sans (Google Fonts)

## Project Structure

```text
harevent-listing/
├── public/
│   └── images/              # Locally bundled hero & vendor images
├── server/
│   ├── data/
│   │   └── vendors.json     # Sample JSON vendor dataset (12 records)
│   └── index.js             # Express REST API + static SPA serving
├── src/
│   ├── components/          # Modular React UI components
│   ├── styles/
│   │   └── main.css         # Responsive editorial design system
│   ├── utils/
│   │   └── format.js        # INR formatting & WhatsApp link builder
│   ├── App.jsx              # State, debounced search & API orchestration
│   └── main.jsx             # React entry point
├── index.html
├── package.json
├── render.yaml              # Ready-to-deploy Render blueprint
└── vite.config.js           # Dev proxy (/api -> http://localhost:5000)
```

## Setup & Run Locally

### Prerequisites
- Node.js **v18+** (tested on v24)
- npm **v9+**

### 1. Install dependencies
```bash
npm install
```

### 2. Run in development mode (Frontend + Backend together)
```bash
npm run dev
```
- **Frontend (Vite)**: http://localhost:5173 (proxies `/api/*` to port `5000`)
- **Backend (Express API)**: http://localhost:5000/api/vendors

### 3. Build & run in production mode (single server)
```bash
npm run build
npm start
```
Then open http://localhost:5000 — Express serves both the REST API and the compiled React app from `dist/`.

## How the Search & Vendor API Work (Interview Notes)

1. **Initial Load**:
   - On mount, `App.jsx` calls `GET /api/meta` and `GET /api/vendors?featured=true&sort=rating` in parallel to populate the total vendor count, dropdown filter options (`events`, `categories`, `cities`), and the horizontally scrollable Top Brands carousel.
2. **Debounced Live Search**:
   - Typing into the header search bar updates `searchQuery` immediately for smooth UX, while a `useEffect` timer debounces the value for `240ms` into `debouncedSearch` so we avoid firing unnecessary API calls on every keystroke.
3. **Combined Filtering & Cancellation**:
   - Whenever `debouncedSearch`, `filters` (`event`, `category`, `city`), or `sort` changes, `App.jsx` constructs a query string via `URLSearchParams` and fetches `GET /api/vendors?...` using an `AbortController`. If the user changes a filter mid-request, the stale request is aborted to prevent race conditions.
4. **Backend Filtering Pipeline**:
   - In `server/index.js`, `GET /api/vendors` reads `server/data/vendors.json`, normalizes query parameters to lowercase, filters records using predicate checks across `search`, `event`, `category`, `city`, and `featured`, applies the requested `sort` comparator, and returns `{ totalAll, count, vendors, filters }`.
5. **Total vs. Filtered Count**:
   - Returning both `totalAll` (all records in JSON) and `count` (records matching current filters) lets the UI keep the hero/stats total accurate while showing `Showing X of Y vendors` in the listing toolbar.

## Deployment Note

This project includes a `render.yaml` blueprint so it can be deployed directly to [Render](https://render.com) (build command: `npm install && npm run build`, start command: `npm start`).
