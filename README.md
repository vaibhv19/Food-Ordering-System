# The Tiffin Dispatch

The Tiffin Dispatch is the final IBM-PBEL submission project built for IBM Full Stack Web Development, Module IV (Advanced Frontend with React).

**Live Deployment**: [https://food-ordering-system-ruddy-sigma.vercel.app/](https://food-ordering-system-ruddy-sigma.vercel.app/)

## What It Does
This application simulates a restaurant ordering system. Users can:
* Browse a cafe menu by food category
* Search the ledger database by dish names or ingredient keywords
* Filter meals by price range and dietary choices (Vegetarian / Vegan Only)
* Toggle and manage favorite selections within a dedicated "Saved Ledger" section
* Click on menu items to view detailed ingredients and preparation scripts
* Add items to an order cart and adjust quantities using active steppers
* Complete a guest checkout flow for delivery or pickup with a simulated kitchen receipt

## Tech Stack
* **Frontend**: React (Functional components, hooks, Context API for cart state)
* **Routing**: React Router (client-side routing)
* **Styling**: TailwindCSS (configured with custom typography and vintage paper colors)
* **Build Tool**: Vite
* **API/Data Source**: TheMealDB (Free API, no API key required)
* **Mock Pricing**: Prices are deterministically simulated on the client side in INR (₹150 to ₹630) using meal IDs (ensuring stable prices for dishes throughout the session).

There is no backend service or server-side database for this project.

## Indian Audience Personalization
To tailor the simulated cafe experience for an Indian audience:
* **Indian Rupee (INR / ₹) Pricing**: All mock price points, ticket subtotals, and checkout summaries are presented in INR (`₹`).
* **Beef and Pork Exclusions**: To align with common regional dietary choices, all beef and pork dishes—including those with chicken, starters, side dishes, or vegetarian listings that specify bacon, ham, lard, or beef stock—are programmatically excluded from category fetch and search listings via a comprehensive API filter utility and ingredient ID blacklist.

## How to Run
1. Clone the repository and navigate to the project directory.
2. Install the package dependencies:
   ```bash
   npm install
   ```
3. Start the Vite local development server:
   ```bash
   npm run dev
   ```
4. Open the displayed local URL (typically `http://localhost:5173`) in your web browser.

Note: No configuration environment variables or API keys are required.

## Project Structure
The `src/` directory contains the following folder structure:
* `src/api/meals.js`: Contains API query functions for fetching categories, meals, and meal details. Also includes the deterministic price generator helper.
* `src/context/CartContext.jsx`: Provides the application state and dispatcher functions for the shopping cart.
* `src/components/`:
   * `CategoryTabs.jsx`: Horizontal scrolling food category filter tabs.
   * `MenuGrid.jsx`: Coordinating grid listing of dish cards.
   * `MealCard.jsx`: Menu item card layout displaying image and pricing.
   * `MealDetailModal.jsx`: Modal popup displaying ingredients list and recipe instructions.
   * `CartDrawer.jsx`: Side-drawer simulating a guest check thermal paper receipt.
* `src/pages/`:
   * `MenuPage.jsx`: Renders the main menu dashboard.
   * `CheckoutPage.jsx`: Renders form inputs for order placing and the final kitchen ticket receipt screen.

## Features
* **Category Browsing**: Dynamic horizontal category buttons that load specific dishes.
* **Ledger Search**: Instant client-side search indexing to filter dishes by name or ingredients.
* **Filter Options**: Deterministic price bands (under ₹300, ₹300–₹500, over ₹500) and dietary indices (Vegetarian, Vegan Only).
* **Saved Ledger (Favorites)**: Ability to bookmark favorite dishes, persisting them in a dedicated custom Category tab.
* **Meal Detail Modal**: Popup displaying full dish descriptions, parsed ingredients list, and cooking instructions.
* **Quantity Stepper**: Direct interactive quantity adjusters (+ and - steppers) on dish cards and inside the ticket drawer.
* **Receipt Cart Drawer**: Sliding cart panel showing item subtotals and a running total with vintage monospaced receipts.
* **Dispatch Toggle**: Delivery/pickup selector on checkout modifying guest requirements and ETAs dynamically.
* **Order Number + Printable Receipt**: Generates unique simulated alphanumeric order IDs on success, offering a layout optimized for physical paper printing.
* **Floating Cart Bar**: Quick-view overlay bar displaying current cart count and subtotal to open the guest check immediately.
* **State Management**: Session-only Context API for cart state (does not persist across page loads).
* **Form Validation**: Validation block that requires Name and Table/Location inputs before order confirmation.
* **Loading & Error fallbacks**: Typewriter loading markers and connection retry layouts.
* **Responsive Layout**: Clean grid scaling that matches desktop monitors down to mobile viewports.
* **Accessibility (A11y)**: Clear outline indicators (`focus-visible:ring-stamp-red`) on interactive focus targets.
* **Reduced Motion**: Disables modal slide and drawer movement transitions if user has configured `prefers-reduced-motion` settings.

## Note on Simulation
This project represents the final IBM-PBEL submission for academic grading (IBM-PBEL Module IV). The checkout process, guest check billing, and receipt confirmations are simulated on the client side only. No real payment transactions occur, no data is sent to external servers, and state details clear upon refreshing the session.

## Credits
* Food and meal data are retrieved from [TheMealDB](https://www.themealdb.com/).

