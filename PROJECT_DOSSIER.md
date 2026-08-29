# The Tiffin Dispatch

## 1. Project Overview
* **Project Name**: The Tiffin Dispatch
* **Type**: Single-Page Application (SPA) Frontend Web Application
* **Academic / Institutional Context**: Capstone submission project for IBM Full Stack Web Development — Module IV (*Advanced Frontend with React*) under the IBM-PBEL (Project-Based Experiential Learning) framework.
* **Core Functionality**: Simulates a vintage newspaper-press/dabbawala-themed cafe ordering interface. The application fetches dishes dynamically from the public TheMealDB REST API, applies deterministic client-side pricing in Indian Rupees (INR), enforces regional dietary filters (programmatically excluding beef and pork), manages an active order cart with quantity steppers and a thermal-receipt side drawer, and provides a guest checkout flow that renders printable kitchen slips.
* **Data Persistence**: In-memory client state only via React Context API (session-bound; state resets upon page refresh). There is no backend service or persistent database.

---

## 2. Why I Built It
* Built to fulfill the module evaluation requirements for the IBM-PBEL Advanced Frontend with React curriculum.
* Aimed to demonstrate practical mastery of modern React architecture (React 19), client-side routing (React Router v7), declarative UI styling (Tailwind CSS v3), asynchronous external REST API integration, debounced search filtering, accessible modal dialogues, and print-media stylesheets.
* Designed with a distinctive vintage editorial/courier theme ("Dabbawalas of the Courier Press") rather than a generic e-commerce template to explore cohesive thematic design systems in Tailwind CSS.

---

## 3. Problem / Question
* How can a frontend engineer construct a complete, responsive restaurant ordering workflow on top of an unauthenticated public API (TheMealDB) that lacks pricing, order transaction endpoints, and granular dietary tagging?
* How can regional dietary compliance (e.g., removing beef and pork products for an Indian audience) and stable pricing be deterministically enforced on the client side without introducing backend latency or server dependencies?

---

## 4. What It Actually Does
* **Dynamic Category Navigation**: Fetches food categories from TheMealDB (`/categories.php`), filters out beef/pork categories, and displays an auto-scrolling horizontal tab bar with edge-fade indicators.
* **Category Meal Ingestion**: Retrieves meals for the selected category (`/filter.php?c=`), filtering out blacklisted IDs and ingredient-mismatched items.
* **Deterministic Price Simulation**: Implements a deterministic client-side hashing algorithm (`mockPriceFromId`) that maps meal IDs to consistent INR prices between ₹150 and ₹630 throughout the session.
* **Ledger Search & Debounced Indexing**: Provides real-time dish searching filtered with a 250ms debounce timer to prevent redundant re-renders on keystrokes.
* **Price Tier & Dietary Filtering**: Allows multi-criteria filtering by price bands (*Under ₹300*, *₹300–₹500*, *Over ₹500*) and dietary keywords (*Vegetarian*, *Vegan Only*).
* **Saved Ledger (Favorites)**: Enables bookmarking dishes into a global favorites list accessible under a dedicated `★ SAVED LEDGER` category tab.
* **Recipe Detail Modal**: On dish selection, queries `/lookup.php?i={id}` to display high-resolution photography, dynamically parsed ingredients and measurements (from `strIngredient1..20` and `strMeasure1..20`), and step-by-step culinary instructions with focus trapping and `Escape` key handlers.
* **Cart Drawer & Quantity Synchronization**: Synchronizes dish quantities across menu cards, a slide-out "Guest Check" drawer, and a floating quick-access cart bar.
* **Guest Checkout & Printable Kitchen Slip**: Implements client-validated checkout (Customer Name, Station/Address, Dispatch Mode: Pickup vs. Delivery with dynamic ETA adjustments, Special Notes), generates an alphanumeric order identifier (e.g., `#0829-412`), clears the cart, and formats a simulated kitchen receipt optimized for paper printing via `@media print`.

---

## 5. Architecture

### Technology Stack
* **Frontend Library**: React 19.2.8 (Functional Components, Hooks, Context API)
* **Client-Side Routing**: React Router DOM 7.18.2 (`BrowserRouter`, `Routes`, `Route`, `Link`)
* **Styling & Design System**: Tailwind CSS 3.4.19, PostCSS 8.5.26, Autoprefixer 10.5.4
* **Typography**: Google Fonts (*Playfair Display*, *Special Elite*, *Courier Prime*, *Inter*)
* **Icons**: Lucide React 1.31.0
* **Build System & Bundler**: Vite 8.2.0 (`@vitejs/plugin-react` 6.0.4)
* **Linter**: Oxlint 1.75.0
* **External Data Provider**: TheMealDB (Free REST API endpoints)

### Project Directory Structure
```
Food Ordering System/
├── .oxlintrc.json              # Oxlint linting configuration
├── index.html                  # HTML shell with Google Fonts & metadata
├── package.json                # Dependencies, scripts, and package metadata
├── postcss.config.js           # PostCSS configuration
├── tailwind.config.js          # Custom theme tokens (colors, typography)
├── vite.config.js              # Vite build setup with React plugin
├── src/
│   ├── main.jsx                # Application bootstrap with StrictMode & CartProvider
│   ├── App.jsx                 # Route definitions, header, footer, floating cart bar
│   ├── index.css               # Base Tailwind layers, custom background, print rules
│   ├── api/
│   │   └── meals.js            # TheMealDB API client, blacklist filter, mock price generator
│   ├── context/
│   │   └── CartContext.jsx     # Global Cart & Favorites state management
│   ├── components/
│   │   ├── CartDrawer.jsx      # Slide-out guest check ticket with itemized bill
│   │   ├── CategoryTabs.jsx    # Auto-scrolling category navigation tabs
│   │   ├── MealCard.jsx        # Individual dish card with quantity stepper & rotation
│   │   ├── MealDetailModal.jsx # Accessible recipe modal with ingredients parser
│   │   └── MenuGrid.jsx        # Responsive meal grid with empty & error fallbacks
│   └── pages/
│       ├── MenuPage.jsx        # Main catalog view, search indexing, and filter station
│       └── CheckoutPage.jsx    # Order form, validation, and printable kitchen slip
```

### Data Flow & Component Hierarchy
```
[main.jsx]
   └── <CartProvider> (manages cartItems, favorites, quantities, totals)
         └── <App> (BrowserRouter)
               ├── <header> (Navigation & active ticket trigger)
               ├── <Routes>
               │     ├── Route "/" -> <MenuPage>
               │     │     ├── <CategoryTabs> (queries fetchCategories)
               │     │     ├── [Ledger Search & Filter Station] (debounced query, price tiers, diet)
               │     │     ├── <MenuGrid> (renders filtered items)
               │     │     │     └── <MealCard> (synced with CartContext steppers)
               │     │     └── <MealDetailModal> (queries fetchMealDetail, traps focus)
               │     └── Route "/checkout" -> <CheckoutPage> (guest details, validation, printable receipt)
               ├── <FloatingCartBar> (sticky bottom summary when items > 0)
               ├── <CartDrawer> (slide-out guest check slip)
               └── <footer> (vintage terminal metadata)
```

---

## 6. Important Technical Decisions

1. **Deterministic Price Generation Algorithm (`mockPriceFromId`)**:
   * *Decision*: Used an integer-hashing formula `150 + (((parseInt(idMeal) || 52772) * 37) % 25) * 20` rather than random number generation (`Math.random()`) or manual hardcoding.
   * *Rationale*: TheMealDB does not supply prices. A pseudo-random generator would cause dish prices to fluctuate across re-renders, modal opens, and checkout summaries. The deterministic hash guarantees that a dish with ID `52772` consistently evaluates to the exact same price (within a realistic Indian cafe range of ₹150–₹630) across all UI contexts.

2. **Multi-Stage Ingredient & Category Filtering**:
   * *Decision*: Implemented two filtering layers: (1) string exclusion on category names for "beef" and "pork", and (2) an explicit `INGREDIENT_BLACKLIST` array containing 28 meal IDs whose recipes include bacon, ham, lard, or beef stock despite being listed under "Chicken", "Seafood", "Vegetarian", "Starters", or "Breakfast".
   * *Rationale*: Category-level filtering alone proved insufficient because several third-party recipes in non-beef categories contain prohibited ingredients.

3. **Debounced Client-Side Search (250ms Timer)**:
   * *Decision*: Bound the input state to an immediate value while maintaining a secondary `debouncedQuery` updated via `setTimeout` in a `useEffect` hook.
   * *Rationale*: Prevents expensive multi-field array filtering across dish lists on every single keystroke while maintaining a responsive input field.

4. **Global State via React Context without External State Libraries**:
   * *Decision*: Utilized native `createContext`, `useContext`, and `useMemo` in `CartContext.jsx` rather than Redux or Zustand.
   * *Rationale*: For a single-user simulated ordering flow with two primary entities (`cartItems` and `favorites`), Context API provides sufficient state synchronization across routes and drawers without adding external bundle overhead.

5. **Dedicated CSS Print Stylesheet (`@media print`)**:
   * *Decision*: Created targeted `@media print` rules in `index.css` that hide navigation, headers, footers, and modal backgrounds while extracting `.printable-receipt` to an absolute centered 4.5-inch ticket block with monospace typography.
   * *Rationale*: Allows users to trigger `window.print()` directly from the checkout confirmation screen to generate a physical paper receipt formatted like a real thermal kitchen ticket.

---

## 7. Interesting Engineering Problems

* **Parsing Unstructured REST API Key-Value Pairs**:
  * *Problem*: TheMealDB returns ingredient data across 40 flat object properties (`strIngredient1` through `strIngredient20` and `strMeasure1` through `strMeasure20`) rather than a structured array.
  * *Solution*: Implemented a parser loop in `MealDetailModal.jsx` that dynamically iterates indices 1 to 20, trims whitespace, filters out empty string values, and pairs corresponding measures with ingredients into a clean display list.

* **Accessible Focus Management in Custom Modals and Drawers**:
  * *Problem*: Custom slide-out drawers and modals can trap keyboard navigation or lose user focus upon closing.
  * *Solution*: Captured `document.activeElement` on open in a `useRef`, queried interactive elements within the active dialog container to establish initial focus, bound a global `Escape` key listener for dismissal, and restored focus to the previous trigger element upon unmount.

* **Responsive Card Rotation Micro-Interactions**:
  * *Problem*: Creating an organic, non-uniform paper card layout without triggering visual layout shifts or breaking CSS grid alignment.
  * *Solution*: Calculated a deterministic rotation angle `(parseInt(idMeal, 10) % 3) - 1` (-1°, 0°, or 1°) applied inline to each `MealCard`, giving cards a subtle hand-placed paper appearance without affecting surrounding grid geometry.

---

## 8. Failure Modes / Things That Went Wrong

* **Third-Party API Dietary Inconsistencies**:
  * *Issue*: Meals listed under the "Vegetarian" category on TheMealDB occasionally contained pork or bacon in their ingredient lists (e.g., meal ID `53073`).
  * *Resolution*: Built a dedicated blacklist array (`INGREDIENT_BLACKLIST`) in `src/api/meals.js` containing audited meal IDs with hidden meat ingredients to guarantee regional dietary compliance.

* **Volatile In-Memory State**:
  * *Issue*: Because cart and favorite states reside strictly in React component memory without `localStorage` synchronization or backend persistence, performing a hard browser refresh completely resets the cart and saved items.
  * *Resolution*: Documented explicitly across the UI, codebase, and README that the application operates as a session-only simulation.

* **Oxlint Fast-Refresh Warning**:
  * *Issue*: Oxlint reports a warning on `src/context/CartContext.jsx` because the file exports both the `CartProvider` React component and the `useCart` custom hook helper in a single file (`react/only-export-components`).
  * *Resolution*: Verified that this warning does not impede production build completion (`vite build` succeeds in under 15 seconds with 0 errors).

---

## 9. Verification / Testing

* **Linting**:
  * Tool: Oxlint (`npm run lint`).
  * Status: Executed successfully across 14 files with 92 rules in 73ms (0 errors, 2 standard fast-refresh/unused parameter warnings).
* **Production Build Verification**:
  * Tool: Vite (`npm run build`).
  * Status: Successfully bundled 1,811 modules into production assets in `dist/` (`dist/index.html`: 0.67 kB, `dist/assets/index-*.css`: 30.17 kB, `dist/assets/index-*.js`: 279.36 kB).
* **Automated Tests**:
  * *None present in repository* (no unit test runner like Jest/Vitest or end-to-end framework like Playwright/Cypress configured).
* **Manual Verification Workflows**:
  * Category tab switching and auto-scroll positioning.
  * Search debouncing and keyword filtering combinations (e.g., "Soup" + "Under ₹300").
  * Quantity steppers syncing between `MealCard`, `CartDrawer`, and `App` floating bar.
  * Modal focus trapping and `Escape` key dismissal.
  * Form validation handling missing Customer Name and Station/Address inputs.
  * Print preview verification using Chrome print preview (`Ctrl+P`) on the generated receipt.

---

## 10. Deployment
* **Hosting Platform**: Vercel
* **Deployment Mode**: Static Single-Page Application (SPA)
* **Production URL**: [https://food-ordering-system-ruddy-sigma.vercel.app/](https://food-ordering-system-ruddy-sigma.vercel.app/)
* **Build Command**: `vite build`
* **Output Directory**: `dist`
* **Environment Variables**: None required (uses unauthenticated public API endpoints).

---

## 11. What I Learned
* How to normalize and consume unstructured REST API payloads on the client side without backend intermediary services.
* Techniques for building deterministic hashing functions to maintain consistent simulated data across disconnected UI components.
* How to configure custom design systems in Tailwind CSS, combining bespoke color palettes, Google Web Fonts, and pseudo-element styling (such as jagged receipt borders).
* Practical implementation of web accessibility patterns for modals and slide-out drawers, including ARIA attributes, keyboard traps, and focus restoration.
* How to write `@media print` CSS rules to convert dynamic web pages into paper-accurate physical receipts.

---

## 12. What Changed in My Thinking
* **Deterministic Logic over Pseudo-Randomness**: Initially, simulating prices with `Math.random()` caused UI inconsistencies whenever components re-rendered. Shifting to deterministic hashing based on static entity IDs solved data integrity across the entire application without needing a database.
* **Data Sanitization at API Boundary**: Assumed third-party API category labels were authoritative; discovering bacon in "Vegetarian" listings demonstrated that frontend applications consuming external datasets must implement defensive data sanitization.

---

## 13. Distinctive / Interesting Details
* **Courier Press / Vintage Editorial Theme**: Custom color scheme utilizing antique paper tones (`#FAF6EE`, `#F4F1EA`, `#E6DFD3`), charcoal typewriter ink (`#1C1A17`), and vintage rubber-stamp accents (`#C94A29` red, `#2F5738` green).
* **Jagged Receipt Border**: Styled purely with CSS gradient masks (`.receipt-jagged`) using linear-gradient repeating patterns to emulate tear-off thermal ticket edges.
* **Hand-Placed Card Tilt**: Deterministic micro-rotations applied to dish cards giving an organic paper ticket aesthetic.
* **Chef's Signature Featured Cards**: Deterministic selection of featured cards (`idMeal % 4 === 0`) rendering double-width grid spanning on desktop viewports.
* **Accessibility & Reduced Motion**: Full support for `prefers-reduced-motion` media queries disabling animations and transitions for sensitive users.

---

## 14. Skills Demonstrated

### Engineering Skills
* Single-Page Application (SPA) Architecture
* Global State Management & Synchronization
* Asynchronous REST API Integration & Data Normalization
* Deterministic Data Simulation & Hashing
* Debounced Search & Multi-Tier Client Filtering
* DOM Focus Management & Modal Accessibility (A11y)
* Print Media Stylesheet Optimization (`@media print`)
* Responsive Layout & Grid Design

### Technologies & Tools
* **Languages & Frameworks**: JavaScript (ES6+), React 19, React Router v7, HTML5, CSS3
* **CSS Framework**: Tailwind CSS v3, PostCSS, Autoprefixer
* **Tooling & Build**: Vite, Oxlint, npm, Git
* **APIs & Services**: TheMealDB REST API, Vercel

### Concepts
* Component-Driven Development
* React Hooks (`useState`, `useEffect`, `useContext`, `useMemo`, `useRef`)
* Client-Side Routing & Route State Isolation
* Defensive Data Filtering & Ingestion Whitelisting
* Focus Trapping & Keyboard Navigation Handling
* Mobile-First Responsive Design

### Best Skills for LinkedIn
* React 19 & React Router
* Client-Side State Architecture (Context API)
* REST API Ingestion & Data Normalization
* Tailwind CSS & Custom Design Systems
* Web Accessibility (A11y & Focus Management)
* Print Media Optimization (`@media print`)

---

## 15. Public Content

### LinkedIn Project Description
As part of the IBM Full Stack Web Development curriculum (Module IV: Advanced Frontend with React), I built **The Tiffin Dispatch** — a simulated cafe ordering client designed with a vintage monospace courier press aesthetic.

Because the underlying data source (TheMealDB) is an unauthenticated recipe API without pricing or order endpoints, I engineered deterministic client-side hashing algorithms to assign consistent INR price points across sessions without requiring a database. To ensure regional dietary compliance, I implemented multi-stage data sanitization that programmatically excludes beef and pork products across categories and raw ingredient listings.

Key technical aspects include:
• Centralized state management via React Context to synchronize active quantity steppers across menu cards, a slide-out thermal guest ticket drawer, and a floating quick-access cart bar.
• Debounced search and multi-facet filtering (price tiers, vegetarian/vegan indices).
• Accessible recipe inspection modals featuring focus trapping, dynamic ingredient-measure parsing, and keyboard dismissal.
• Print-specific CSS media styling converting digital checkout confirmations into clean, physical 4.5-inch thermal paper slips.

Built with React 19, React Router v7, Tailwind CSS, and Vite, deployed on Vercel.

### LinkedIn Featured Description
Interactive cafe ordering interface built with React 19, Tailwind CSS, and TheMealDB API, featuring deterministic INR pricing, dietary filtering, synchronized cart steppers, and printable thermal receipt generation.

### Resume Bullets
* Architected a single-page cafe ordering application using React 19, React Router v7, and Tailwind CSS, consuming TheMealDB REST API with client-side data normalization and defensive dietary sanitization.
* Implemented deterministic integer-hashing algorithms (`mockPriceFromId`) to compute consistent session-stable INR pricing across catalog grids, detail modals, and checkout dockets without server dependencies.
* Built synchronized ordering workflows using React Context, debounced multi-criteria search indexing, accessible focus-trapped dialogs, and print stylesheets (`@media print`) for physical receipt output.

---

## 16. Claims That Should NOT Be Made
* **Do NOT claim a backend or database**: There is no Node.js, Express, Python, MongoDB, PostgreSQL, or Firebase backend. State is entirely in-memory on the client.
* **Do NOT claim real financial payment processing**: No Stripe, Razorpay, PayPal, or actual payment gateway is integrated; checkout is an academic simulation.
* **Do NOT claim user authentication or accounts**: The application supports guest checkouts only; no user accounts or JWT/OAuth auth flows exist.
* **Do NOT claim automated test suite coverage**: There are no unit or end-to-end tests (no Jest, Vitest, or Playwright files).
* **Do NOT claim production user traffic or business metrics**: Do not claim active customer volume, revenue figures, latency benchmarks, or commercial adoption.

---

## 17. Evidence / Source References
* **Project Metadata & Scripts**: [package.json](file:///d:/Coding/Projects----Training%20Program/Food%20Ordering%20System/package.json#L1-L29)
* **API Integration, Blacklist & Price Hashing**: [src/api/meals.js](file:///d:/Coding/Projects----Training%20Program/Food%20Ordering%20System/src/api/meals.js#L1-L80)
* **Global Cart & Favorites Context**: [src/context/CartContext.jsx](file:///d:/Coding/Projects----Training%20Program/Food%20Ordering%20System/src/context/CartContext.jsx#L1-L97)
* **Routing & Floating Cart Shell**: [src/App.jsx](file:///d:/Coding/Projects----Training%20Program/Food%20Ordering%20System/src/App.jsx#L1-L109)
* **Catalog, Debounce Search & Filter Station**: [src/pages/MenuPage.jsx](file:///d:/Coding/Projects----Training%20Program/Food%20Ordering%20System/src/pages/MenuPage.jsx#L1-L304)
* **Guest Checkout & Printable Ticket**: [src/pages/CheckoutPage.jsx](file:///d:/Coding/Projects----Training%20Program/Food%20Ordering%20System/src/pages/CheckoutPage.jsx#L1-L367)
* **Dish Card Component & Quantity Steppers**: [src/components/MealCard.jsx](file:///d:/Coding/Projects----Training%20Program/Food%20Ordering%20System/src/components/MealCard.jsx#L1-L163)
* **Recipe Modal & Ingredient Parsing**: [src/components/MealDetailModal.jsx](file:///d:/Coding/Projects----Training%20Program/Food%20Ordering%20System/src/components/MealDetailModal.jsx#L1-L210)
* **Cart Drawer & Thermal Slip UI**: [src/components/CartDrawer.jsx](file:///d:/Coding/Projects----Training%20Program/Food%20Ordering%20System/src/components/CartDrawer.jsx#L1-L184)
* **Auto-Scrolling Category Navigation**: [src/components/CategoryTabs.jsx](file:///d:/Coding/Projects----Training%20Program/Food%20Ordering%20System/src/components/CategoryTabs.jsx#L1-L85)
* **Design System & Print Media Styles**: [src/index.css](file:///d:/Coding/Projects----Training%20Program/Food%20Ordering%20System/src/index.css#L1-L136) & [tailwind.config.js](file:///d:/Coding/Projects----Training%20Program/Food%20Ordering%20System/tailwind.config.js#L1-L34)
* **Deployment URL & Project Documentation**: [README.md](file:///d:/Coding/Projects----Training%20Program/Food%20Ordering%20System/README.md#L1-L84)
